"use client";
import { useState, useEffect, useRef } from "react";
import { Heart, Menu, X } from "lucide-react";
import { pages, properties } from "./data";
import { hero } from "./data";
import { Settings, CTA, Cards, Heading, Empty } from "./ui";
import { Catalogue } from "./Catalogue";
import Detail from "./Detail";
import Forms from "./Forms";
import Door from "./Door";
import { Home, Editorial } from "./Editorial";
export default function Site({
  path,
  en,
  query,
}: {
  path: string[];
  en: boolean;
  query: Record<string, string>;
}) {
  const [route = "", id] = path,
    [saved, save] = useState<string[]>([]),
    [menu, M] = useState(false);
  const main = useRef<HTMLElement>(null);
  const t = (a: string, b: string) => (en ? b : a);
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "es";
    if (query.lang)
      document.cookie =
        "terra_lang=" +
        (en ? "en" : "es") +
        "; Path=/; SameSite=Lax; Max-Age=31536000";
    const sync = () => {
      try {
        const a: unknown = JSON.parse(
          localStorage.getItem("terra_saved_ids") || "[]",
        );
        if (Array.isArray(a))
          save(
            a.filter(
              (x) =>
                typeof x === "string" && properties.some((p) => p.id === x),
            ),
          );
      } catch {}
    };
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [en, query.lang]);
  useEffect(() => {
    if (!main.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    main.current
      .querySelectorAll(".sectionHead,.editorial,.team,.closing h2")
      .forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, [route]);
  function toggle(id: string) {
    const next = saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id];
    save(next);
    try {
      localStorage.setItem("terra_saved_ids", JSON.stringify(next));
    } catch {}
  }
  function lang() {
    const l = en ? "es" : "en";
    document.cookie =
      "terra_lang=" + l + "; Path=/; SameSite=Lax; Max-Age=31536000";
    const u = new URL(location.href);
    u.searchParams.set("lang", l);
    location.assign(u);
  }
  const nav = ["", "properties", "locations", "services", "about", "contact"];
  const p = properties.find((x) => x.slug === id);
  return (
    <Settings.Provider value={{ en, saved, toggle }}>
      <a className="skip" href="#main">
        {t("Saltar al contenido", "Skip to content")}
      </a>
      <header className="siteHeader">
        <div className="wrap navBar">
          <a className="wordmark" href="/">
            TERRA <small>REAL ESTATE</small>
          </a>
          <nav
            className={menu ? "open" : ""}
            aria-label={t("Navegación principal", "Main navigation")}
          >
            {nav.map((k) => (
              <a
                aria-current={route === k ? "page" : undefined}
                key={k}
                href={"/" + k}
              >
                {pages[k][en ? 1 : 0]}
              </a>
            ))}
          </nav>
          <div className="actions">
            <button
              className="lang"
              onClick={lang}
              aria-label={
                en
                  ? "EN / ES · Cambiar a español"
                  : "ES / EN · Switch to English"
              }
            >
              {en ? "EN / ES" : "ES / EN"}
            </button>
            <a
              className="savedLink"
              aria-label={
                t("Guardadas", "Saved homes") + " (" + saved.length + ")"
              }
              href="/favorites"
            >
              <Heart size={18} />
              {saved.length || ""}
            </a>
            <a className="cta navCta" href="/properties">
              {t("Buscar propiedad", "Find a property")}
            </a>
            <button
              className="hamb"
              aria-expanded={menu}
              aria-label={t("Menú", "Menu")}
              onClick={() => M(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main ref={main} tabIndex={-1} id="main">
        {!route ? (
          <Home />
        ) : route === "properties" ? (
          p ? (
            <Detail p={p} />
          ) : (
            <Catalogue query={query} />
          )
        ) : route === "favorites" ? (
          <section className="wrap section">
            <Heading
              tag={t("Mi selección", "My collection")}
              title={
                t("Propiedades guardadas", "Saved properties") +
                " (" +
                saved.length +
                ")"
              }
            />
            {saved.length ? (
              <Cards items={properties.filter((x) => saved.includes(x.id))} />
            ) : (
              <>
                <Empty />
                <CTA href="/properties">
                  {t("Explorar propiedades", "Explore properties")}
                </CTA>
              </>
            )}
          </section>
        ) : ["contact", "schedule-viewing", "list-your-property"].includes(
            route,
          ) ? (
          <Forms mode={route} query={query} />
        ) : (
          <Editorial route={route} id={id} />
        )}
      </main>
      <footer>
        <div className="wrap">
          <div className="footerMain">
            <a className="wordmark" href="/">
              TERRA <small>REAL ESTATE</small>
            </a>
            <div>
              {[
                "properties",
                "locations",
                "services",
                "about",
                "agents",
                "list-your-property",
                "favorites",
                "contact",
                "privacy",
              ].map((k) => (
                <a href={"/" + k} key={k}>
                  {pages[k][en ? 1 : 0]}
                </a>
              ))}
            </div>
          </div>
          <p>
            {t(
              "Anuncios, precios y perfiles ficticios. Formularios de demostración.",
              "Fictional listings, prices and profiles. Demonstration forms.",
            )}
          </p>
          <div className="footerBase">
            <span>Designed &amp; Developed by AB Studio.</span>
            <span>Concept website — Demonstration project.</span>
          </div>
        </div>
      </footer>
      {!route && <Door en={en} hero={hero} />}
    </Settings.Provider>
  );
}
