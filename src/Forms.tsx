"use client";
import Photo from "./Photo";
import { useEffect, useState } from "react";
import {
  agents,
  properties,
  locations,
  valueLabel,
  serviceImages,
} from "./data";
import { useUI, Heading, CTA } from "./ui";
export default function Forms({
  mode,
  query,
}: {
  mode: string;
  query: Record<string, string>;
}) {
  const { t, en } = useUI();
  const owner = mode === "list-your-property",
    visit = mode === "schedule-viewing";
  const [id, set] = useState(
      properties.find((p) => p.slug === query.property)?.slug || "",
    ),
    [phase, S] = useState(""),
    [errors, E] = useState<Record<string, string>>({}),
    [wa, W] = useState(false);
  const prop = properties.find((p) => p.slug === id);
  const agent = prop?.agent || agents.find((a) => a.slug === query.agent);
  const [interactive, enable] = useState(false);
  useEffect(() => enable(true), []);
  const today = () => {
    const d = new Date();
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  };
  function field(
    key: string,
    label: string,
    type = "text",
    options?: string[],
  ) {
    return (
      <label>
        {label}
        {options ? (
          <select
            aria-invalid={!!errors[key]}
            aria-describedby={errors[key] ? "err-" + key : undefined}
            name={key}
            required
            defaultValue=""
          >
            <option value="">{t("Seleccione", "Select")}</option>
            {options.map((o) => (
              <option key={o} value={o}>
                {valueLabel(o, en)}
              </option>
            ))}
          </select>
        ) : (
          <input
            name={key}
            type={type}
            min={type === "date" ? today() : type === "number" ? 1 : undefined}
            pattern={type === "tel" ? "[+0-9 \\(\\)\\-]{7,22}" : undefined}
            required
            aria-invalid={!!errors[key]}
            aria-describedby={errors[key] ? "err-" + key : undefined}
          />
        )}
        <small id={"err-" + key} className="error">
          {errors[key]}
        </small>
      </label>
    );
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const err: Record<string, string> = {};
    for (const node of form.elements) {
      if (!(
        node instanceof HTMLInputElement || node instanceof HTMLSelectElement
      ))
        continue;
      if (
        !node.validity.valid ||
        (node.required && !node.value.trim()) ||
        (node.type === "tel" && node.value.replace(/\D/g, "").length < 7)
      )
        err[node.name] = node.validity.valueMissing
          ? t("Complete este campo.", "Complete this field.")
          : node.type === "date"
            ? t(
                "Elija hoy o una fecha posterior.",
                "Choose today or a later date.",
              )
            : t("Revise el valor ingresado.", "Check the value entered.");
    }
    E(err);
    if (Object.keys(err).length) {
      (form.elements.namedItem(Object.keys(err)[0]) as HTMLElement)?.focus();
      return;
    }
    S("loading");
    await new Promise((r) => setTimeout(r, 520));
    S("done");
  }
  const title = owner
    ? t(
        "Confíe su propiedad a una curaduría editorial.",
        "Place your property in considered hands.",
      )
    : visit
      ? t("Agende una visita.", "Schedule a viewing.")
      : t("Solicite información.", "Request information.");
  return (
    <section className="wrap section formLayout">
      <div>
        <Heading
          tag={
            owner
              ? "TERRA · Private Collection"
              : t("Atención personalizada", "Personal service")
          }
          title={title}
          desc={t(
            "Simulación local. Los datos permanecen en su navegador durante esta interacción.",
            "Local simulation. Your details stay in your browser during this interaction.",
          )}
        />
        <Photo
          className="formPhoto"
          src={owner ? serviceImages[4] : serviceImages[0]}
          alt=""
        />
        {!owner && (
          <button className="textLink" onClick={() => W(true)}>
            WhatsApp · Demo ↗
          </button>
        )}
        {wa && (
          <p role="status">
            {t(
              "Conversación simulada. Puede probar el formulario aquí.",
              "Simulated conversation. You can try the form here.",
            )}
          </p>
        )}
      </div>
      {phase === "done" ? (
        <div className="formPanel" role="status">
          <h2>{t("Simulación completada", "Simulation complete")}</h2>
          <p>
            {t(
              "La demostración ha finalizado. No se enviaron datos ni se reservó una visita.",
              "The demonstration is complete. No details were sent or viewing reserved.",
            )}
          </p>
          <CTA href="/properties">
            {t("Volver al catálogo", "Return to catalogue")}
          </CTA>
        </div>
      ) : (
        <form className="formPanel" noValidate onSubmit={submit}>
          <fieldset className="formFields" disabled={!interactive}>
            <h3>
              {owner
                ? t("Datos de la propiedad", "Property details")
                : t("Su consulta", "Your enquiry")}
            </h3>
            {!owner && (
              <>
                <label>
                  {t("Propiedad", "Property")}
                  <select
                    name="property"
                    aria-invalid={!!errors.property}
                    aria-describedby={
                      errors.property ? "err-property" : undefined
                    }
                    required={visit}
                    value={id}
                    onChange={(e) => set(e.target.value)}
                  >
                    <option value="">
                      {visit
                        ? t("Seleccione", "Select")
                        : t("Consulta general", "General enquiry")}
                    </option>
                    {properties.map((p) => (
                      <option value={p.slug} key={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <small id="err-property" className="error">
                    {errors.property}
                  </small>
                </label>
                {agent && (
                  <p className="note">
                    {t("Asesor", "Advisor")} · {agent.name}
                  </p>
                )}
              </>
            )}
            {visit && (
              <div className="two">
                {field("date", t("Fecha preferida", "Preferred date"), "date")}
                {field(
                  "time",
                  t("Horario preferido", "Preferred time"),
                  "text",
                  ["09:00", "11:00", "14:00", "16:00"],
                )}
              </div>
            )}
            {field("name", t("Nombre completo", "Full name"))}
            <div className="two">
              {field("email", t("Correo electrónico", "Email"), "email")}
              {field("phone", t("Teléfono", "Phone"), "tel")}
            </div>
            {owner && (
              <>
                <div className="two">
                  {field(
                    "type",
                    t("Tipo de propiedad", "Property type"),
                    "text",
                    ["Villa", "Residencia", "Apartamento"],
                  )}
                  {field(
                    "location",
                    t("Ubicación", "Location"),
                    "text",
                    locations.map((l) => l.name),
                  )}
                </div>
                <div className="two">
                  {field("op", t("Modalidad", "Transaction"), "text", [
                    "venta",
                    "alquiler",
                  ])}
                  {field(
                    "price",
                    t("Precio estimado (USD)", "Estimated price (USD)"),
                    "number",
                  )}
                </div>
              </>
            )}
            <label>
              {owner
                ? t("Descripción opcional", "Optional description")
                : t("Mensaje opcional", "Optional message")}
              <textarea name="message" rows={4} />
            </label>
            <label className="check">
              <input
                type="checkbox"
                name="consent"
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? "err-consent" : undefined}
                required
              />
              {t(
                "Acepto el aviso de privacidad.",
                "I accept the privacy notice.",
              )}
            </label>
            <small id="err-consent" className="error">
              {errors.consent}
            </small>
            <a href="/privacy" target="_blank" className="textLink">
              {t("Leer privacidad", "Read privacy notice")} ↗
            </a>
            {Object.keys(errors).length > 0 && (
              <p role="alert">
                {t(
                  "Revise los campos indicados.",
                  "Review the indicated fields.",
                )}
              </p>
            )}
            <button className="cta" disabled={phase === "loading"}>
              {phase === "loading"
                ? t("Procesando…", "Processing…")
                : t("Simular solicitud", "Simulate request")}{" "}
              ↗
            </button>
          </fieldset>
        </form>
      )}
    </section>
  );
}
