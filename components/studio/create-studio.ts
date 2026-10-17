import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export interface StudioController {
  setNight: (night: boolean) => void;
  setPlaying: (playing: boolean) => void;
  select: (id: string) => void;
  reset: () => void;
  dispose: () => void;
}

interface StudioOptions {
  objectIds: string[];
  playing: boolean;
  onSelect: (id: string) => void;
  onContextLost: () => void;
}

// All geometry and textures are made locally. No model downloads or render loop
// are needed to read the portfolio; the room is a progressively loaded extra.
export function createStudio(
  host: HTMLDivElement,
  options: StudioOptions,
): StudioController {
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, host.clientWidth < 500 ? 1.25 : 1.75),
  );
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // The room's shadows are static. Recompute only when its lighting changes.
  renderer.shadowMap.autoUpdate = false;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const room = new THREE.Group();
  scene.add(room);
  const camera = new THREE.OrthographicCamera(-7, 7, 6, -6, 0.1, 100);
  camera.position.set(13, 13, 16);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 2.4, 0);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.enableDamping = false;
  controls.rotateSpeed = 0.5;
  controls.minAzimuthAngle = 0.1;
  controls.maxAzimuthAngle = 1.25;
  controls.minPolarAngle = 0.7;
  controls.maxPolarAngle = 1.12;
  controls.enabled = !window.matchMedia("(pointer: coarse)").matches;
  controls.update();
  controls.saveState();
  // On touch screens the page keeps its normal vertical scrolling behavior.
  renderer.domElement.style.touchAction = "pan-y";

  const geometries = new Map<string, THREE.BufferGeometry>();
  const materials = new Map<string, THREE.Material>();
  const textures = new Set<THREE.Texture>();
  const pickable: THREE.Object3D[] = [];
  const markers: {
    id: string;
    sprite: THREE.Sprite;
    normal: THREE.Texture;
    active: THREE.Texture;
  }[] = [];
  let disposed = false;
  let contextLost = false;
  let playing = options.playing;
  let inView = true;
  let frame = 0;
  let previousTime = 0;
  let elapsed = 0;

  function geometry(key: string, make: () => THREE.BufferGeometry) {
    let result = geometries.get(key);
    if (!result) {
      result = make();
      geometries.set(key, result);
    }
    return result;
  }

  function material(color: string) {
    const key = `solid-${color}`;
    let result = materials.get(key) as THREE.MeshStandardMaterial | undefined;
    if (!result) {
      result = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.86,
        metalness: 0,
      });
      materials.set(key, result);
    }
    return result;
  }

  function mesh(
    shape: THREE.BufferGeometry,
    surface: THREE.Material,
    parent: THREE.Object3D = room,
  ) {
    const object = new THREE.Mesh(shape, surface);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }

  function box(
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    color: string,
    parent: THREE.Object3D = room,
    radius = 0,
  ) {
    const key = `box-${w}-${h}-${d}-${radius}`;
    const object = mesh(
      geometry(key, () =>
        radius
          ? new RoundedBoxGeometry(w, h, d, 2, radius)
          : new THREE.BoxGeometry(w, h, d),
      ),
      material(color),
      parent,
    );
    object.position.set(x, y, z);
    return object;
  }

  function cylinder(
    top: number,
    bottom: number,
    height: number,
    x: number,
    y: number,
    z: number,
    color: string,
    parent: THREE.Object3D = room,
    segments = 12,
  ) {
    const object = mesh(
      geometry(
        `cyl-${top}-${bottom}-${height}-${segments}`,
        () => new THREE.CylinderGeometry(top, bottom, height, segments),
      ),
      material(color),
      parent,
    );
    object.position.set(x, y, z);
    return object;
  }

  function ball(
    r: number,
    x: number,
    y: number,
    z: number,
    color: string,
    parent: THREE.Object3D = room,
  ) {
    const object = mesh(
      geometry(`ball-${r}`, () => new THREE.IcosahedronGeometry(r, 1)),
      material(color),
      parent,
    );
    object.position.set(x, y, z);
    return object;
  }

  function line(
    points: THREE.Vector3[],
    color: string,
    parent: THREE.Object3D = room,
  ) {
    const shape = new THREE.BufferGeometry().setFromPoints(points);
    geometries.set(`line-${geometries.size}`, shape);
    const key = `line-${color}`;
    let surface = materials.get(key) as THREE.LineBasicMaterial | undefined;
    if (!surface) {
      surface = new THREE.LineBasicMaterial({ color });
      materials.set(key, surface);
    }
    const object = new THREE.Line(shape, surface);
    parent.add(object);
    return object;
  }

  function texture(
    width: number,
    height: number,
    draw: (ctx: CanvasRenderingContext2D) => void,
  ) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas textures are unavailable");
    draw(context);
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    result.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    textures.add(result);
    return result;
  }

  function screen(
    image: THREE.Texture,
    w: number,
    h: number,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = room,
  ) {
    const surface = new THREE.MeshBasicMaterial({ map: image });
    materials.set(`screen-${materials.size}`, surface);
    const object = mesh(
      geometry(`plane-${w}-${h}`, () => new THREE.PlaneGeometry(w, h)),
      surface,
      parent,
    );
    object.castShadow = false;
    object.position.set(x, y, z);
    return object;
  }

  function target(group: THREE.Object3D, id: string) {
    group.userData.objectId = id;
    pickable.push(group);
    return group;
  }

  const ambient = new THREE.HemisphereLight(0xfff9e9, 0x879476, 2.6);
  scene.add(ambient);
  const sunlight = new THREE.DirectionalLight(0xfff6de, 3.1);
  sunlight.position.set(2, 13, 7);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(1024, 1024);
  sunlight.shadow.camera.left = -9;
  sunlight.shadow.camera.right = 9;
  sunlight.shadow.camera.top = 10;
  sunlight.shadow.camera.bottom = -9;
  sunlight.shadow.normalBias = 0.035;
  sunlight.shadow.bias = -0.0002;
  sunlight.shadow.radius = 3;
  scene.add(sunlight);

  const shadowMaterial = new THREE.ShadowMaterial({ opacity: 0.11 });
  materials.set("ground-shadow", shadowMaterial);
  const shadow = mesh(
    geometry("shadow-plane", () => new THREE.PlaneGeometry(200, 200)),
    shadowMaterial,
    scene,
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.47;
  shadow.castShadow = false;

  // Oak floor and the two open walls of the cutaway room.
  box(10.2, 0.4, 8.2, 0, -0.24, 0, "#d2bd96", room, 0.12);
  const wood = ["#cdb58d", "#d5bd96", "#d2ba91", "#d8c29d", "#ceb68e"];
  for (let i = 0; i < 20; i++) {
    box(0.495, 0.045, 8, -4.75 + i * 0.5, -0.015, 0, wood[i % wood.length]);
  }
  const backWall = box(10.18, 5.3, 0.17, 0, 2.6, -4.04, "#b4c0a8");
  const leftWall = box(0.17, 5.3, 8.17, -5.04, 2.6, 0, "#e6e2d1");
  box(10.25, 0.08, 0.22, 0, 5.28, -4.04, "#d4d9c3");
  box(0.22, 0.08, 8.2, -5.04, 5.28, 0, "#ebe6d5");
  box(10, 0.15, 0.07, 0, 0.08, -3.91, "#e8e3cf");
  box(0.07, 0.15, 8, -4.91, 0.08, 0, "#e8e3cf");

  // A woven rug gives the desk its own little island.
  box(4.6, 0.025, 3.25, 0.15, 0.026, 0.95, "#d9dcc2", room, 0.22);
  [-1.34, -1.24, 1.24, 1.34].forEach((z) =>
    box(4.15, 0.006, 0.028, 0.15, 0.043, 0.95 + z, "#b6c09a"),
  );
  for (let i = 0; i < 18; i++)
    box(0.018, 0.008, 2.7, -1.8 + i * 0.23, 0.044, 0.95, "#d4d7bd");

  // A window, including a tiny skyline drawn as a texture rather than an asset.
  function windowTexture(night: boolean) {
    return texture(256, 384, (ctx) => {
      const sky = ctx.createLinearGradient(0, 0, 0, 384);
      sky.addColorStop(0, night ? "#203c4c" : "#c1d6cf");
      sky.addColorStop(1, night ? "#7b8c82" : "#e2e2bd");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 256, 384);
      ctx.fillStyle = night ? "#e5dcac" : "#f4ecd1";
      ctx.beginPath();
      ctx.arc(188, 71, night ? 18 : 28, 0, Math.PI * 2);
      ctx.fill();
      if (night) {
        ctx.fillStyle = "#d8dfce";
        [
          [28, 35],
          [71, 92],
          [127, 48],
          [212, 149],
          [47, 158],
          [109, 129],
        ].forEach(([x, y]) => ctx.fillRect(x, y, 2, 2));
      }
      ctx.fillStyle = night ? "#344f47" : "#a2b69a";
      for (let i = 0; i < 8; i++) {
        const h = 50 + ((i * 37) % 110);
        ctx.fillRect(i * 36 - 8, 320 - h, 29, h + 64);
        ctx.fillStyle = night ? "#cbb875" : "#b9c6a9";
        for (let j = 0; j < 3; j++)
          ctx.fillRect(i * 36 + 1, 335 - h + j * 18, 5, 7);
        ctx.fillStyle = night ? "#344f47" : "#a2b69a";
      }
      ctx.fillStyle = night ? "#425d44" : "#829c75";
      ctx.fillRect(0, 334, 256, 50);
    });
  }
  const dayWindow = windowTexture(false);
  const nightWindow = windowTexture(true);
  const windowPane = screen(dayWindow, 1.72, 2.14, -4.925, 3.26, -2.45);
  windowPane.rotation.y = Math.PI / 2;
  const windowFrame = "#f3edda";
  [-3.36, -1.54].forEach((z) =>
    box(0.12, 2.35, 0.09, -4.86, 3.26, z, windowFrame),
  );
  [2.1, 4.42].forEach((y) =>
    box(0.12, 0.1, 1.95, -4.86, y, -2.45, windowFrame),
  );
  box(0.14, 0.045, 1.83, -4.81, 3.25, -2.45, windowFrame);
  box(0.14, 2.24, 0.045, -4.81, 3.26, -2.45, windowFrame);
  box(0.4, 0.09, 2.05, -4.73, 2.08, -2.45, "#eee3c9");

  // Long workbench, drawers, keyboard, and monitor.
  box(6.7, 0.18, 1.8, 0.15, 1.88, -2.64, "#d5bb90", room, 0.06);
  box(6.55, 0.065, 1.7, 0.15, 1.78, -2.64, "#b89c72");
  [-2.82, 3.1].forEach((x) =>
    [-3.28, -2.02].forEach((z) => box(0.13, 1.77, 0.13, x, 0.9, z, "#3d5242")),
  );
  box(1.25, 1.68, 1.42, 2.6, 0.88, -2.64, "#dfd9c2", room, 0.045);
  [0.34, 0.86, 1.38].forEach((y) => {
    box(1.14, 0.47, 0.04, 2.6, y, -1.91, "#e8e1ca", room, 0.025);
    box(0.26, 0.035, 0.04, 2.6, y + 0.12, -1.877, "#8c9376");
  });

  const monitor = target(new THREE.Group(), "ragbox");
  room.add(monitor);
  box(2.15, 1.37, 0.12, -0.3, 2.91, -3.16, "#31483b", monitor, 0.055);
  const monitorImage = texture(640, 400, (ctx) => {
    ctx.fillStyle = "#172e29";
    ctx.fillRect(0, 0, 640, 400);
    ctx.fillStyle = "#d7dfb9";
    ctx.font = "bold 22px monospace";
    ctx.fillText("ragbox", 24, 34);
    ctx.fillStyle = "#a7bd94";
    ctx.font = "10px monospace";
    ctx.fillText("ON YOUR DEVICE", 493, 31);
    ctx.fillStyle = "#29463a";
    ctx.fillRect(24, 57, 592, 45);
    ctx.fillStyle = "#c5d1af";
    ctx.font = "14px sans-serif";
    ctx.fillText("Search documents. Ask questions.", 41, 85);
    [
      [24, "01 / RETRIEVE", "DuckDB-Wasm", "BM25 search · OPFS"],
      [346, "02 / GENERATE", "Local LLM", "WebGPU · cited answers"],
    ].forEach(([x, label, title, subtitle]) => {
      const left = Number(x);
      ctx.fillStyle = "#314f3e";
      ctx.fillRect(left, 129, 270, 99);
      ctx.fillStyle = "#aebf91";
      ctx.font = "10px monospace";
      ctx.fillText(String(label), left + 17, 151);
      ctx.fillStyle = "#e4e5c7";
      ctx.font = "21px sans-serif";
      ctx.fillText(String(title), left + 17, 182);
      ctx.fillStyle = "#b8c5a3";
      ctx.font = "11px sans-serif";
      ctx.fillText(String(subtitle), left + 17, 209);
    });
    ctx.strokeStyle = "#aebf91";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(307, 178);
    ctx.lineTo(333, 178);
    ctx.moveTo(326, 172);
    ctx.lineTo(333, 178);
    ctx.lineTo(326, 184);
    ctx.stroke();
    ctx.fillStyle = "#29463a";
    ctx.fillRect(24, 254, 592, 96);
    ctx.fillStyle = "#c8d3aa";
    ctx.font = "10px monospace";
    ctx.fillText("ANSWER / GROUNDED IN EVIDENCE", 41, 277);
    ctx.fillStyle = "#809875";
    [
      [41, 296, 498, 5],
      [41, 311, 443, 5],
      [41, 326, 362, 5],
    ].forEach(([x, y, w, h]) => ctx.fillRect(x, y, w, h));
    ctx.fillStyle = "#a3b58d";
    ctx.font = "10px monospace";
    ctx.fillText("RETRIEVE → GENERATE → CITE", 24, 382);
  });
  screen(monitorImage, 1.98, 1.2, -0.3, 2.93, -3.092, monitor);
  cylinder(0.07, 0.09, 0.3, -0.3, 2.12, -3.16, "#425947", monitor);
  box(0.7, 0.045, 0.4, -0.3, 1.99, -3.12, "#4b604c", monitor, 0.04);
  box(1.65, 0.055, 0.48, -0.35, 2.005, -2.12, "#e9e5d3", room, 0.03);
  const keyShape = geometry(
    "keyboard-key",
    () => new THREE.BoxGeometry(0.105, 0.023, 0.08),
  );
  const keys = new THREE.InstancedMesh(keyShape, material("#b6bea5"), 48);
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < 48; i++) {
    matrix.makeTranslation(
      -1.07 + (i % 12) * 0.13,
      2.044,
      -2.265 + Math.floor(i / 12) * 0.1,
    );
    keys.setMatrixAt(i, matrix);
  }
  room.add(keys);
  box(0.38, 0.012, 0.48, 0.95, 1.985, -2.12, "#9eae92", room, 0.035);
  const mouse = ball(0.13, 0.95, 2.04, -2.15, "#e7e3cd");
  mouse.scale.set(0.65, 0.4, 1);

  // An open notebook/laptop representing PersonalNotes.
  const notebook = target(new THREE.Group(), "personal-notes");
  room.add(notebook);
  notebook.position.set(1.5, 1.99, -2.48);
  notebook.rotation.y = -0.18;
  box(1.19, 0.045, 0.8, 0, 0, 0, "#c8cdbb", notebook, 0.035);
  const lid = new THREE.Group();
  lid.position.set(0, 0.39, -0.36);
  lid.rotation.x = -0.16;
  notebook.add(lid);
  box(1.19, 0.78, 0.055, 0, 0, 0, "#7f8f78", lid, 0.035);
  const notebookImage = texture(512, 320, (ctx) => {
    ctx.fillStyle = "#eff0e1";
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = "#e2e6d4";
    ctx.fillRect(0, 0, 115, 320);
    ctx.fillStyle = "#5d7553";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("personalnotes", 135, 32);
    ctx.font = "10px monospace";
    ctx.fillText("YOUR NOTES", 16, 32);
    ctx.fillStyle = "#8b9b77";
    [70, 97, 124, 151].forEach((y, i) => ctx.fillRect(16, y, 65 - i * 7, 5));
    ctx.fillStyle = "#465f3e";
    ctx.font = "27px Georgia";
    ctx.fillText("Connect the dots.", 135, 96);
    [129, 149, 169].forEach((y, i) => {
      ctx.fillStyle = "#c5ceb6";
      ctx.fillRect(137, y, 312 - i * 32, 5);
    });
    ctx.fillStyle = "#dce3ce";
    ctx.fillRect(136, 201, 102, 71);
    ctx.fillStyle = "#e9e0c5";
    ctx.fillRect(250, 201, 103, 71);
    ctx.fillStyle = "#d3dfcd";
    ctx.fillRect(365, 201, 103, 71);
    ctx.fillStyle = "#70845b";
    ctx.font = "11px sans-serif";
    ctx.fillText("Summaries", 146, 227);
    ctx.fillText("Flashcards", 260, 227);
    ctx.fillText("Questions", 375, 227);
  });
  screen(notebookImage, 1.08, 0.67, 0, 0.005, 0.031, lid);
  box(0.8, 0.008, 0.29, 0, 0.026, -0.1, "#9eac91", notebook);
  box(0.32, 0.008, 0.15, 0, 0.027, 0.23, "#b5bea8", notebook);

  // Raspberry Pi and camera: a small physical link to NaviGoose.
  const cameraProject = target(new THREE.Group(), "navigoose");
  cameraProject.position.set(-2.1, 2.0, -2.54);
  cameraProject.rotation.y = 0.25;
  room.add(cameraProject);
  box(0.71, 0.06, 0.85, 0, 0, 0, "#517e58", cameraProject);
  box(0.2, 0.05, 0.2, 0.1, 0.055, 0.16, "#353e35", cameraProject);
  box(0.19, 0.12, 0.2, -0.2, 0.08, 0.3, "#bec3af", cameraProject);
  box(0.48, 0.48, 0.065, 0, 0.32, -0.05, "#d4ba8b", cameraProject, 0.03);
  box(0.25, 0.25, 0.075, 0, 0.32, -0.005, "#637c51", cameraProject);
  const lens = cylinder(
    0.105,
    0.105,
    0.12,
    0,
    0.32,
    0.06,
    "#263b32",
    cameraProject,
  );
  lens.rotation.x = Math.PI / 2;
  const glass = cylinder(
    0.07,
    0.07,
    0.015,
    0,
    0.32,
    0.13,
    "#52796c",
    cameraProject,
  );
  glass.rotation.x = Math.PI / 2;
  [-0.18, 0.18].forEach((x) =>
    [0.14, 0.5].forEach((y) =>
      ball(0.025, x, y, -0.005, "#f0e7cc", cameraProject),
    ),
  );
  line(
    [
      new THREE.Vector3(0.13, 0.07, -0.25),
      new THREE.Vector3(0.22, 0.25, -0.36),
      new THREE.Vector3(0.13, 0.6, -0.2),
      new THREE.Vector3(0, 0.58, -0.08),
    ],
    "#c48a55",
    cameraProject,
  );

  // Green task chair, with five small casters.
  const chair = new THREE.Group();
  room.add(chair);
  chair.position.set(0.1, 0, -0.38);
  chair.rotation.y = -0.18;
  cylinder(0.065, 0.08, 0.78, 0, 0.48, 0, "#68765e", chair);
  box(1.2, 0.22, 1.05, 0, 0.99, 0, "#71875c", chair, 0.12);
  box(1.14, 1.12, 0.2, 0, 1.53, 0.48, "#6f855a", chair, 0.12);
  [-0.57, 0.57].forEach((x) => {
    box(0.075, 0.5, 0.07, x, 1.13, 0.15, "#506746", chair);
    box(0.13, 0.08, 0.63, x, 1.37, 0.03, "#6a7e55", chair, 0.035);
  });
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    const leg = box(
      0.065,
      0.065,
      0.66,
      Math.sin(angle) * 0.29,
      0.15,
      Math.cos(angle) * 0.29,
      "#596b50",
      chair,
    );
    leg.rotation.y = angle;
    const wheel = ball(
      0.09,
      Math.sin(angle) * 0.59,
      0.1,
      Math.cos(angle) * 0.59,
      "#364c3c",
      chair,
    );
    wheel.scale.y = 0.8;
  }

  // A shelf of books and a miniature ION light-rail vehicle.
  box(5.65, 0.14, 0.7, 0.55, 4.3, -3.58, "#d4b78b", room, 0.025);
  [-1.7, 2.75].forEach((x) => {
    box(0.08, 0.4, 0.08, x, 4.08, -3.87, "#819071");
    box(0.08, 0.08, 0.48, x, 4.03, -3.67, "#819071");
  });
  [-3.65, -3.43].forEach((z) =>
    box(3.85, 0.025, 0.022, 0.9, 4.39, z, "#6f7c70"),
  );
  for (let i = 0; i < 25; i++)
    box(0.025, 0.018, 0.36, -0.95 + i * 0.15, 4.38, -3.54, "#a2967d");
  const train = target(new THREE.Group(), "waterloo");
  room.add(train);
  train.position.set(0.7, 4.43, -3.54);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.68;
    box(0.64, 0.32, 0.32, x, 0.18, 0, "#f1f1e5", train, 0.07);
    box(0.55, 0.055, 0.33, x, 0.075, 0, "#6994a0", train, 0.015);
    box(0.49, 0.115, 0.012, x, 0.23, 0.165, "#354e4c", train, 0.015);
    box(0.49, 0.115, 0.012, x, 0.23, -0.165, "#354e4c", train, 0.015);
    box(0.055, 0.27, 0.012, x + 0.17, 0.18, 0.173, "#e2e4d5", train);
    box(0.27, 0.055, 0.21, x, 0.37, 0, "#bdc7bb", train, 0.015);
    [-0.2, 0.2].forEach((offset) => {
      const wheel = cylinder(
        0.045,
        0.045,
        0.34,
        x + offset,
        0.03,
        0,
        "#465950",
        train,
        8,
      );
      wheel.rotation.x = Math.PI / 2;
    });
  }
  box(0.025, 0.14, 0.23, 1.005, 0.22, 0, "#3e5652", train, 0.01);
  box(0.025, 0.14, 0.23, -1.005, 0.22, 0, "#3e5652", train, 0.01);
  line(
    [
      new THREE.Vector3(-0.15, 0.4, 0),
      new THREE.Vector3(0, 0.58, 0),
      new THREE.Vector3(0.15, 0.4, 0),
    ],
    "#667467",
    train,
  );
  const ionSign = texture(384, 96, (ctx) => {
    ctx.fillStyle = "#e7e9d6";
    ctx.fillRect(0, 0, 384, 96);
    ctx.fillStyle = "#46624d";
    ctx.font = "bold 43px sans-serif";
    ctx.fillText("ION", 24, 61);
    ctx.font = "15px monospace";
    ctx.fillText("WATERLOO", 147, 55);
  });
  screen(ionSign, 1.4, 0.35, 1.14, 3.94, -3.94);
  const bookColors = [
    "#879671",
    "#c8a36e",
    "#dfd4b0",
    "#5e7966",
    "#ae7654",
    "#aeb496",
  ];
  for (let i = 0; i < 5; i++) {
    const book = box(
      0.13,
      0.48 + (i % 2) * 0.07,
      0.4,
      -1.8 + i * 0.15,
      4.62,
      -3.57,
      bookColors[i],
    );
    book.rotation.z = i === 4 ? -0.13 : 0;
  }

  // Open bookcase along the left wall.
  box(0.08, 1.8, 2.65, -4.84, 0.94, 0.6, "#b6a17b");
  [0.1, 0.95, 1.82].forEach((y) =>
    box(1.08, 0.09, 2.7, -4.32, y, 0.6, "#d1b78c"),
  );
  [-0.71, 1.91].forEach((z) => box(1.08, 1.8, 0.08, -4.32, 0.94, z, "#d1b78c"));
  for (let i = 0; i < 12; i++) {
    const z = -0.53 + i * 0.185;
    const height = 0.5 + (i % 3) * 0.085;
    box(0.7, height, 0.135, -4.22, 0.18 + height / 2, z, bookColors[i % 6]);
    box(0.012, 0.022, 0.09, -3.861, height * 0.75, z, "#e9e0c1");
  }
  for (let i = 0; i < 8; i++) {
    const z = -0.51 + i * 0.18;
    const height = 0.54 + (i % 2) * 0.07;
    box(
      0.68,
      height,
      0.13,
      -4.23,
      1.02 + height / 2,
      z,
      bookColors[(i + 2) % 6],
    );
    box(0.012, 0.018, 0.08, -3.88, 1.18 + height / 2, z, "#e9e0c1");
  }
  box(0.72, 0.11, 0.47, -4.21, 1.1, 1.43, "#d6c7a4");
  box(0.68, 0.09, 0.43, -4.22, 1.2, 1.43, "#8b9d78");

  // Chessboard: instanced squares and pieces keep its draw calls small.
  const chess = target(new THREE.Group(), "cli-chess");
  room.add(chess);
  chess.position.set(-2.66, 0, 2.34);
  chess.rotation.y = -0.13;
  box(1.7, 0.12, 1.7, 0, 0.97, 0, "#c5a880", chess, 0.06);
  [-0.65, 0.65].forEach((x) =>
    [-0.65, 0.65].forEach((z) =>
      box(0.09, 0.91, 0.09, x, 0.49, z, "#a38c66", chess),
    ),
  );
  box(1.33, 0.045, 1.33, 0, 1.055, 0, "#bbaa7e", chess);
  const squareShape = geometry(
    "chess-square",
    () => new THREE.BoxGeometry(0.15, 0.012, 0.15),
  );
  ["#ece5c8", "#6a815b"].forEach((color, parity) => {
    const squares = new THREE.InstancedMesh(squareShape, material(color), 32);
    let index = 0;
    for (let x = 0; x < 8; x++)
      for (let z = 0; z < 8; z++)
        if ((x + z) % 2 === parity) {
          matrix.makeTranslation((x - 3.5) * 0.15, 1.085, (z - 3.5) * 0.15);
          squares.setMatrixAt(index++, matrix);
        }
    squares.receiveShadow = true;
    chess.add(squares);
  });
  const pawnShape = geometry(
    "chess-piece",
    () =>
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.052, 0),
          new THREE.Vector2(0.052, 0.025),
          new THREE.Vector2(0.035, 0.045),
          new THREE.Vector2(0.025, 0.09),
          new THREE.Vector2(0.04, 0.118),
          new THREE.Vector2(0.035, 0.15),
          new THREE.Vector2(0, 0.165),
        ],
        8,
      ),
  );
  ["#eee7cb", "#344c3c"].forEach((color, side) => {
    const pieces = new THREE.InstancedMesh(pawnShape, material(color), 16);
    for (let i = 0; i < 16; i++) {
      const row = side ? (i < 8 ? 0 : 1) : i < 8 ? 7 : 6;
      const pos = new THREE.Vector3(
        ((i % 8) - 3.5) * 0.15,
        1.095,
        (row - 3.5) * 0.15,
      );
      const scale = new THREE.Vector3(1, i % 8 === 4 && i < 8 ? 1.5 : 1, 1);
      matrix.compose(pos, new THREE.Quaternion(), scale);
      pieces.setMatrixAt(i, matrix);
    }
    pieces.castShadow = true;
    chess.add(pieces);
  });

  // A little differential-drive rover sits on the floor.
  const rover = target(new THREE.Group(), "path-robot");
  room.add(rover);
  rover.position.set(1.9, 0.13, 2.3);
  rover.rotation.y = -0.4;
  box(0.8, 0.26, 1.0, 0, 0.28, 0, "#e5e4d3", rover, 0.07);
  box(0.68, 0.1, 0.82, 0, 0.45, -0.03, "#a0ad90", rover, 0.035);
  [-0.46, 0.46].forEach((x) =>
    [-0.3, 0.3].forEach((z) => {
      const wheel = cylinder(0.19, 0.19, 0.13, x, 0.2, z, "#354d3d", rover);
      wheel.rotation.z = Math.PI / 2;
    }),
  );
  cylinder(0.17, 0.17, 0.12, 0, 0.58, -0.04, "#b77348", rover);
  cylinder(0.11, 0.11, 0.045, 0, 0.66, -0.04, "#3e5748", rover);
  box(0.46, 0.1, 0.045, 0, 0.34, 0.515, "#3b5144", rover, 0.02);
  [-0.14, 0.14].forEach((x) => {
    const eye = ball(0.032, x, 0.34, 0.545, "#a8bd91", rover);
    eye.scale.z = 0.3;
  });
  const scanSurface = new THREE.MeshBasicMaterial({
    color: "#93aa6b",
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
  });
  materials.set("scan-ring", scanSurface);
  const scan = mesh(
    geometry("scan-ring", () => new THREE.RingGeometry(0.72, 0.735, 48)),
    scanSurface,
  );
  scan.rotation.x = -Math.PI / 2;
  scan.position.set(1.9, 0.055, 2.3);
  scan.castShadow = false;

  // Plants and small everyday desk objects soften the room.
  function plant(
    x: number,
    y: number,
    z: number,
    scale: number,
    potColor: string,
  ) {
    const group = new THREE.Group();
    room.add(group);
    group.position.set(x, y, z);
    group.scale.setScalar(scale);
    cylinder(0.33, 0.23, 0.55, 0, 0.29, 0, potColor, group);
    cylinder(0.29, 0.29, 0.025, 0, 0.57, 0, "#665f42", group);
    for (let i = 0; i < 7; i++) {
      const angle = i * 2.4;
      const height = 0.8 + (i % 3) * 0.23;
      const spread = 0.25 + (i % 2) * 0.15;
      const x = Math.sin(angle) * spread;
      const z = Math.cos(angle) * spread;
      line(
        [new THREE.Vector3(0, 0.5, 0), new THREE.Vector3(x, height, z)],
        "#6c8050",
        group,
      );
      const leaf = ball(
        0.33,
        x,
        height,
        z,
        i % 2 ? "#6e8855" : "#80965f",
        group,
      );
      leaf.scale.set(0.58, 1.35, 0.22);
      leaf.rotation.set(0.3 * Math.cos(angle), angle, -0.45 * Math.sin(angle));
    }
    return group;
  }
  plant(3.78, 0, 2.65, 1.35, "#b77d56");
  plant(-2.8, 1.99, -3.03, 0.48, "#b77851");
  plant(-4.22, 1.9, 1.28, 0.52, "#e6dec2");
  cylinder(0.13, 0.11, 0.27, 0.8, 2.12, -2.78, "#f0e6cd");
  cylinder(0.105, 0.105, 0.01, 0.8, 2.262, -2.78, "#766b50");
  const mugHandle = mesh(
    geometry("mug-handle", () => new THREE.TorusGeometry(0.085, 0.025, 6, 12)),
    material("#f0e6cd"),
  );
  mugHandle.position.set(0.945, 2.14, -2.78);
  box(
    0.48,
    0.045,
    0.68,
    -1.56,
    1.998,
    -2.03,
    "#d9d9ba",
    room,
    0.012,
  ).rotation.y = -0.22;
  box(0.04, 0.025, 0.48, -1.48, 2.04, -1.98, "#b27b46").rotation.y = -0.3;

  // An adjustable task lamp, with a warm light for the night setting.
  cylinder(0.22, 0.25, 0.055, -1.57, 2.0, -3.22, "#657a53");
  cylinder(0.028, 0.028, 0.82, -1.57, 2.43, -3.22, "#6e815c");
  line(
    [
      new THREE.Vector3(-1.57, 2.82, -3.22),
      new THREE.Vector3(-1.27, 3.15, -3.05),
      new THREE.Vector3(-1.02, 3.15, -2.83),
    ],
    "#687e55",
  );
  cylinder(0.09, 0.26, 0.25, -1.02, 3.02, -2.83, "#6a8057");
  const glowMaterial = new THREE.MeshBasicMaterial({ color: "#f1dfb0" });
  materials.set("lamp-glow", glowMaterial);
  const bulb = mesh(
    geometry("bulb", () => new THREE.CircleGeometry(0.2, 16)),
    glowMaterial,
  );
  bulb.rotation.x = Math.PI / 2;
  bulb.position.set(-1.02, 2.887, -2.83);
  bulb.castShadow = false;
  const lamplight = new THREE.PointLight(0xffcf80, 0.35, 6, 2);
  lamplight.position.set(-1.02, 2.84, -2.83);
  scene.add(lamplight);

  // A print and a few pinned sketches keep the walls personal to the work.
  const posterTexture = texture(256, 352, (ctx) => {
    ctx.fillStyle = "#ede7d2";
    ctx.fillRect(0, 0, 256, 352);
    ctx.fillStyle = "#b98353";
    ctx.beginPath();
    ctx.arc(173, 87, 43, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#6c8155";
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 130, 97, 90);
    ctx.strokeRect(59, 104, 62, 27);
    [52, 120].forEach((x) => {
      ctx.beginPath();
      ctx.arc(x, 231, 16, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(137, 174);
    ctx.lineTo(180, 143);
    ctx.lineTo(198, 172);
    ctx.stroke();
    ctx.fillStyle = "#62734f";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("STAY CURIOUS.", 37, 291);
    ctx.font = "9px monospace";
    ctx.fillText("MAKE SOMETHING. LEARN SOMETHING.", 28, 318);
  });
  box(1.55, 2.03, 0.07, -3.25, 3.43, -3.9, "#9c865f");
  screen(posterTexture, 1.41, 1.9, -3.25, 3.43, -3.86);
  box(0.08, 1.55, 2.15, -4.91, 3.36, 0.78, "#c1ab82");
  const sketchTexture = texture(256, 320, (ctx) => {
    ctx.fillStyle = "#efead5";
    ctx.fillRect(0, 0, 256, 320);
    ctx.strokeStyle = "#adb99b";
    ctx.lineWidth = 1;
    for (let i = 0; i < 15; i++) {
      ctx.beginPath();
      ctx.moveTo(18, 20 + i * 20);
      ctx.lineTo(238, 20 + i * 20);
      ctx.stroke();
    }
    ctx.strokeStyle = "#78896a";
    ctx.lineWidth = 3;
    ctx.strokeRect(44, 75, 55, 40);
    ctx.strokeRect(141, 154, 66, 39);
    ctx.beginPath();
    ctx.moveTo(74, 115);
    ctx.lineTo(74, 174);
    ctx.lineTo(141, 174);
    ctx.stroke();
    ctx.fillStyle = "#728260";
    ctx.font = "italic 18px Georgia";
    ctx.fillText("what if…", 47, 257);
  });
  const sketch = screen(sketchTexture, 0.84, 1.05, -4.856, 3.36, 0.52);
  sketch.rotation.y = Math.PI / 2;
  sketch.rotation.z = -0.07;
  const pinnedNote = box(0.015, 0.5, 0.52, -4.85, 3.51, 1.4, "#e0d39e");
  pinnedNote.rotation.x = 0.08;
  ball(0.03, -4.82, 3.75, 1.4, "#a86d43");

  // Billboard numbers correspond to the keyboard-accessible object buttons.
  function marker(id: string, number: string, position: THREE.Vector3) {
    if (!options.objectIds.includes(id)) return;
    const drawPin = (active: boolean) =>
      texture(96, 96, (ctx) => {
        ctx.fillStyle = active ? "#b9653d" : "#3a563e";
        ctx.beginPath();
        ctx.arc(48, 48, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#f1efd8";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#f3efdb";
        ctx.font = "28px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(number, 48, 49);
      });
    const normal = drawPin(false);
    const active = drawPin(true);
    const surface = new THREE.SpriteMaterial({
      map: normal,
      depthTest: false,
      depthWrite: false,
    });
    materials.set(`marker-${id}`, surface);
    const sprite = new THREE.Sprite(surface);
    sprite.position.copy(position);
    sprite.scale.set(0.45, 0.45, 1);
    sprite.renderOrder = 10;
    room.add(sprite);
    target(sprite, id);
    markers.push({ id, sprite, normal, active });
  }
  marker("ragbox", "01", new THREE.Vector3(-0.3, 3.91, -3.03));
  marker("path-robot", "02", new THREE.Vector3(1.9, 1.37, 2.3));
  marker("navigoose", "03", new THREE.Vector3(-2.1, 2.95, -2.5));
  marker("personal-notes", "04", new THREE.Vector3(1.55, 3.08, -2.48));
  marker("cli-chess", "05", new THREE.Vector3(-2.65, 1.8, 2.34));
  marker("waterloo", "06", new THREE.Vector3(0.6, 5.08, -3.54));

  function render() {
    if (!disposed && !contextLost) renderer.render(scene, camera);
  }

  function resize() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    const viewHeight = Math.max(11.9, 14.3 / aspect);
    camera.left = (-viewHeight * aspect) / 2;
    camera.right = (viewHeight * aspect) / 2;
    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    render();
  }

  // Cap the animation at 30 fps and stop it altogether offscreen or in a hidden tab.
  function animate(time: number) {
    frame = 0;
    if (disposed || contextLost || !playing || !inView || document.hidden)
      return;
    if (time - previousTime >= 1000 / 30) {
      const delta = previousTime
        ? Math.min((time - previousTime) / 1000, 0.08)
        : 0;
      previousTime = time;
      elapsed += delta;
      train.position.x = 0.6 + Math.sin(elapsed * 0.24) * 0.78;
      scan.scale.setScalar(0.94 + Math.sin(elapsed * 1.8) * 0.14);
      scanSurface.opacity = 0.16 + Math.sin(elapsed * 1.8) * 0.05;
      render();
    }
    frame = requestAnimationFrame(animate);
  }

  function syncAnimation() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    if (!disposed && !contextLost && playing && inView && !document.hidden)
      frame = requestAnimationFrame(animate);
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const startPoint = new THREE.Vector2();
  function hit(event: PointerEvent) {
    const bounds = renderer.domElement.getBoundingClientRect();
    pointer.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      (-(event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    const intersections = raycaster.intersectObjects(pickable, true);
    // Billboards should take precedence over the object behind them.
    const intersection =
      intersections.find((item) => item.object instanceof THREE.Sprite) ??
      intersections[0];
    let object: THREE.Object3D | null = intersection?.object ?? null;
    while (object && !object.userData.objectId) object = object.parent;
    const id = object?.userData.objectId as string | undefined;
    return id && options.objectIds.includes(id) ? id : undefined;
  }
  function pointerDown(event: PointerEvent) {
    startPoint.set(event.clientX, event.clientY);
  }
  function pointerUp(event: PointerEvent) {
    if (
      startPoint.distanceTo(new THREE.Vector2(event.clientX, event.clientY)) > 7
    )
      return;
    const id = hit(event);
    if (id) options.onSelect(id);
  }
  function pointerMove(event: PointerEvent) {
    renderer.domElement.style.cursor = hit(event)
      ? "pointer"
      : controls.enabled
        ? "grab"
        : "auto";
  }
  function lost(event: Event) {
    event.preventDefault();
    contextLost = true;
    syncAnimation();
    options.onContextLost();
  }

  renderer.domElement.addEventListener("pointerdown", pointerDown);
  renderer.domElement.addEventListener("pointerup", pointerUp);
  renderer.domElement.addEventListener("pointermove", pointerMove);
  renderer.domElement.addEventListener("webglcontextlost", lost);
  controls.addEventListener("change", render);
  document.addEventListener("visibilitychange", syncAnimation);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const visibilityObserver = new IntersectionObserver((entries) => {
    inView = entries.some((entry) => entry.isIntersecting);
    syncAnimation();
  });
  visibilityObserver.observe(host);
  renderer.shadowMap.needsUpdate = true;
  resize();
  syncAnimation();

  return {
    setNight(night) {
      ambient.intensity = night ? 0.8 : 2.6;
      sunlight.intensity = night ? 0.65 : 3.1;
      lamplight.intensity = night ? 6 : 0.35;
      renderer.toneMappingExposure = night ? 1.2 : 1.25;
      (backWall.material as THREE.MeshStandardMaterial).color.set(
        night ? "#526b55" : "#b4c0a8",
      );
      (leftWall.material as THREE.MeshStandardMaterial).color.set(
        night ? "#7d846c" : "#e6e2d1",
      );
      (windowPane.material as THREE.MeshBasicMaterial).map = night
        ? nightWindow
        : dayWindow;
      renderer.shadowMap.needsUpdate = true;
      render();
    },
    setPlaying(next) {
      playing = next;
      syncAnimation();
      render();
    },
    select(id) {
      for (const marker of markers) {
        (marker.sprite.material as THREE.SpriteMaterial).map =
          marker.id === id ? marker.active : marker.normal;
        marker.sprite.scale.setScalar(marker.id === id ? 0.55 : 0.45);
      }
      render();
    },
    reset() {
      controls.reset();
      render();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", syncAnimation);
      renderer.domElement.removeEventListener("pointerdown", pointerDown);
      renderer.domElement.removeEventListener("pointerup", pointerUp);
      renderer.domElement.removeEventListener("pointermove", pointerMove);
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      controls.removeEventListener("change", render);
      controls.dispose();
      geometries.forEach((shape) => shape.dispose());
      materials.forEach((surface) => surface.dispose());
      textures.forEach((image) => image.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      scene.clear();
    },
  };
}
