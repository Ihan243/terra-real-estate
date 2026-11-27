"use client";
import { useRef, useState, useEffect } from "react";
import { LayoutGrid, List, MapPin, SlidersHorizontal, X } from "lucide-react";
import { properties, locations, valueLabel } from "./data";
import { useUI, Card, Empty, Heading, Demo } from "./ui";
import MapView from "./Map";
export type Query = Record<string, string>;
export function Catalogue({ query }: { query: Query }) {
  const { en, t } = useUI(),
    [f, set] = useState(query);
  const drawer = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const back = () =>
      set(Object.fromEntries(new URLSearchParams(location.search)));
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  function update(k: string, v: string) {
    const q = { ...f, [k]: v };
    if (!v) delete q[k];
    commit(q);
  }
  function commit(q: Query) {
    set(q);
    const params = new URLSearchParams(q);
    history.replaceState(
      null,
      "",
      location.pathname + (params.size ? "?" + params : ""),
    );
  }
  const keys = [
    "op",
    "location",
    "type",
    "minPrice",
    "maxPrice",
    "beds",
    "baths",
    "area",
    "lot",
    "amenity",
    "name",
  ];
  const names = [
    t("Modalidad", "Transaction"),
    t("Ubicación", "Location"),
    t("Tipo", "Type"),
    t("Precio mínimo", "Minimum price"),
    t("Precio máximo", "Maximum price"),
    t("Habitaciones mín.", "Min. bedrooms"),
    t("Baños mín.", "Min. bathrooms"),
    t("Construcción mín. (m²)", "Min. floor area (m²)"),
    t("Terreno mín. (m²)", "Min. lot (m²)"),
    t("Amenidades", "Amenities"),
    t("Nombre", "Name"),
  ];
  const options: Record<string, string[]> = {
    op: ["venta", "alquiler"],
    location: locations.map((l) => l.name),
    type: ["Residencia", "Villa", "Apartamento"],
    amenity: ["Piscina", "Seguridad 24/7", "Terraza", "Vista al mar"],
  };
  const result = properties
    .filter(
      (p) =>
        (!f.op || f.op === p.op) &&
        (!f.location || f.location === p.location) &&
        (!f.type || f.type === p.type) &&
        p.price >= Number(f.minPrice || 0) &&
        p.price <= Number(f.maxPrice || Infinity) &&
        p.beds >= Number(f.beds || 0) &&
        p.baths >= Number(f.baths || 0) &&
        p.area >= Number(f.area || 0) &&
        p.lot >= Number(f.lot || 0) &&
        (!f.amenity ||
          f.amenity.split("|").every((a) => p.amenities.includes(a))) &&
        p.name.toLowerCase().includes((f.name || "").toLowerCase()),
    )
    .sort((a, b) =>
      f.sort === "asc"
        ? a.price - b.price
        : f.sort === "desc"
          ? b.price - a.price
          : f.sort === "recent"
            ? b.date.localeCompare(a.date)
            : 0,
    );
  function filterFields() {
    return (
      <>
        {keys.map((k, i) =>
          k === "amenity" ? (
            <fieldset key={k}>
              <legend>{names[i]}</legend>
              {options.amenity.map((a) => (
                <label className="check" key={a}>
                  <input
                    type="checkbox"
                    checked={(f.amenity || "").split("|").includes(a)}
                    onChange={(e) =>
                      update(
                        k,
                        (e.target.checked
                          ? [...(f.amenity ? f.amenity.split("|") : []), a]
                          : (f.amenity || "").split("|").filter((x) => x !== a)
                        ).join("|"),
                      )
                    }
                  />
                  {valueLabel(a, en)}
                </label>
              ))}
            </fieldset>
          ) : (
            <label key={k}>
              {names[i]}
              {options[k] ? (
                <select
                  aria-label={names[i]}
                  value={f[k] || ""}
                  onChange={(e) => update(k, e.target.value)}
                >
                  <option value="">
                    {t("Todas las opciones", "All options")}
                  </option>
                  {options[k].map((x) => (
                    <option key={x} value={x}>
                      {valueLabel(x, en)}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={k === "name" ? "search" : "number"}
                  min="0"
                  step={k === "baths" ? ".5" : "1"}
                  value={f[k] || ""}
                  onChange={(e) => update(k, e.target.value)}
                />
              )}
            </label>
          ),
        )}
      </>
    );
  }
  return (
    <section className="wrap section">
      <Heading
        tag={t("Colección residencial", "Residential collection")}
        title={t("Propiedades en Costa Rica", "Properties in Costa Rica")}
      />
      <Demo />
      <h2 className="visuallyHidden">{t("Resultados", "Results")}</h2>
      <div className="catalogue">
        <aside className="filters">{filterFields()}</aside>
        <div>
          <div className="toolbar">
            <button
              className="mobileFilter"
              onClick={() => drawer.current?.showModal()}
            >
              <SlidersHorizontal size={16} />
              {t("Filtros", "Filters")}
            </button>
            <strong aria-live="polite">
              {result.length} {t("resultados", "results")}
            </strong>
            <select
              aria-label={t("Ordenar", "Sort")}
              value={f.sort || ""}
              onChange={(e) => update("sort", e.target.value)}
            >
              {[
                ["", t("Relevancia", "Relevance")],
                ["asc", t("Precio ascendente", "Price ascending")],
                ["desc", t("Precio descendente", "Price descending")],
                ["recent", t("Recientes", "Newest")],
              ].map(([v, l]) => (
                <option value={v} key={v}>
                  {l}
                </option>
              ))}
            </select>
            <div className="seg">
              {[LayoutGrid, List, MapPin].map((Icon, i) => {
                const v = ["grid", "list", "map"][i];
                return (
                  <button
                    key={v}
                    aria-label={
                      [
                        t("Cuadrícula", "Grid"),
                        t("Lista", "List"),
                        t("Mapa", "Map"),
                      ][i]
                    }
                    aria-pressed={(f.view || "grid") === v}
                    onClick={() => update("view", v)}
                  >
                    <Icon size={17} />
                  </button>
                );
              })}
            </div>
          </div>
          <div className="chips">
            {keys
              .filter((k) => f[k])
              .flatMap((k) =>
                (k === "amenity" ? f[k].split("|") : [f[k]]).map((v) => (
                  <button
                    key={k + v}
                    onClick={() =>
                      update(
                        k,
                        k === "amenity"
                          ? f[k]
                              .split("|")
                              .filter((a) => a !== v)
                              .join("|")
                          : "",
                      )
                    }
                  >
                    {names[keys.indexOf(k)]} · {valueLabel(v, en)} ×
                  </button>
                )),
              )}
            {keys.some((k) => f[k]) && (
              <button
                onClick={() =>
                  commit(
                    Object.fromEntries(
                      Object.entries(f).filter(([k]) => !keys.includes(k)),
                    ),
                  )
                }
              >
                {t("Limpiar filtros", "Clear filters")}
              </button>
            )}
          </div>
          {!result.length ? (
            <Empty />
          ) : f.view === "map" ? (
            <MapView items={result} />
          ) : (
            <div className={"cards " + (f.view === "list" ? "list" : "")}>
              {result.map((p, i) => (
                <Card key={p.id} p={p} priority={i === 0} />
              ))}
            </div>
          )}
        </div>
      </div>
      <dialog ref={drawer} className="drawer">
        <div className="between">
          <h3>{t("Filtros", "Filters")}</h3>
          <button
            onClick={() => drawer.current?.close()}
            aria-label={t("Cerrar", "Close")}
          >
            <X />
          </button>
        </div>
        {filterFields()}
        <button className="cta" onClick={() => drawer.current?.close()}>
          {t("Ver resultados", "View results")} ({result.length})
        </button>
      </dialog>
    </section>
  );
}
