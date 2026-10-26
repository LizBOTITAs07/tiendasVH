import { createClient } from "@supabase/supabase-js";
import { validateContactSubmission } from "@/lib/contact-validation";
import { verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(request: Request) {
  let payload: unknown;
  const contentType = request.headers
    .get("content-type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();

  if (contentType !== "application/json") {
    return Response.json(
      { message: "El formulario debe enviarse en formato JSON." },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 8192) {
    return Response.json(
      { message: "El contenido del formulario excede el tamaño permitido." },
      { status: 413 },
    );
  }

  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > 8192) {
      return Response.json(
        { message: "El contenido del formulario excede el tamaño permitido." },
        { status: 413 },
      );
    }
    payload = JSON.parse(body);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json(
        { message: "El contenido del formulario no es JSON válido." },
        { status: 400 },
      );
    }
    throw error;
  }

  const validation = validateContactSubmission(payload);
  if (!validation.valid) {
    return Response.json(
      {
        message: "Revisa los datos antes de enviar el formulario.",
        errors: validation.errors,
      },
      { status: 400 },
    );
  }

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  const expectedHostname = process.env.TURNSTILE_EXPECTED_HOSTNAME?.trim();

  if (
    !turnstileSiteKey ||
    !turnstileSecret ||
    (process.env.NODE_ENV === "production" && !expectedHostname)
  ) {
    console.error("Falta la configuración de verificación anti-spam.");
    return Response.json(
      { message: "El formulario no está disponible por el momento." },
      { status: 503 },
    );
  }

  const turnstileResult = await verifyTurnstileToken(
    validation.turnstileToken,
    turnstileSecret,
    expectedHostname,
  );

  if (!turnstileResult.verified) {
    if (turnstileResult.reason === "unavailable") {
      return Response.json(
        { message: "La verificación no está disponible. Intenta más tarde." },
        { status: 503 },
      );
    }

    return Response.json(
      { message: "Completa nuevamente la verificación anti-spam." },
      { status: 400 },
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabasePublishableKey) {
    console.error("Falta la configuración del cliente de Supabase.");
    return Response.json(
      { message: "El formulario no está disponible por el momento." },
      { status: 503 },
    );
  }

  if (
    !URL.canParse(supabaseUrl) ||
    new URL(supabaseUrl).protocol !== "https:"
  ) {
    console.error("La URL configurada para Supabase no es válida.");
    return Response.json(
      { message: "El formulario no está disponible por el momento." },
      { status: 503 },
    );
  }

  const supabase = createClient(supabaseUrl, supabasePublishableKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });

  try {
    const { error } = await supabase
      .from("contactos")
      .insert(validation.value);

    if (error) {
      console.error("Supabase rechazó el registro de contacto.", {
        name: error.name,
        code: error.code,
        status:
          "status" in error && typeof error.status === "number"
            ? error.status
            : undefined,
      });
      return Response.json(
        { message: "No fue posible guardar el contacto. Intenta más tarde." },
        { status: 500 },
      );
    }
  } catch (error) {
    if (error instanceof TypeError) {
      console.error("No se pudo conectar con Supabase.");
      return Response.json(
        { message: "No se pudo conectar con el servicio. Intenta más tarde." },
        { status: 503 },
      );
    }
    throw error;
  }

  return Response.json(
    { message: "Tu contacto se guardó correctamente." },
    { status: 201 },
  );
}
