"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";

type FormDialog = {
  title: string;
  message: string;
  errors?: string[];
};

export function ContactForm() {
  const [dialog, setDialog] = useState<FormDialog | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (dialog && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [dialog]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").replace(/\D/g, "");
    const errors: string[] = [];

    if (name.length < 1 || name.length > 120) {
      errors.push("El nombre debe tener entre 1 y 120 caracteres.");
    }
    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      errors.push("Escribe un correo electrónico válido.");
    }
    if (phone.length !== 10) {
      errors.push("Ingresa un teléfono de 10 dígitos.");
    }
    if (!formData.has("terms")) {
      errors.push("Acepta los términos y condiciones para continuar.");
    }

    if (errors.length > 0) {
      setDialog({
        title: "Revisa el formulario",
        message: "Corrige los siguientes campos antes de continuar:",
        errors,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contactos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name,
          email,
          telefono: String(formData.get("phone") ?? ""),
          termsAccepted: true,
        }),
      });
      const result: unknown = await response.json();

      if (
        typeof result !== "object" ||
        result === null ||
        !("message" in result) ||
        typeof result.message !== "string"
      ) {
        setDialog({
          title: "No se pudo completar el envío",
          message: "El servicio respondió de forma inesperada. Intenta más tarde.",
        });
        return;
      }

      if (!response.ok) {
        setDialog({
          title: "No se pudo guardar el contacto",
          message: result.message,
          errors:
            "errors" in result && Array.isArray(result.errors)
              ? result.errors.filter(
                  (error): error is string => typeof error === "string",
                )
              : undefined,
        });
        return;
      }

      setDialog({
        title: "Contacto guardado",
        message: result.message,
      });
      formRef.current?.reset();
    } catch (error) {
      if (!(error instanceof TypeError) && !(error instanceof SyntaxError)) {
        throw error;
      }

      setDialog({
        title: "No se pudo completar el envío",
        message: "No se pudo conectar con el servicio. Intenta más tarde.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <form
        className="contact-form"
        onSubmit={handleSubmit}
        noValidate
        ref={formRef}
      >
        <div className="form-field">
          <label htmlFor="contact-name">Nombre</label>
          <input
            autoComplete="name"
            id="contact-name"
            maxLength={120}
            name="name"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Correo electrónico</label>
          <input
            autoComplete="email"
            id="contact-email"
            maxLength={254}
            name="email"
            type="email"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="contact-phone">Teléfono</label>
          <input
            autoComplete="tel"
            id="contact-phone"
            inputMode="tel"
            name="phone"
            type="tel"
            aria-describedby="contact-phone-hint"
            required
          />
          <small id="contact-phone-hint">
            Ingresa un número de 10 dígitos.
          </small>
        </div>
        <label className="terms-checkbox">
          <input name="terms" type="checkbox" required />
          <span>
            He leído y acepto las{" "}
            <Link href="/politicas-y-terminos">políticas y términos</Link>.
          </span>
        </label>
        <button
          className="button button-primary"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Enviando..." : "Enviar"}
        </button>
        <p className="form-note">
          Tus datos se utilizarán para atender tu solicitud conforme a las
          políticas y términos del sitio.
        </p>
      </form>

      {dialog && (
        <dialog
          aria-labelledby="form-dialog-title"
          aria-describedby="form-dialog-message"
          className="form-dialog"
          onCancel={() => setDialog(null)}
          onClose={() => setDialog(null)}
          ref={dialogRef}
        >
          <div className="form-dialog-content">
            <h3 id="form-dialog-title">{dialog.title}</h3>
            <p id="form-dialog-message">{dialog.message}</p>
            {dialog.errors && (
              <ul>
                {dialog.errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            )}
            <button
              className="button button-primary"
              onClick={() => {
                dialogRef.current?.close();
                setDialog(null);
              }}
              type="button"
            >
              Entendido
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
