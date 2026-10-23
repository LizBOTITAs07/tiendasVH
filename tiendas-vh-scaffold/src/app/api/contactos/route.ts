import { createClient } from "@supabase/supabase-js";
import { validateContactSubmission } from "@/lib/contact-validation";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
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
