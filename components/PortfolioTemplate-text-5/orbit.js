import * as THREE from "three";

export function mountOrbit(canvas) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 4;
  const group = new THREE.Group();
  scene.add(group);
  const key = new THREE.DirectionalLight(0xffffff, 3);
  key.position.set(-2, 3, 4);
  scene.add(key, new THREE.HemisphereLight(0xbdefff, 0x3741ee, 2));

  // Sweep thin tilted tracks around the portrait, each with its own satellite.
  const tracks = [0x65faff, 0x828aff, 0xdefcff].map((color, i) => {
    const track = new THREE.Group();
    track.rotation.z = i * 1.05 + 0.35;
    const plane = new THREE.Group();
    plane.rotation.x = 0.84 + i * 0.09;
    const radius = 0.91 - i * 0.038;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.0025, 6, 192),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.65 })
    );
    const moon = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.047 - i * 0.008, 1),
      new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.28 })
    );
    moon.position.x = radius;
    plane.add(ring, moon);
    track.add(plane);
    group.add(track);
    return plane;
  });
  const dust = new THREE.BufferGeometry();
  const points = [];
  for (let i = 0; i < 550; i++) {
    const angle = i * 2.4;
    const r = 0.69 + 0.27 * Math.random();
    points.push(r * Math.cos(angle), r * Math.sin(angle), Math.random() * 0.36 - 0.18);
  }
  dust.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  group.add(new THREE.Points(dust, new THREE.PointsMaterial({
    color: 0x82eaff, size: 0.005, transparent: true, opacity: 0.7
  })));

  let x = 0, y = 0, frame = 0, previous = 0, time = 0;
  function move(event) {
    const rect = canvas.getBoundingClientRect();
    x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.6;
    y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.6;
  }
  function center() { x = y = 0; }
  function draw(now) {
    frame = requestAnimationFrame(draw);
    if (now - previous < 32) return;
    time += Math.min(now - previous, 50) / 1000;
    previous = now;
    group.rotation.x += (y - group.rotation.x) * 0.09;
    group.rotation.y += (x - group.rotation.y) * 0.09;
    group.rotation.z = time * 0.055;
    tracks.forEach((plane, i) => {
      plane.rotation.z = i * 3.05 + time * (0.29 + i * 0.08);
    });
    renderer.render(scene, camera);
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(900, Math.ceil(canvas.clientWidth * devicePixelRatio));
    renderer.setSize(size, size, false);
  });
  resize.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(draw);
  });
  visibility.observe(canvas);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", center);
  return () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    resize.disconnect();
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", center);
    scene.traverse(object => {
      object.geometry?.dispose();
      object.material?.dispose();
    });
    renderer.clear();
    renderer.dispose();
  };
}
