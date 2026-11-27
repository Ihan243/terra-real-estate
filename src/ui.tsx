"use client";
import Photo from "./Photo";
import { createContext, useContext, useState } from "react";
import {
  ArrowUpRight,
  Heart,
  BedDouble,
  Bath,
  Maximize,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { price, valueLabel, type Property } from "./data";
export const Settings = createContext({
  en: false,
  saved: [] as string[],
  toggle: (_id: string) => {
    void _id;
  },
});
export function useUI() {
  const s = useContext(Settings);
  return { ...s, t: (es: string, en: string) => (s.en ? en : es) };
}
export function CTA({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <a className={"cta " + (secondary ? "secondary" : "")} href={href}>
      {children}
      <ArrowUpRight size={17} />
    </a>
  );
}
export function Heading({
  tag,
  title,
  desc,
}: {
  tag?: string;
  title: string;
  desc?: string;
}) {
  return (
    <header className="heading">
      {tag && <span className="eyebrow line">{tag}</span>}
      <h1>{title}</h1>
      {desc && <p>{desc}</p>}
    </header>
  );
}
export function Fav({ p }: { p: Property }) {
  const { saved, toggle, t } = useUI();
  const on = saved.includes(p.id);
  return (
    <button
      className="icon fav"
      aria-pressed={on}
      aria-label={
        (on
          ? t("Quitar de guardadas", "Remove from saved")
          : t("Guardar", "Save")) +
        " " +
        p.name
      }
      onClick={() => toggle(p.id)}
    >
      <Heart size={18} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
export function Card({
  p,
  priority = false,
}: {
  p: Property;
  priority?: boolean;
}) {
  const { en, t } = useUI();
  const [i, set] = useState(0);
  return (
    <article className="card">
      <div className="cardMedia">
        <a href={"/properties/" + p.slug}>
          <Photo
            fetchPriority={priority ? "high" : undefined}
            src={p.images[i]}
            alt={p.name + " · " + (i + 1)}
          />
        </a>
        <span className="tag">{valueLabel(p.op, en)}</span>
        <Fav p={p} />
        <div className="cardNav">
          <button
            aria-label={t("Foto anterior", "Previous photo")}
            onClick={() => set((i + p.images.length - 1) % p.images.length)}
          >
            <ChevronLeft size={16} />
          </button>
          <small>
            {i + 1} / {p.images.length}
          </small>
          <button
            aria-label={t("Foto siguiente", "Next photo")}
            onClick={() => set((i + 1) % p.images.length)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className="cardInfo">
        <span className="eyebrow">
          {p.location} · {valueLabel(p.type, en)}
        </span>
        <a href={"/properties/" + p.slug}>
          <h3>{p.name}</h3>
        </a>
        <p>{price(p, en)}</p>
        <div className="specs">
          <span title={t("Habitaciones", "Bedrooms")}>
            <BedDouble />
            {p.beds}
          </span>
          <span title={t("Baños", "Bathrooms")}>
            <Bath />
            {p.baths}
          </span>
          <span>
            <Maximize />
            {p.area} m²
          </span>
          <a aria-label={p.name} href={"/properties/" + p.slug}>
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}
export function Cards({ items }: { items: Property[] }) {
  return (
    <div className="cards">
      {items.map((p) => (
        <Card key={p.id} p={p} />
      ))}
    </div>
  );
}
export function Empty() {
  const { t } = useUI();
  return (
    <p className="empty">
      {t(
        "No hay propiedades en esta selección.",
        "There are no properties in this selection.",
      )}
    </p>
  );
}
export function Demo() {
  const { t } = useUI();
  return (
    <small className="note">
      {t(
        "Proyecto conceptual · Anuncios ficticios y precios ilustrativos.",
        "Concept project · Fictional listings and illustrative prices.",
      )}
    </small>
  );
}
