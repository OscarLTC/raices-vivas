"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitClaim, type ClaimState } from "@/app/reclamo/actions";
import { useT } from "@/components/language";

const input: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid rgba(42,26,18,0.18)",
  background: "#fff",
  fontFamily: "inherit",
  fontSize: 15,
  color: "#2A1A12",
};
const label: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.3px",
  color: "#7A6A5C",
  marginBottom: 6,
  textTransform: "uppercase",
};

function SubmitBtn() {
  const { pending } = useFormStatus();
  const { tr } = useT();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        background: "var(--accent)",
        color: "#fff",
        border: "none",
        padding: "13px 28px",
        borderRadius: 999,
        fontFamily: "inherit",
        fontSize: 15,
        fontWeight: 700,
        cursor: pending ? "default" : "pointer",
        opacity: pending ? 0.6 : 1,
      }}
    >
      {pending
        ? tr({ es: "Enviando…", en: "Sending…" })
        : tr({ es: "Enviar solicitud", en: "Send request" })}
    </button>
  );
}

export function ClaimForm() {
  const { tr } = useT();
  const [state, formAction] = useActionState<ClaimState, FormData>(
    submitClaim,
    {},
  );

  if (state.ok) {
    return (
      <div
        style={{
          background: "#fff",
          borderRadius: 16,
          padding: "clamp(24px,4vw,36px)",
          border: "1px solid rgba(42,26,18,0.08)",
        }}
      >
        <h2 className="rv-serif" style={{ fontSize: 24, margin: "0 0 8px" }}>
          {tr({ es: "Solicitud registrada", en: "Request received" })}
        </h2>
        <p style={{ color: "#5A4636", fontSize: 16, margin: 0, lineHeight: 1.6 }}>
          {tr({
            es: "Gracias. Tu solicitud quedó registrada y una persona de nuestro equipo la revisará para verificarla antes de responder. Te contactaremos por el correo o teléfono que indicaste.",
            en: "Thank you. Your request has been logged and a member of our team will review and verify it before responding. We will contact you at the email or phone you provided.",
          })}
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: "clamp(24px,4vw,36px)",
        border: "1px solid rgba(42,26,18,0.08)",
      }}
    >
      {state.error && (
        <p
          style={{
            background: "#FBE3E1",
            color: "#8A2018",
            padding: "10px 14px",
            borderRadius: 10,
            fontSize: 14,
            margin: "0 0 18px",
          }}
        >
          {state.error}
        </p>
      )}

      <div style={{ marginBottom: 18 }}>
        <label style={label} htmlFor="type">
          {tr({ es: "Tipo de solicitud", en: "Request type" })}
        </label>
        <select id="type" name="type" style={input} defaultValue="reclamo">
          <option value="reclamo">{tr({ es: "Reclamo", en: "Claim" })}</option>
          <option value="reembolso">
            {tr({ es: "Solicitud de reembolso", en: "Refund request" })}
          </option>
        </select>
      </div>

      <div
        className="rv-stack"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
      >
        <div style={{ marginBottom: 18 }}>
          <label style={label} htmlFor="name">
            {tr({ es: "Nombre completo", en: "Full name" })} *
          </label>
          <input id="name" name="name" style={input} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={label} htmlFor="email">
            {tr({ es: "Correo electrónico", en: "Email" })} *
          </label>
          <input id="email" name="email" type="email" style={input} />
        </div>
      </div>

      <div
        className="rv-stack"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
      >
        <div style={{ marginBottom: 18 }}>
          <label style={label} htmlFor="phone">
            {tr({ es: "Teléfono", en: "Phone" })}
          </label>
          <input id="phone" name="phone" style={input} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={label} htmlFor="reference">
            {tr({ es: "Pieza / artesano relacionado", en: "Related piece / artisan" })}
          </label>
          <input id="reference" name="reference" style={input} />
        </div>
      </div>

      <div style={{ marginBottom: 22 }}>
        <label style={label} htmlFor="message">
          {tr({ es: "Describe lo ocurrido", en: "Describe what happened" })} *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          style={{ ...input, resize: "vertical" }}
        />
      </div>

      <SubmitBtn />
    </form>
  );
}
