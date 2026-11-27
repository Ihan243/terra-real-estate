import fs from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "playwright";
const base = process.env.QA_URL || "http://127.0.0.1:3481";
await fs.mkdir("qa", { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  }),
  p = await context.newPage(),
  errors = [],
  checks = [];
p.on("request", (r) => {
  if (r.method() === "POST" || !r.url().startsWith(base))
    errors.push("Unexpected network request " + r.method() + " " + r.url());
});
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
const goto = async (path) => {
  await p.goto(base + path);
  await p.locator("main").waitFor({ state: "attached" });
};
const ok = (name) => {
  checks.push(name);
  console.log("PASS", name);
};
try {
  await goto("/");
  await p.locator(".entrance[open]").waitFor();
  await p.mouse.move(35, 100);
  await p.mouse.move(45, 110);
  await p.locator(".entrance.rendered").waitFor();
  await p.screenshot({ path: "qa/entrance-desktop.jpg", quality: 82 });
  await p.getByRole("button", { name: "Abre la puerta" }).press("Enter");
  await p.locator(".entrance").waitFor({ state: "detached" });
  await p.reload();
  assert.equal(await p.locator(".entrance").count(), 0);
  ok("WebGL, keyboard opening, removal and session persistence");
  await p.screenshot({ path: "qa/home-desktop.jpg", quality: 83 });
  await p.locator(".searchBar [name=location]").selectOption("Escazú");
  await p.locator(".searchBar button").click();
  await p.waitForURL("**/properties?**");
  assert.equal(await p.locator(".card").count(), 1);
  await p
    .getByRole("button", { name: "Guardar Casa Horizonte", exact: true })
    .click();
  await goto("/favorites");
  await p.locator(".card").waitFor();
  await p.reload();
  await p.locator(".card").waitFor();
  await p
    .getByRole("button", { name: "Quitar de guardadas Casa Horizonte" })
    .click();
  await p.locator(".empty").waitFor();
  ok("Homepage filter handoff and favorites add, persist, remove");
  await goto("/properties");
  await p.locator(".filters").getByLabel("Modalidad").selectOption("alquiler");
  assert.equal(await p.locator(".card").count(), 1);
  assert.match(await p.locator(".card h3").innerText(), /Patio del Sol/);
  await p.getByText("Limpiar filtros", { exact: true }).click();
  for (const [key, v, count] of [
    ["location", "Nosara", 1],
    ["type", "Apartamento", 1],
    ["minPrice", "1400000", 1],
    ["maxPrice", "300000", 2],
    ["beds", "5", 1],
    ["baths", "5", 1],
    ["area", "600", 1],
    ["lot", "3000", 1],
    ["amenity", "Vista al mar|Piscina", 3],
    ["name", "unmatched", 0],
  ]) {
    await goto("/properties?" + new URLSearchParams({ [key]: v }));
    assert.equal(await p.locator(".card").count(), count, key);
  }
  await goto("/properties");
  for (const [sort, first] of [
    ["asc", "Patio del Sol"],
    ["desc", "Canopy Estate"],
    ["recent", "Patio del Sol"],
  ]) {
    await p.getByLabel("Ordenar").selectOption(sort);
    assert.equal(await p.locator(".card h3").first().innerText(), first);
  }
  await p.getByRole("button", { name: "Lista", exact: true }).click();
  await p.locator(".cards.list").waitFor();
  await p.getByRole("button", { name: "Mapa", exact: true }).click();
  await p.locator(".pin").filter({ hasText: "2" }).click();
  await p.getByLabel("Propiedad seleccionada").selectOption("villa-oliva");
  assert.match(await p.locator(".mapPreview").innerText(), /Villa Oliva/);
  await p.getByLabel("Zoom +", { exact: true }).click();
  await p.locator(".map").press("ArrowLeft");
  await p.getByLabel("Centrar").click();
  ok(
    "Eleven filter dimensions, sorting, list, markers, zoom, keyboard pan and preview",
  );
  await goto("/properties/casa-horizonte");
  await p.getByRole("button", { name: /Ver galería/ }).click();
  await p.keyboard.press("ArrowRight");
  assert.match(await p.locator(".lightbox .between").innerText(), /2 \/ 4/);
  await p.getByLabel("Pantalla completa").click();
  await p.waitForFunction(() => Boolean(document.fullscreenElement));
  await p.getByLabel("Pantalla completa").click();
  await p.waitForFunction(() => !document.fullscreenElement);
  await p.keyboard.press("Escape");
  assert.equal(await p.locator(".lightbox").isVisible(), false);
  await p.locator(".contactCard").getByText("Agendar visita").click();
  await p.waitForURL("**/schedule-viewing?**");
  assert.equal(
    await p.locator("[name=property]").inputValue(),
    "casa-horizonte",
  );
  assert.match(await p.locator(".formPanel").innerText(), /Valeria Mendoza/);
  ok("Gallery, keyboard and viewing handoff");
  for (const mode of ["schedule-viewing", "list-your-property", "contact"]) {
    await goto("/" + mode + "?property=casa-horizonte");
    const form = p.locator(".formPanel");
    await form.locator("button[type=submit], button.cta").click();
    await form.getByRole("alert").waitFor();
    await form.locator("[name=name]").fill("Persona Demo");
    await form.locator("[name=email]").fill("demo@example.test");
    await form.locator("[name=phone]").fill("+506 00000000");
    if (mode === "schedule-viewing") {
      await form.locator("[name=date]").fill("2020-01-01");
      await form.locator("[name=time]").selectOption("11:00");
      await form.locator(".cta").click();
      assert.equal(
        await form.locator("[name=date]").getAttribute("aria-invalid"),
        "true",
      );
      await form.locator("[name=date]").fill("2099-01-01");
    }
    if (mode === "list-your-property") {
      for (const k of ["op", "location", "type"])
        await form.locator("[name=" + k + "]").selectOption({ index: 1 });
      await form.locator("[name=price]").fill("100000");
    }
    await form.locator("[name=consent]").check();
    await form.locator(".cta").click();
    await p.getByText("Simulación completada").waitFor();
  }
  ok(
    "Three simulated forms, required fields, past date rejection and confirmations",
  );
  await p.getByLabel("Switch to English").click();
  await p.waitForURL("**/contact?**lang=en");
  await goto("/properties");
  assert.equal(await p.locator("html").getAttribute("lang"), "en");
  assert.equal(await p.locator("h1").innerText(), "Properties in Costa Rica");
  assert.match(await p.title(), /Properties/);
  await p.getByLabel("Cambiar a español").click();
  await p.waitForURL("**lang=es");
  ok("Language persistence, title and HTML language");
  const xml = await (await p.request.get(base + "/sitemap.xml")).text();
  const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  for (const route of routes) {
    const res = await p.request.get(base + route);
    assert.equal(res.status(), 200, route);
    assert.match(await res.text(), /<h1/);
  }
  assert.equal(
    (await p.request.get(base + "/properties/missing")).status(),
    404,
  );
  ok(routes.length + " sitemap routes, initial HTML and invalid slug");
  for (const w of [320, 390, 768, 1024, 1280, 1440, 1920]) {
    await p.setViewportSize({ width: w, height: w < 600 ? 844 : 900 });
    for (const route of [
      "/",
      "/properties",
      "/properties?view=map",
      "/properties/casa-horizonte",
      "/favorites",
      "/locations",
      "/contact",
      "/list-your-property",
      "/schedule-viewing",
    ]) {
      await goto(route);
      const width = await p.evaluate(
        () => document.documentElement.scrollWidth,
      );
      assert.ok(width <= w, route + " overflows " + w + " to " + width);
      if (
        w === 390 &&
        ["/", "/properties", "/properties/casa-horizonte"].includes(route)
      )
        await p.screenshot({
          path:
            "qa/" +
            (route === "/" ? "home" : route.split("/").pop()) +
            "-mobile.jpg",
          quality: 82,
        });
    }
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await goto("/properties");
  await p.getByRole("button", { name: "Filtros", exact: true }).click();
  await p
    .locator(".drawer")
    .getByLabel("Tipo", { exact: true })
    .selectOption("Villa");
  await p.getByRole("button", { name: /Ver resultados/ }).click();
  assert.equal(await p.locator(".card").count(), 4);
  await p.getByLabel("Menú").click();
  await p.locator("nav").getByText("Servicios").click();
  await p.waitForURL("**/services");
  await p.getByRole("button", { name: /Alquileres residenciales/ }).click();
  ok(
    "Seven responsive widths across nine views, mobile drawer, navigation and services",
  );
  await p.evaluate(() => sessionStorage.clear());
  await goto("/");
  await p.locator(".entrance[open]").waitFor();
  await p.mouse.move(35, 100);
  await p.mouse.move(45, 110);
  await p.locator(".entrance.rendered").waitFor();
  await p.screenshot({ path: "qa/entrance-mobile.jpg", quality: 82 });
  await p.getByText("Omitir intro").click();
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.evaluate(() => sessionStorage.clear());
  await goto("/");
  await p.locator(".entrance[open]").waitFor();
  assert.equal(await p.locator(".scene canvas").count(), 0);
  await p.getByText("Abre la puerta").click();
  await p.locator(".entrance").waitFor({ state: "detached" });
  ok("Mobile WebGL, skip and reduced motion");
  const offlineGl = await browser.newContext();
  const fallback = await offlineGl.newPage();
  await fallback.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      if (kind.startsWith("webgl")) return null;
      return original.call(this, kind, ...args);
    };
  });
  await fallback.goto(base);
  await fallback.getByText("Abre la puerta").click();
  await fallback.locator(".entrance").waitFor({ state: "detached" });
  await fallback.locator(".hero h1").waitFor();
  await offlineGl.close();
  const plain = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await plain.newPage();
  await staticPage.goto(base);
  await staticPage.locator(".hero h1").waitFor();
  assert.equal(await staticPage.locator(".entrance").isVisible(), false);
  await staticPage.goto(base + "/contact");
  assert.equal(await staticPage.locator("[name=email]").isDisabled(), true);
  await plain.close();
  ok("No-WebGL fallback and access to HTML without JavaScript");
  await goto("/properties?range=500000-1000000");
  assert.equal(await p.locator(".card").count(), 3);
  await goto("/locations/papagayo");
  assert.equal(await p.locator(".empty").isVisible(), true);
  await goto("/properties?lang=en");
  assert.match(
    await (await p.request.get(base + "/properties?lang=en")).text(),
    /<html[^>]*lang="en"/,
  );
  ok("Price interval, empty location and direct English HTML");
  const entranceTest = await browser.newContext();
  const entry = await entranceTest.newPage();
  for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
    await entry.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    await entry.goto(base);
    const button = entry.locator(".doorAction");
    await button.waitFor();
    const box = await button.boundingBox();
    assert.ok(
      box &&
        box.x >= 0 &&
        box.x + box.width <= width &&
        box.y >= 0 &&
        box.y + box.height <= (width < 600 ? 844 : 900),
    );
  }
  await entry.setViewportSize({ width: 390, height: 844 });
  await entry.mouse.move(165, 200);
  await entry.locator(".entrance.rendered").waitFor();
  await entry.mouse.click(196, 240);
  await entry.locator(".entrance").waitFor({ state: "detached" });
  await entranceTest.close();
  ok("Entrance CTA at seven widths and direct raycast click on the door");
  const touch = await browser.newContext({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  const touchPage = await touch.newPage();
  await touchPage.goto(base + "/properties/casa-horizonte");
  await touchPage.getByRole("button", { name: /Ver galería/ }).tap();
  await touchPage.locator(".lightbox img").scrollIntoViewIfNeeded();
  const bounds = await touchPage.locator(".lightbox img").boundingBox();
  const y = bounds.y + bounds.height / 2,
    x = bounds.x + bounds.width * 0.75;
  const cdp = await touch.newCDPSession(touchPage);
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x, y }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x: x - 100, y }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  assert.match(
    await touchPage
      .locator(".lightbox .between")
      .filter({ hasText: "2 / 4" })
      .innerText(),
    /2 \/ 4/,
  );
  await touch.close();
  ok("Touch gallery navigation");
  assert.deepEqual(errors, []);
  ok("No console or runtime errors");
} finally {
  await fs.writeFile(
    "qa/browser-results.json",
    JSON.stringify({ checks, errors }, null, 2),
  );
  await browser.close();
}
