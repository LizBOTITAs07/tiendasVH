type TurnstileResponse = {
  success: boolean;
  action?: string;
  hostname?: string;
};

export type TurnstileResult =
  | { verified: true }
  | { verified: false; reason: "rejected" | "unavailable" };

function isTurnstileResponse(value: unknown): value is TurnstileResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    typeof value.success === "boolean"
  );
}

export async function verifyTurnstileToken(
  token: string,
  secret: string,
  expectedHostname?: string,
): Promise<TurnstileResult> {
  let response: Response;

  try {
    response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret, response: token }),
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );
  } catch (error) {
    if (error instanceof TypeError || error instanceof DOMException) {
      console.error("No se pudo contactar el servicio de verificación.");
      return { verified: false, reason: "unavailable" };
    }
    throw error;
  }

  if (!response.ok) {
    console.error("El servicio de verificación respondió con error.", {
      status: response.status,
    });
    return { verified: false, reason: "unavailable" };
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.error("El servicio de verificación devolvió una respuesta inválida.");
      return { verified: false, reason: "unavailable" };
    }
    throw error;
  }

  if (!isTurnstileResponse(result) || !result.success) {
    return { verified: false, reason: "rejected" };
  }

  if (
    result.action !== "contacto" ||
    typeof result.hostname !== "string" ||
    (expectedHostname &&
      result.hostname.toLowerCase() !== expectedHostname.toLowerCase())
  ) {
    console.error("La verificación no coincide con el sitio o formulario esperado.");
    return { verified: false, reason: "rejected" };
  }

  return { verified: true };
}
