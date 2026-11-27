import * as T from "three";

function surface(wood: boolean, stone = false) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  let seed = 1729;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  ctx.fillStyle = wood ? "#ad8059" : stone ? "#948879" : "#b9ac94";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < (wood ? 5000 : 70000); i++) {
    const light = rand() > 0.53;
    ctx.fillStyle = light ? "rgba(251,226,188,.13)" : "rgba(36,26,16,.14)";
    const x = rand() * 512,
      y = rand() * 512;
    ctx.fillRect(
      x,
      y,
      wood ? rand() * 1.8 : rand() * 3 + 0.5,
      wood ? rand() * 210 : rand() * 2 + 1,
    );
  }
  if (stone) {
    for (let y = 0; y < 512; y += 64) {
      ctx.fillStyle = "#685e52";
      ctx.fillRect(0, y, 512, 2);
      for (let x = y % 128 === 0 ? 0 : 87; x < 512; x += 170) {
        ctx.fillRect(x, y, 2, 64);
        ctx.fillStyle = "rgba(25,20,18," + rand() * 0.13 + ")";
        ctx.fillRect(x + 2, y + 2, 168, 62);
        ctx.fillStyle = "#685e52";
      }
    }
  }
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
export function createDoor(host: HTMLDivElement, onOpen: () => void) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) throw new Error("WebGL unavailable");
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.55));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.setClearColor(0, 0);
  host.appendChild(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(43, 1, 0.025, 45);
  const wood = surface(true),
    stone = surface(false, true),
    plaster = surface(false);
  stone.repeat.set(3, 2);
  plaster.repeat.set(4, 2);
  const mat = (color: string, map?: T.Texture) =>
    new T.MeshStandardMaterial({ color, map, roughness: 0.82 });
  const wall = mat("#b3a897", stone),
    cement = mat("#c8bda8", plaster),
    timber = mat("#ba8a60", wood),
    dark = mat("#3a3025"),
    brass = new T.MeshStandardMaterial({
      color: "#b99b70",
      roughness: 0.32,
      metalness: 0.55,
    });
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    m: T.Material,
    parent: T.Object3D = scene,
  ) {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  const pivot = new T.Group();
  pivot.position.set(-0.73, 0.01, 0);
  scene.add(pivot);
  box(0.73, 1.75, 0, 2.05, 3.5, 0.16, timber, pivot);
  for (let i = 0; i < 20; i++)
    box(-0.25 + i * 0.103, 1.75, 0.089, 0.094, 3.48, 0.029, timber, pivot);
  box(1.47, 1.65, 0.16, 0.033, 0.94, 0.048, brass, pivot);
  box(-6.02, 2, 0, 10, 5, 0.62, wall);
  box(6.02, 2, 0, 10, 5, 0.62, cement);
  box(0, 4.04, 0, 2.05, 1.08, 0.62, cement);
  box(0, 3.47, 0.16, 2.04, 0.07, 0.18, dark);
  for (const x of [-1, 1]) box(x, 1.75, 0.16, 0.055, 3.5, 0.18, dark);
  box(0, -0.12, 3, 24, 0.22, 12, cement);
  box(0, 3.83, 1.1, 16, 0.16, 2.1, cement);
  for (let i = 0; i < 8; i++)
    box(2.45 + i * 0.23, 2, 1.25, 0.09, 4, 0.26, timber);
  // Narrow recessed architectural luminaire and bronze surround.
  box(-1.63, 1.72, 0.37, 0.09, 0.82, 0.09, brass);
  box(
    -1.63,
    1.72,
    0.427,
    0.025,
    0.72,
    0.01,
    new T.MeshBasicMaterial({ color: "#ffe6b0" }),
  );
  // Curved leaves on individually branching stems frame the threshold.
  const leafShape = new T.Shape();
  leafShape.moveTo(0, 0);
  leafShape.bezierCurveTo(-0.18, 0.32, -0.19, 0.65, 0, 0.97);
  leafShape.bezierCurveTo(0.13, 0.57, 0.12, 0.2, 0, 0);
  const leafGeometry = new T.ShapeGeometry(leafShape, 8),
    points = leafGeometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const y = points.getY(i);
    points.setZ(i, Math.sin(y * 3) * 0.09 + y * y * 0.18);
  }
  leafGeometry.computeVertexNormals();
  const green = new T.MeshStandardMaterial({
    color: "#63704a",
    side: T.DoubleSide,
    roughness: 0.8,
  });
  for (let i = 0; i < 23; i++) {
    const angle = i * 2.4;
    const height = 0.8 + (i % 7) * 0.14;
    const base = new T.Vector3(2.12, 0, 0.95);
    const end = new T.Vector3(
      2.12 + Math.sin(angle) * 0.52,
      height,
      0.95 + Math.cos(angle) * 0.43,
    );
    const stem = new T.Mesh(
      new T.CylinderGeometry(0.009, 0.015, base.distanceTo(end), 5),
      green,
    );
    stem.position.copy(base).lerp(end, 0.5);
    stem.quaternion.setFromUnitVectors(
      new T.Vector3(0, 1, 0),
      end.clone().sub(base).normalize(),
    );
    scene.add(stem);
    const leaf = new T.Mesh(leafGeometry, green);
    leaf.position.copy(end);
    leaf.rotation.set(
      0.55 + Math.cos(angle) * 0.53,
      angle,
      Math.sin(angle) * 0.58,
    );
    leaf.scale.setScalar(0.83 + (i % 4) * 0.13);
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    scene.add(leaf);
  }
  const light = new T.DirectionalLight("#ffddb1", 3.3);
  light.position.set(3.8, 5.4, 5);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.bias = -0.001;
  scene.add(light, new T.HemisphereLight("#f8ead0", "#8f806e", 1.45));
  let start = 0,
    frame = 0;
  const ease = (x: number) => x * x * (3 - 2 * x);
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  function draw(now: number) {
    const t = start ? now - start : 0;
    const swing = ease(clamp((t - 150) / 1100)),
      forward = ease(clamp((t - 650) / 1400));
    pivot.rotation.y = swing * 1.46;
    const wide = host.clientWidth > 700;
    camera.position.set(
      (wide ? -2 : -0.18) * (1 - forward),
      1.54 + 0.04 * forward,
      5.8 - 6.21 * forward,
    );
    camera.lookAt((wide ? -1.1 : 0) * (1 - forward), 1.63, -0.6 - forward);
    light.intensity = 3.3 + 1.4 * swing;
    renderer.render(scene, camera);
    if (start && t < 2350) frame = requestAnimationFrame(draw);
  }
  function resize() {
    renderer.setSize(host.clientWidth, host.clientHeight);
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    draw(performance.now());
  }
  const obs = new ResizeObserver(resize);
  obs.observe(host);
  resize();
  const hit = (e: PointerEvent) => {
    const r = host.getBoundingClientRect(),
      ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        1 - ((e.clientY - r.top) / r.height) * 2,
      ),
      camera,
    );
    if (ray.intersectObject(pivot, true).length) onOpen();
  };
  host.addEventListener("pointerup", hit);
  return {
    open() {
      if (!start) {
        start = performance.now();
        draw(start);
      }
    },
    dispose() {
      cancelAnimationFrame(frame);
      obs.disconnect();
      host.removeEventListener("pointerup", hit);
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      wood.dispose();
      stone.dispose();
      plaster.dispose();
      light.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
