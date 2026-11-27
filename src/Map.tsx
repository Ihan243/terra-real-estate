"use client";
import Photo from "./Photo";
import { useRef, useState } from "react";
import { Plus, Minus, LocateFixed } from "lucide-react";
import { type Property, price } from "./data";
import { useUI } from "./ui";
export default function MapView({ items }: { items: Property[] }) {
  const { t, en } = useUI();
  const [id, set] = useState(""),
    [zoom, Z] = useState(1),
    [pan, P] = useState([0, 0]);
  const drag = useRef<number[] | null>(null);
  const p = items.find((x) => x.id === id) ?? items[0];
  if (!p) return null;
  return (
    <div className="mapbox">
      <div
        className="map"
        aria-label={t(
          "Mapa demostrativo de Costa Rica",
          "Illustrative map of Costa Rica",
        )}
        tabIndex={0}
        onKeyDown={(e) => {
          const d: Record<string, number[]> = {
            ArrowLeft: [25, 0],
            ArrowRight: [-25, 0],
            ArrowUp: [0, 25],
            ArrowDown: [0, -25],
          };
          if (d[e.key]) {
            e.preventDefault();
            P([pan[0] + d[e.key][0], pan[1] + d[e.key][1]]);
          }
        }}
        onPointerDown={(e) => {
          if ((e.target as Element).closest("button")) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = [e.clientX, e.clientY, ...pan];
        }}
        onPointerMove={(e) => {
          if (drag.current) {
            const [x, y, a, b] = drag.current;
            P([a + e.clientX - x, b + e.clientY - y]);
          }
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <div
          className="maplayer"
          style={{
            transform:
              "translate(" +
              pan[0] +
              "px," +
              pan[1] +
              "px) scale(" +
              zoom +
              ")",
          }}
        >
          <svg
            viewBox="0 0 800 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect width="800" height="420" fill="#c3d7d3" />
            <path
              d="M0 0H800V420H624L540 354 455 300 398 239 331 211 281 154 243 144 247 186 265 232 232 244 172 204 127 190 95 130 47 103 65 70 12 46Z"
              fill="#d9deca"
            />
            <g fill="none" stroke="#a9b49d" strokeWidth="2">
              <path d="M45 0 Q130 65 180 60 T355 130T600 250T800 345M105 0Q150 45 230 40T435 140T725 295M195 0Q275 50 330 45T520 122T790 209" />
            </g>
            <path
              d="M98 64 Q268 42 327 130 T592 212"
              fill="none"
              stroke="#faf4d8"
              strokeWidth="5"
            />
          </svg>
          <i>{t("Océano Pacífico", "Pacific Ocean")}</i>
          {items.map((x, i) => {
            const cluster = items.filter((h) => h.coords.region === "San José");
            const offset =
              x.coords.region === "San José" && cluster.length > 1
                ? (cluster.indexOf(x) - (cluster.length - 1) / 2) * 30
                : 0;
            const near = items
              .slice(0, i)
              .filter((v) => v.location === x.location).length;
            return (
              <button
                key={x.id}
                className={"pin " + (x.id === p.id ? "active" : "")}
                aria-label={x.name}
                style={{
                  left:
                    "calc(" +
                    (((x.coords.lng + 86.2) / 2.65) * 100 + near * 2.6) +
                    "% + " +
                    offset +
                    "px)",
                  top: ((10.88 - x.coords.lat) / 1.84) * 100 + near * 7 + "%",
                }}
                onClick={() => set(x.id)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <div className="zoom">
          <button
            aria-label="Zoom +"
            onClick={() => Z(Math.min(zoom + 0.4, 3))}
          >
            <Plus />
          </button>
          <button
            aria-label="Zoom −"
            onClick={() => Z(Math.max(zoom - 0.4, 0.8))}
          >
            <Minus />
          </button>
          <button
            aria-label={t("Centrar", "Recenter")}
            onClick={() => {
              Z(1);
              P([0, 0]);
            }}
          >
            <LocateFixed />
          </button>
        </div>
      </div>
      <small className="note">
        {t(
          "Mapa esquemático · Ubicaciones aproximadas",
          "Schematic map · Approximate locations",
        )}
      </small>
      <label>
        {t("Propiedad seleccionada", "Selected property")}
        <select value={p.id} onChange={(e) => set(e.target.value)}>
          {items.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
      </label>
      {items.length > 1 && (
        <div
          className="mapList"
          aria-label={t("Listado del mapa", "Map listing")}
        >
          {items.map((home, i) => (
            <button
              aria-pressed={home.id === p.id}
              key={home.id}
              onClick={() => set(home.id)}
            >
              {i + 1}. {home.name}
            </button>
          ))}
        </div>
      )}
      <a className="mapPreview" href={"/properties/" + p.slug}>
        <Photo src={p.images[0]} alt="" />
        <span>
          <strong>{p.name}</strong>
          <br />
          {p.location} · {price(p, en)}
        </span>
        ↗
      </a>
    </div>
  );
}
