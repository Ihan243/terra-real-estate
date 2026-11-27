"use client";
import Photo from "./Photo";
import { useState } from "react";
import { ArrowUpRight, ArrowRight, MapPin, Search } from "lucide-react";
import {
  agents,
  properties,
  locations,
  services,
  serviceImages,
  valueLabel,
  hero,
} from "./data";
import { useUI, CTA, Cards, Empty, Heading } from "./ui";
export function SearchBar() {
  const { en, t } = useUI();
  return (
    <form className="searchBar" action="/properties">
      {[
        ["op", t("Modalidad", "Transaction"), ["venta", "alquiler"]],
        [
          "location",
          t("Ubicación", "Location"),
          ["", ...locations.map((x) => x.name)],
        ],
        [
          "type",
          t("Tipo de propiedad", "Property type"),
          ["", "Residencia", "Villa", "Apartamento"],
        ],
        [
          "range",
          t("Rango de precio", "Price range"),
          ["", "0-500000", "500000-1000000", "1000000-"],
        ],
      ].map((row) => {
        const [k, label, options] = row as [string, string, string[]];
        return (
          <label key={k}>
            {label}
            <select name={k}>
              {options.map((v) => (
                <option value={v} key={v}>
                  {!v
                    ? t("Cualquiera", "Any")
                    : k === "range"
                      ? {
                          "0-500000": "≤ ",
                          "500000-1000000": " – ",
                          "1000000-": "+",
                        }[v]
                      : valueLabel(v, en)}
                </option>
              ))}
            </select>
          </label>
        );
      })}
      <button className="cta">
        <Search size={16} />
        {t("Buscar", "Search")}
      </button>
    </form>
  );
}
export function Services({ compact = false }: { compact?: boolean }) {
  const { en, t } = useUI(),
    [index, set] = useState(0);
  return (
    <section className="wrap section">
      {compact ? (
        <h2>
          {t(
            "Acompañamiento integral y discreto.",
            "Considered guidance at every stage.",
          )}
        </h2>
      ) : (
        <Heading
          tag={t("Servicios", "Services")}
          title={t(
            "Servicios diseñados para cada etapa del habitar.",
            "Services for every stage of finding a home.",
          )}
        />
      )}
      <div className="editorial">
        <Photo
          className="featureImg mask"
          key={index}
          src={serviceImages[index]}
          alt={services[index][en ? 1 : 0]}
        />
        <div>
          {services.map((s, i) => (
            <div className="service" key={s[0]}>
              <button
                aria-expanded={index === i}
                onFocus={() => set(i)}
                onMouseEnter={() => set(i)}
                onClick={() => set(i)}
              >
                {s[en ? 1 : 0]} <span>{index === i ? "−" : "+"}</span>
              </button>
              {index === i && <p>{s[en ? 3 : 2]}</p>}
            </div>
          ))}
          <CTA href="/contact">{t("Solicitar asesoría", "Ask an advisor")}</CTA>
        </div>
      </div>
    </section>
  );
}
export function Team() {
  const { t, en } = useUI();
  return (
    <div className="team">
      {agents.map((a, i) => (
        <a href={"/agents/" + a.slug} key={a.slug}>
          <div
            className="agentTile"
            style={{
              backgroundImage:
                "linear-gradient(0deg,#20251c9c,#20251c32),url(" +
                serviceImages[i].replace(".webp", "-480.webp") +
                ")",
            }}
          >
            <span>
              {a.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
          </div>
          <small className="eyebrow">
            {t("Perfil demostrativo", "Demonstration profile")}
          </small>
          <h3>{a.name} ↗</h3>
          <p>{en ? a.en : a.es}</p>
        </a>
      ))}
    </div>
  );
}
export function Home() {
  const { t } = useUI();
  return (
    <>
      <section className="hero">
        <Photo
          loading="lazy"
          className="heroImage"
          sizes="100vw"
          src={hero}
          alt={t(
            "Residencia tropical con piscina",
            "Tropical residence with pool",
          )}
        />
        <div className="wrap heroContent">
          <div className="heroIntro">
            <span className="eyebrow">
              <MapPin size={15} /> Nosara, Guanacaste — Villa Brisa del Mar
            </span>
            <h1>
              {t(
                "Encuentra tu lugar en lo extraordinario.",
                "Find your place in the extraordinary.",
              )}
            </h1>
            <p>
              {t(
                "Propiedades excepcionales donde la arquitectura contemporánea dialoga con la naturaleza tropical de Costa Rica.",
                "Exceptional properties where contemporary architecture meets the tropical landscape of Costa Rica.",
              )}
            </p>
            <div className="actions">
              <CTA href="/properties">
                {t("Explorar propiedades", "Explore properties")}
              </CTA>
              <CTA secondary href="/contact">
                {t("Contactar un asesor", "Contact an advisor")}
              </CTA>
            </div>
            <a className="scrollHint eyebrow" href="#featured">
              {t("Desplazar para descubrir", "Scroll to discover")} ↓
            </a>
          </div>
          <SearchBar />
        </div>
      </section>
      <section id="featured" className="wrap section">
        <div className="sectionHead">
          <div>
            <span className="eyebrow line">
              {t(
                "Selección editorial · Demostración",
                "Editorial selection · Demonstration",
              )}
            </span>
            <h2>{t("Propiedades destacadas", "Featured properties")}</h2>
          </div>
          <a className="textLink" href="/properties">
            {t("Ver catálogo completo", "View the collection")}{" "}
            <ArrowRight size={16} />
          </a>
        </div>
        <Cards items={properties.slice(0, 4)} />
      </section>
      <section className="band">
        <div className="wrap section editorial">
          <div>
            <span className="eyebrow line">Costa Rica</span>
            <h2>
              {t(
                "Siete enclaves definidos por su geografía.",
                "Seven enclaves shaped by geography.",
              )}
            </h2>
            {locations.map((l) => (
              <a className="rowLink" href={"/locations/" + l.slug} key={l.slug}>
                {l.name}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
          <Photo
            className="featureImg"
            loading="lazy"
            alt="Papagayo"
            src={locations[6].image}
          />
        </div>
      </section>
      <Services compact />
      <section className="wrap section">
        <h2>{t("Nuestros asesores", "Our advisors")}</h2>
        <Team />
      </section>
      <section className="closing">
        <div className="wrap section">
          <h2>
            {t(
              "Tu próximo capítulo comienza aquí.",
              "Your next chapter starts here.",
            )}
          </h2>
          <CTA href="/list-your-property">
            {t("Enlistar su propiedad", "List your property")}
          </CTA>
        </div>
      </section>
    </>
  );
}
export function Editorial({ route, id }: { route: string; id?: string }) {
  const { t, en } = useUI();
  if (route === "services") return <Services />;
  if (route === "locations") {
    const l = locations.find((x) => x.slug === id);
    if (l) {
      const ps = properties.filter((p) => p.location === l.name);
      return (
        <>
          <div className="photoHero">
            <Photo sizes="100vw" loading="lazy" src={l.image} alt={l.name} />
            <div className="wrap">
              <span className="eyebrow">{l.region} · Costa Rica</span>
              <h1>{l.name}</h1>
            </div>
          </div>
          <section className="wrap section">
            <h2>{en ? l.en : l.es}</h2>
            <p>
              {t("Arquitectura", "Architecture")} · {en ? l.styleEn : l.style}
            </p>
            <CTA href={"/properties?location=" + encodeURIComponent(l.name)}>
              {t("Explorar el catálogo", "Explore the catalogue")}
            </CTA>
            <h3>{t("Propiedades disponibles", "Available properties")}</h3>
            {ps.length ? <Cards items={ps} /> : <Empty />}
          </section>
        </>
      );
    }
    return (
      <section className="wrap section">
        <Heading
          tag="Costa Rica"
          title={t(
            "Siete enclaves excepcionales.",
            "Seven exceptional enclaves.",
          )}
        />
        <div className="locations">
          {locations.map((l) => (
            <a href={"/locations/" + l.slug} key={l.slug}>
              <Photo loading="lazy" src={l.image} alt="" />
              <div>
                <small className="eyebrow">{l.region}</small>
                <h2>{l.name} ↗</h2>
                <p>{en ? l.en : l.es}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    );
  }
  if (route === "privacy")
    return (
      <section className="wrap section prose">
        <Heading
          tag="TERRA · AB Studio"
          title={t("Aviso de privacidad", "Privacy notice")}
        />
        <h3>{t("Datos de la demostración", "Demonstration data")}</h3>
        <p>
          {t(
            "Los formularios se procesan en la memoria del navegador. Al salir de la página se descartan sus campos. Las visitas y consultas son simulaciones.",
            "Forms are processed in browser memory. Leaving the page discards the fields. Viewings and enquiries are simulations.",
          )}
        </p>
        <h3>{t("Preferencias locales", "Local preferences")}</h3>
        <p>
          {t(
            "Las propiedades guardadas permanecen en el almacenamiento local. Una cookie recuerda su idioma y el almacenamiento de sesión recuerda si ha visto la entrada. Puede eliminar estos datos desde los ajustes del navegador.",
            "Saved homes use local storage. A cookie remembers your language, and session storage remembers your entrance visit. You can clear this data in browser settings.",
          )}
        </p>
      </section>
    );
  const a = agents.find((x) => x.slug === id);
  if (a)
    return (
      <section className="wrap section">
        <Heading
          tag={t("Asesoría · Perfil ficticio", "Advisory · Fictional profile")}
          title={a.name}
          desc={en ? a.en : a.es}
        />
        <div className="profile">
          <p>
            {a.zone}
            <br />
            {t("Idiomas · Español e inglés", "Languages · Spanish and English")}
          </p>
          <CTA href={"/contact?agent=" + a.slug}>
            {t("Contactar", "Get in touch")}
          </CTA>
        </div>
        <h2>{t("Propiedades asociadas", "Associated properties")}</h2>
        <Cards items={properties.filter((p) => p.agent.slug === a.slug)} />
      </section>
    );
  return (
    <section className="wrap section">
      {route === "about" ? (
        <>
          <Heading
            tag="TERRA — Real Estate"
            title={t(
              "Arquitectura, territorio y criterio humano.",
              "Architecture, landscape and human judgement.",
            )}
            desc={t(
              "TERRA nace como un estudio inmobiliario boutique ficticio de Costa Rica. Su historia parte de una pregunta: ¿cómo cambia una casa la forma de habitar un lugar?",
              "TERRA is a fictional boutique property studio in Costa Rica. Its story begins with a question: how does a house change the way we inhabit a place?",
            )}
          />
          <div className="editorial">
            <Photo className="featureImg" src={serviceImages[0]} alt="" />
            <div>
              {[
                [
                  t("Discreción", "Discretion"),
                  t(
                    "Escuchamos primero para entender cómo quiere vivir.",
                    "We listen first to understand how you want to live.",
                  ),
                ],
                [
                  t("Curaduría", "Curation"),
                  t(
                    "Recorremos cada espacio y leemos su relación con el paisaje.",
                    "We walk each space and study its relationship to the landscape.",
                  ),
                ],
                [
                  t("Rigor", "Rigour"),
                  t(
                    "Comparamos alternativas y documentamos cada paso de la selección.",
                    "We compare alternatives and document each step of the selection.",
                  ),
                ],
              ].map(([k, v]) => (
                <div className="service" key={k}>
                  <h3>{k}</h3>
                  <p>{v}</p>
                </div>
              ))}
            </div>
          </div>
          <h2>{t("Nuestros asesores", "Our advisors")}</h2>
        </>
      ) : (
        <Heading
          title={t("Nuestros asesores", "Our advisors")}
          tag={t("Equipo demostrativo", "Demonstration team")}
        />
      )}
      <Team />
    </section>
  );
}
