import * as THREE from "three";

const canvas = document.querySelector("#hero-canvas");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const smallScreen = window.matchMedia("(max-width: 760px)").matches;

if (canvas && !reduceMotion && !smallScreen) {
  try {
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7.7);

    const group = new THREE.Group();
    group.position.set(0.35, 0.05, 0);
    scene.add(group);

    const coreGeometry = new THREE.IcosahedronGeometry(1.2, 4);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x5d5c9d,
      metalness: 0.62,
      roughness: 0.23,
      transmission: 0.13,
      thickness: 1.1,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      emissive: 0x1d1b55,
      emissiveIntensity: 0.3,
      flatShading: true
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.24, 2),
      new THREE.MeshBasicMaterial({ color: 0x8c88ff, wireframe: true, transparent: true, opacity: 0.22 })
    );
    group.add(wire);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.76, 0.006, 4, 140),
      new THREE.MeshBasicMaterial({ color: 0x6fdfea, transparent: true, opacity: 0.42 })
    );
    halo.rotation.set(1.1, 0.25, -0.3);
    group.add(halo);
    const haloTwo = new THREE.Mesh(
      new THREE.TorusGeometry(2.06, 0.004, 4, 140),
      new THREE.MeshBasicMaterial({ color: 0x9672ff, transparent: true, opacity: 0.3 })
    );
    haloTwo.rotation.set(0.45, 1.05, 0.2);
    group.add(haloTwo);

    const pointLight = new THREE.PointLight(0x9b6cff, 24, 12);
    pointLight.position.set(-2.2, 2.3, 3);
    scene.add(pointLight);
    const cyanLight = new THREE.PointLight(0x54dced, 19, 10);
    cyanLight.position.set(2.3, -1.7, 2);
    scene.add(cyanLight);
    scene.add(new THREE.AmbientLight(0x9194bd, 1.4));

    const particleCount = 520;
    const particlePositions = new Float32Array(particleCount * 3);
    const random = function (min, max) { return min + Math.random() * (max - min); };
    for (let i = 0; i < particleCount; i += 1) {
      const radius = random(2.1, 5.2);
      const angle = random(0, Math.PI * 2);
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = random(-3.3, 3.3);
      particlePositions[i * 3 + 2] = random(-2.5, 2.5);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0x9c9dff, size: 0.018, transparent: true, opacity: 0.68, sizeAttenuation: true })
    );
    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let frameId = 0;
    const clock = new THREE.Clock();

    function resize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    }
    function onPointerMove(event) {
      targetX = (event.clientX / window.innerWidth - 0.5) * 0.35;
      targetY = (event.clientY / window.innerHeight - 0.5) * 0.28;
    }
    function animate() {
      frameId = window.requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      pointerX += (targetX - pointerX) * 0.025;
      pointerY += (targetY - pointerY) * 0.025;
      group.rotation.y = time * 0.1 + pointerX;
      group.rotation.x = Math.sin(time * 0.18) * 0.09 + pointerY;
      core.rotation.y = time * 0.08;
      wire.rotation.y = -time * 0.07;
      halo.rotation.z = time * 0.045;
      haloTwo.rotation.x = 0.45 + time * 0.035;
      particles.rotation.y = time * 0.012;
      renderer.render(scene, camera);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else if (!document.hidden && !frameId) {
        animate();
      }
    });
    window.addEventListener("pagehide", function () {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      scene.traverse(function (object) {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(function (material) { material.dispose(); });
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
    }, { once: true });
    resize();
    animate();
  } catch (error) {
    console.error("Unable to initialize the hero 3D scene.", error);
    canvas.setAttribute("aria-hidden", "true");
  }
}
