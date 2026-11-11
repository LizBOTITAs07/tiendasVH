export type ContactSubmission = {
  nombre: string;
  email: string;
  telefono: string;
  colonia: string;
  acepta_correos: boolean;
};

export type ContactValidation =
  | { valid: true; value: ContactSubmission; turnstileToken: string }
  | { valid: false; errors: string[] };

export function validateContactSubmission(
  input: unknown,
): ContactValidation {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { valid: false, errors: ["El contenido del formulario no es válido."] };
  }

  const fields = input as Record<string, unknown>;
  const errors: string[] = [];
  const nombre =
    typeof fields.nombre === "string" ? fields.nombre.trim() : "";
  const email =
    typeof fields.email === "string" ? fields.email.trim().toLowerCase() : "";
  const telefono =
    typeof fields.telefono === "string"
      ? fields.telefono.replace(/\D/g, "")
      : "";
  const colonia =
    typeof fields.colonia === "string" ? fields.colonia.trim() : "";
  const aceptaCorreos = fields.aceptaCorreos === true;
  const turnstileToken =
    typeof fields.turnstileToken === "string"
      ? fields.turnstileToken.trim()
      : "";

  if (nombre.length < 1 || nombre.length > 120) {
    errors.push("El nombre debe tener entre 1 y 120 caracteres.");
  }
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.push("Escribe un correo electrónico válido.");
  }
  if (telefono.length !== 10) {
    errors.push("Ingresa un teléfono de 10 dígitos.");
  }
  if (colonia.length < 1 || colonia.length > 120) {
    errors.push("La colonia debe tener entre 1 y 120 caracteres.");
  }
  if (typeof fields.aceptaCorreos !== "boolean") {
    errors.push("Indica si aceptas recibir correos.");
  }
  if (fields.termsAccepted !== true) {
    errors.push("Acepta los términos y condiciones para continuar.");
  }
  if (turnstileToken.length === 0 || turnstileToken.length > 2048) {
    errors.push("Completa la verificación anti-spam para continuar.");
  }
  if (
    fields.companyWebsite !== undefined &&
    (typeof fields.companyWebsite !== "string" ||
      fields.companyWebsite.trim().length > 0)
  ) {
    errors.push("No fue posible procesar el formulario.");
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    value: {
      nombre,
      email,
      telefono,
      colonia,
      acepta_correos: aceptaCorreos,
    },
    turnstileToken,
  };
}
