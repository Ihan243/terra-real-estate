"use client";
import Photo from "./Photo";
import { useState, useRef } from "react";
import {
  Expand,
  X,
  ChevronRight,
  ChevronLeft,
  Share2,
  Images,
} from "lucide-react";
import { useUI, CTA, Cards, Demo, Fav } from "./ui";
import { price, properties, valueLabel, type Property } from "./data";
import MapView from "./Map";
function Floor({ p }: { p: Property }) {
  const { t } = useUI();
  return (
    <figure className="floor">
      <svg
        viewBox="0 0 640 280"
        role="img"
        aria-label={t(
          "Plano esquemático de distribución",
          "Illustrative floor plan",
        )}
      >
        <defs>
          <pattern
            id="gridlines"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M12 0H0V12"
              fill="none"
              stroke="#dbd8ca"
              strokeWidth=".6"
            />
          </pattern>
        </defs>
        <rect width="640" height="280" fill="url(#gridlines)" />
        <g stroke="#4d554a" fill="#f4f2e9" strokeWidth="4">
          <path d="M45 40H595V236H45Z" />
          <path d="M45 115H595M345 115V236M465 115V236" fill="none" />
          {Array.from({ length: p.beds - 1 }, (_, i) => (
            <path
              d={"M" + (45 + ((i + 1) * 550) / p.beds) + " 40v75"}
              key={i}
            />
          ))}
        </g>
        <g fontSize="13" textAnchor="middle" fill="#384036">
          {Array.from({ length: p.beds }, (_, i) => (
            <text key={i} x={45 + ((i + 0.5) * 550) / p.beds} y="83">
              {t("Dorm.", "Bed ")} {i + 1}
            </text>
          ))}
          <text x="195" y="180">
            {t("Sala y comedor", "Living / Dining")}
          </text>
          <text x="406" y="180">
            {t("Cocina", "Kitchen")}
          </text>
          <text x="530" y="180">
            {t("Terraza", "Terrace")}
          </text>
        </g>
      </svg>
      <figcaption>
        {t(
          "Distribución ilustrativa · Sin escala",
          "Illustrative layout · Not to scale",
        )}
      </figcaption>
    </figure>
  );
}
export default function Detail({ p }: { p: Property }) {
  const { t, en } = useUI();
  const [idx, I] = useState(0),
    [share, S] = useState("");
  const modal = useRef<HTMLDialogElement>(null),
    touch = useRef(0);
  const next = (d: number) =>
    I((i) => (i + d + p.images.length) % p.images.length);
  const open = (i: number) => {
    I(i);
    modal.current?.showModal();
  };
  const close = () => {
    if (document.fullscreenElement)
      void document.exitFullscreen().catch(() => {});
    modal.current?.close();
  };
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      S(t("Enlace copiado", "Link copied"));
    } catch {
      S(location.href);
    }
  }
  const actions = (
    <>
      <CTA href={"/contact?property=" + p.slug}>
        {t("Solicitar información", "Request information")}
      </CTA>
      <CTA secondary href={"/schedule-viewing?property=" + p.slug}>
        {t("Agendar visita", "Schedule a viewing")}
      </CTA>
    </>
  );
  return (
    <>
      <div className="photoHero">
        <Photo
          sizes="100vw"
          fetchPriority="high"
          src={p.images[0]}
          alt={p.name}
        />
        <div className="wrap">
          <span className="eyebrow line">
            {p.location} · {valueLabel(p.op, en)}
          </span>
          <h1>{p.name}</h1>
          <p>{price(p, en)}</p>
          <button className="glass" onClick={() => open(0)}>
            <Images />
            {t("Ver galería", "View gallery")} ({p.images.length})
          </button>
        </div>
      </div>
      <div className="wrap section detail">
        <article>
          <Demo />
          <h2>{t("Descripción de la residencia", "About the residence")}</h2>
          <p>{en ? p.en : p.es}</p>
          <div className="facts">
            {[
              [t("Habitaciones", "Bedrooms"), p.beds],
              [t("Baños", "Bathrooms"), p.baths],
              [t("Estacionamientos", "Parking spaces"), p.parking],
              [t("Construcción", "Floor area"), p.area + " m²"],
              [t("Terreno", "Lot area"), p.lot + " m²"],
              [
                t("Publicación", "Published"),
                new Intl.DateTimeFormat(en ? "en-US" : "es-CR", {
                  dateStyle: "medium",
                  timeZone: "UTC",
                }).format(new Date(p.date)),
              ],
            ].map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
          <h3>{t("Amenidades y acabados", "Amenities and finishes")}</h3>
          <p>{p.amenities.map((a) => valueLabel(a, en)).join(" · ")}</p>
          <h3>{t("Galería arquitectónica", "Architectural gallery")}</h3>
          <div className="thumbs">
            {p.images.map((s, i) => (
              <button
                key={i}
                onClick={() => open(i)}
                aria-label={t("Ampliar foto ", "Enlarge photo ") + (i + 1)}
              >
                <Photo loading="lazy" alt={p.name + " " + (i + 1)} src={s} />
              </button>
            ))}
          </div>
          <h3>{t("Plano arquitectónico", "Architectural floor plan")}</h3>
          <Floor p={p} />
          <h3>{t("Entorno", "Setting")}</h3>
          <MapView items={[p]} />
        </article>
        <aside className="contactCard">
          <span className="eyebrow">
            {t("Precio ilustrativo", "Illustrative price")}
          </span>
          <h3>{price(p, en)}</h3>
          {actions}
          <a className="advisorLink" href={"/agents/" + p.agent.slug}>
            {p.agent.name} ↗
            <small>{t("Perfil demostrativo", "Demonstration profile")}</small>
          </a>
          <div className="actions">
            <Fav p={p} />
            <button onClick={copy}>
              <Share2 size={16} /> {t("Compartir", "Share")}
            </button>
          </div>
          <small role="status">{share}</small>
        </aside>
      </div>
      <div className="mobileContact">{actions}</div>
      <section className="wrap section">
        <h2>{t("Propiedades relacionadas", "Related properties")}</h2>
        <Cards
          items={properties
            .filter((x) => x.id !== p.id)
            .sort(
              (a, b) => Number(b.type === p.type) - Number(a.type === p.type),
            )
            .slice(0, 2)}
        />
      </section>
      <dialog
        className="lightbox"
        ref={modal}
        onCancel={close}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") next(-1);
          if (e.key === "ArrowRight") next(1);
        }}
      >
        <div className="galleryScreen">
          <div className="between">
            <span>
              {p.name} · {idx + 1} / {p.images.length}
            </span>
            <div>
              <button
                aria-label={t("Pantalla completa", "Full screen")}
                onClick={() => {
                  if (document.fullscreenElement)
                    void document.exitFullscreen();
                  else
                    void modal.current?.firstElementChild
                      ?.requestFullscreen?.()
                      .catch(() => {});
                }}
              >
                <Expand />
              </button>
              <button aria-label={t("Cerrar", "Close")} onClick={close}>
                <X />
              </button>
            </div>
          </div>
          <Photo
            key={idx}
            src={p.images[idx]}
            alt={p.name + " · " + (idx + 1)}
            draggable={false}
            onPointerDown={(e) => {
              touch.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerUp={(e) => {
              const dx = e.clientX - touch.current;
              if (Math.abs(dx) > 40) next(dx < 0 ? 1 : -1);
            }}
          />
          <div className="actions">
            <button
              aria-label={t("Anterior", "Previous")}
              onClick={() => next(-1)}
            >
              <ChevronLeft />
            </button>
            <button aria-label={t("Siguiente", "Next")} onClick={() => next(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
