"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import Script from "next/script";
import { trackEvent } from "@/lib/analytics";

type TurnstileRenderOptions = {
  sitekey: string;
  action: string;
  theme: "light";
  callback: (token: string) => void;
  "error-callback": () => void;
  "expired-callback": () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: TurnstileRenderOptions,
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

type FormDialog = {
  title: string;
  message: string;
  errors?: string[];
};

export function ContactForm() {
  const [dialog, setDialog] = useState<FormDialog | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetId = useRef<string | null>(null);
  const hasTrackedStart = useRef(false);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  const renderTurnstile = useCallback(() => {
    if (!turnstileSiteKey || !turnstileRef.current || !window.turnstile) {
      setTurnstileError(
        "No se pudo iniciar la verificación. Recarga la página e intenta más tarde.",
      );
      return;
    }

    if (turnstileWidgetId.current) return;

    try {
      turnstileWidgetId.current = window.turnstile.render(
        turnstileRef.current,
        {
          sitekey: turnstileSiteKey,
          action: "contacto",
          theme: "light",
          callback: (token) => {
            setTurnstileToken(token);
            setTurnstileError("");
          },
          "error-callback": () => {
            setTurnstileToken("");
            setTurnstileError(
              "No se pudo completar la verificación anti-spam.",
            );
          },
          "expired-callback": () => {
            setTurnstileToken("");
            setTurnstileError("La verificación venció. Complétala nuevamente.");
          },
        },
      );
    } catch (error) {
      if (!(error instanceof Error)) throw error;
      console.error("No se pudo inicializar Turnstile.", {
        name: error.name,
      });
      setTurnstileError(
        "No se pudo iniciar la verificación. Recarga la página e intenta más tarde.",
      );
    }
  }, [turnstileSiteKey]);

  useEffect(() => {
    if (dialog && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [dialog]);

  useEffect(
    () => () => {
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetId.current);
        turnstileWidgetId.current = null;
      }
    },
    [],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    trackEvent("contact_form_attempt");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").replace(/\D/g, "");
    const colonia = String(formData.get("colonia") ?? "").trim();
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
    if (colonia.length < 1 || colonia.length > 120) {
      errors.push("La colonia debe tener entre 1 y 120 caracteres.");
    }
    if (!formData.has("terms")) {
      errors.push("Acepta los términos y condiciones para continuar.");
    }
    if (!turnstileToken) {
      errors.push("Completa la verificación anti-spam para continuar.");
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
    trackEvent("contact_form_submit");

    try {
      const response = await fetch("/api/contactos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name,
          email,
          telefono: String(formData.get("phone") ?? ""),
          colonia,
          aceptaCorreos: formData.has("emailConsent"),
          termsAccepted: true,
          companyWebsite: String(formData.get("companyWebsite") ?? ""),
          turnstileToken,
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
      trackEvent("generate_lead");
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
      setTurnstileToken("");
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetId.current);
      }
    }
  }

  return (
    <>
      <form
        className="contact-form"
        onSubmit={handleSubmit}
        onFocusCapture={() => {
          if (!hasTrackedStart.current) {
            hasTrackedStart.current = true;
            trackEvent("contact_form_start");
          }
        }}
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
        <div className="form-field">
          <label htmlFor="contact-neighborhood">Colonia</label>
          <input
            autoComplete="address-level3"
            id="contact-neighborhood"
            maxLength={120}
            name="colonia"
            required
          />
        </div>
        <div aria-hidden="true" className="form-honeypot">
          <label htmlFor="contact-company-website">
            Deja este campo vacío
          </label>
          <input
            autoComplete="off"
            id="contact-company-website"
            name="companyWebsite"
            tabIndex={-1}
          />
        </div>
        {turnstileSiteKey ? (
          <>
            <div
              aria-label="Verificación para evitar envíos automatizados"
              className="turnstile-widget"
              ref={turnstileRef}
            />
            <Script
              src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
              strategy="afterInteractive"
              onError={() => {
                setTurnstileError(
                  "No se pudo cargar la verificación anti-spam.",
                );
              }}
              onReady={renderTurnstile}
            />
            <p aria-live="polite" className="form-note">
              {turnstileError ||
                (turnstileToken
                  ? "Verificación completada."
                  : "Completa la verificación anti-spam para enviar el formulario.")}
            </p>
          </>
        ) : (
          <p aria-live="polite" className="form-note">
            El formulario está temporalmente deshabilitado hasta configurar la
            verificación anti-spam.
          </p>
        )}
        <label className="terms-checkbox">
          <input name="terms" type="checkbox" required />
          <span>
            He leído y acepto las{" "}
            <Link href="/politicas-y-terminos">políticas y términos</Link>.
          </span>
        </label>
        <label className="terms-checkbox">
          <input name="emailConsent" type="checkbox" />
          <span>
            Acepto recibir por correo electrónico seguimiento de esta
            solicitud, novedades y promociones de Tiendas VH. Es opcional y no
            condiciona el envío del formulario.
          </span>
        </label>
        <button
          className="button button-primary"
          disabled={isSubmitting || !turnstileToken}
          type="submit"
        >
          {isSubmitting ? "Enviando..." : "Enviar"}
        </button>
        <p className="form-note">
          La autorización para recibir correos solo se guardará si marcas la
          casilla. Este sitio no envía correos automáticos ni campañas.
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
