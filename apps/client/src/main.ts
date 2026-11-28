import * as THREE from "three";
import { gameTimeAt } from "@zim-life/shared";
import { formatGameTime } from "./hud";

/**
 * Stage 0 placeholder (DECISIONS B2: low-poly 3D, isometric camera, Three.js).
 * Proves the engine boots in the phone browser, renders a tiny scene through an isometric orthographic camera and
 * follows the shared city clock. Nothing here is design: the look arrives as Claude Design handoffs (PLAN Stage 1).
 */

const container = document.getElementById("game");
if (!container) throw new Error("#game missing");

// Cheap phones: cap the pixel ratio and skip antialiasing; Stage 1's performance test tunes these.
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "low-power" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();

// Isometric view: an orthographic camera looking down at the classic 35.264° / 45° angle.
const VIEW_SIZE = 22;
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
camera.position.set(20, 20, 20);
camera.lookAt(0, 0, 0);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshLambertMaterial({ color: 0x8a6f4d }));
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// A few placeholder "buildings" so the angle reads as isometric.
const blockMaterial = new THREE.MeshLambertMaterial({ color: 0xd9d2c3 });
for (const [x, z, h] of [
  [-4, -3, 2],
  [3, -4, 4],
  [-2, 4, 1.5],
  [5, 3, 3],
] as const) {
  const block = new THREE.Mesh(new THREE.BoxGeometry(2.5, h, 2.5), blockMaterial);
  block.position.set(x, h / 2, z);
  scene.add(block);
}

const sun = new THREE.DirectionalLight(0xffffff, 1.6);
sun.position.set(10, 20, 5);
scene.add(sun);
const ambient = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambient);

const clockEl = document.createElement("div");
clockEl.style.cssText =
  "position:fixed;top:12px;left:0;right:0;text-align:center;font:600 16px sans-serif;color:#fff;text-shadow:0 1px 2px #000;pointer-events:none";
document.body.appendChild(clockEl);

function resize(): void {
  const w = container!.clientWidth;
  const h = container!.clientHeight;
  // Fit VIEW_SIZE world units across the narrower side, so a portrait phone shows the whole scene.
  const halfW = (w >= h ? (VIEW_SIZE * w) / h : VIEW_SIZE) / 2;
  const halfH = (w >= h ? VIEW_SIZE : (VIEW_SIZE * h) / w) / 2;
  camera.left = -halfW;
  camera.right = halfW;
  camera.top = halfH;
  camera.bottom = -halfH;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener("resize", resize);
resize();

const DAY_SKY = new THREE.Color(0x8ec5e8);
const NIGHT_SKY = new THREE.Color(0x0b1020);

renderer.setAnimationLoop(() => {
  const t = gameTimeAt(Date.now());
  clockEl.textContent = formatGameTime(t);
  scene.background = t.isNight ? NIGHT_SKY : DAY_SKY;
  sun.intensity = t.isNight ? 0.15 : 1.6;
  ambient.intensity = t.isNight ? 0.25 : 0.6;
  renderer.render(scene, camera);
});
