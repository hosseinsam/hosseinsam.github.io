const canvas = document.getElementById("hero-depth");
const desktopQuery = matchMedia("(min-width: 1024px)");
const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");

let frame = 0;
let running = false;
let starting = false;
let renderer;
let scene;
let camera;
let group;
let resizeObserver;

function allowed() {
  return desktopQuery.matches && !motionQuery.matches && !document.hidden && document.getElementById("home");
}

function place() {
  const home = document.getElementById("home");
  const heading = home?.querySelector("h1");
  if (!canvas || !home || !heading) return false;
  const rect = home.getBoundingClientRect();
  const headingTop = heading.getBoundingClientRect().top;
  const room = headingTop - rect.top - 20;
  if (room < 132) return false;
  const size = Math.round(Math.min(190, room - 16));
  canvas.style.width = size + "px";
  canvas.style.height = size + "px";
  canvas.style.top = Math.round(headingTop - size - 12) + "px";
  if (document.documentElement.dir === "rtl") {
    canvas.style.left = "auto";
    canvas.style.right = Math.round(Math.max(16, window.innerWidth - rect.right + 28)) + "px";
  } else {
    canvas.style.right = "auto";
    canvas.style.left = Math.round(rect.left + 28) + "px";
  }
  resize();
  return true;
}

function resize() {
  if (!renderer || !camera) return;
  const width = canvas.clientWidth || 200;
  const height = canvas.clientHeight || 200;
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(1, height);
  camera.updateProjectionMatrix();
}

function stopLoop() {
  running = false;
  cancelAnimationFrame(frame);
  frame = 0;
}

function draw() {
  if (!running || !renderer) return;
  group.rotation.y += 0.004;
  group.rotation.x += ( -0.35 - group.rotation.x) * 0.04;
  renderer.render(scene, camera);
  frame = requestAnimationFrame(draw);
}

function wake() {
  if (!renderer || running || !allowed()) return;
  running = true;
  frame = requestAnimationFrame(draw);
}

async function ensure() {
  if (!canvas || renderer || starting || canvas.dataset.failed === "1") return;
  starting = true;
  let THREE;
  try {
    THREE = await import("https://unpkg.com/three@0.170.0/build/three.module.js");
  } catch {
    canvas.dataset.failed = "1";
    document.body.dataset.depth = "off";
    starting = false;
    return;
  }
  if (!allowed()) {
    starting = false;
    return;
  }
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    canvas.dataset.failed = "1";
    document.body.dataset.depth = "off";
    renderer = null;
    starting = false;
    return;
  }
  renderer.setPixelRatio(Math.min(1.5, devicePixelRatio || 1));
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
  camera.position.set(0, 0.15, 5.2);
  group = new THREE.Group();
  scene.add(group);
  const colors = [0x308fd8, 0xfe9c15, 0x7c30d8];
  colors.forEach((color, index) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.28, 1.15),
      new THREE.MeshStandardMaterial({ color, roughness: 0.46, metalness: 0.08 })
    );
    mesh.position.y = 0.55 - index * 0.42;
    mesh.rotation.z = -0.35;
    group.add(mesh);
  });
  scene.add(new THREE.AmbientLight(0xffffff, 0.85));
  const key = new THREE.DirectionalLight(0xfff6ea, 1.7);
  key.position.set(2.4, 3.2, 3);
  scene.add(key);
  resize();
  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  starting = false;
  wake();
}

function teardown() {
  stopLoop();
  if (!renderer) return;
  resizeObserver?.disconnect();
  resizeObserver = null;
  group.traverse((node) => {
    node.geometry?.dispose();
    node.material?.dispose();
  });
  renderer.dispose();
  renderer = null;
  scene = null;
  camera = null;
  group = null;
}

function sync() {
  const on = !!allowed() && place();
  document.body.dataset.depth = on ? "on" : "off";
  if (on) {
    ensure();
    wake();
  } else {
    stopLoop();
  }
}

let queued = 0;
const observer = new MutationObserver(() => {
  cancelAnimationFrame(queued);
  queued = requestAnimationFrame(sync);
});
observer.observe(document.getElementById("root"), { childList: true, subtree: true });
window.addEventListener("scroll", () => {
  if (!allowed()) return;
  const on = place();
  document.body.dataset.depth = on ? "on" : "off";
  if (on) wake();
  else stopLoop();
}, { passive: true });
window.addEventListener("resize", sync);
document.addEventListener("visibilitychange", sync);
desktopQuery.addEventListener("change", sync);
motionQuery.addEventListener("change", () => {
  if (motionQuery.matches) teardown();
  sync();
});
sync();
