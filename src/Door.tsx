"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, MoveUpRight } from "lucide-react";
import type { createDoor } from "./scene";

export default function Door({ en, hero }: { en: boolean; hero: string }) {
  const [visible, show] = useState(true),
    [opening, setOpening] = useState(false),
    [ready, setReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    host = useRef<HTMLDivElement>(null),
    engine = useRef<ReturnType<typeof createDoor> | null>(null);
  const loading = useRef<Promise<void> | null>(null),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null),
    active = useRef(false),
    busy = useRef(false);
  const finish = useCallback(() => {
    active.current = false;
    try {
      sessionStorage.setItem("terra_intro_seen", "true");
    } catch {}
    document.documentElement.classList.add("introSeen");
    show(false);
    requestAnimationFrame(() =>
      document.getElementById("main")?.focus({ preventScroll: true }),
    );
  }, []);
  const animating = useRef(false);
  const start = useRef<() => void>(() => {});
  const prepare = useCallback(() => {
    if (
      !loading.current &&
      active.current &&
      !matchMedia("(prefers-reduced-motion:reduce)").matches
    ) {
      loading.current = import("./scene")
        .then(({ createDoor }) => {
          if (active.current && host.current && !animating.current) {
            engine.current = createDoor(host.current, () => start.current());
            setReady(true);
          }
        })
        .catch(() => {});
    }
    return loading.current;
  }, []);
  const open = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const pending = prepare();
    if (pending)
      await Promise.race([
        pending,
        new Promise((resolve) => setTimeout(resolve, 950)),
      ]);
    if (!active.current) return;
    animating.current = true;
    setOpening(true);
    engine.current?.open();
    timer.current = setTimeout(
      finish,
      matchMedia("(prefers-reduced-motion:reduce)").matches ? 150 : 2250,
    );
  }, [finish, prepare]);
  useEffect(() => {
    start.current = open;
  }, [open]);
  useEffect(() => {
    if (!visible) return;
    try {
      if (
        document.documentElement.classList.contains("introSeen") ||
        sessionStorage.getItem("terra_intro_seen")
      ) {
        show(false);
        return;
      }
    } catch {}
    active.current = true;
    dialog.current?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      active.current = false;
      document.body.style.overflow = old;
      engine.current?.dispose();
      engine.current = null;
      if (timer.current) clearTimeout(timer.current);
    };
  }, [visible]);
  if (!visible) return null;
  return (
    <dialog
      ref={dialog}
      className={
        "entrance " + (opening ? "opening " : "") + (ready ? "rendered" : "")
      }
      aria-labelledby="door-title"
      onPointerMove={prepare}
      onPointerDown={prepare}
      onCancel={finish}
      style={{ "--reveal": "url(" + hero + ")" } as React.CSSProperties}
    >
      <div className="doorFallback" onClick={open}>
        <div />
      </div>
      <picture className="doorPoster" onClick={open}>
        <source
          media="(max-width:700px)"
          srcSet="/media/entrance-narrow.webp"
        />
        <img fetchPriority="high" src="/media/entrance-wide.webp" alt="" />
      </picture>
      <div className="scene" ref={host} />
      <div className="doorShade" />
      <div className="doorTop">
        <div className="wordmark">
          TERRA <small>REAL ESTATE</small>
        </div>
        <button onClick={finish}>
          {en ? "Skip intro" : "Omitir intro"} <MoveUpRight size={15} />
        </button>
      </div>
      <section className="doorWords">
        <span className="eyebrow line">Beyond the Door</span>
        <h1 id="door-title">
          {en
            ? "Every extraordinary place begins somewhere."
            : "Todo lugar extraordinario comienza en alguna parte."}
        </h1>
        <button className="doorAction" onClick={open}>
          <span>
            <ArrowRight />
          </span>
          {en ? "Open the door" : "Abre la puerta"}
        </button>
      </section>
      <div className="doorFoot">
        <span>TERRA — COSTA RICA</span>
        <span>AB STUDIO</span>
      </div>
    </dialog>
  );
}
