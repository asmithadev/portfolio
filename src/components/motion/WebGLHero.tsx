import { useEffect, useRef } from "react";

export function WebGLHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let raf = 0;
    let disposed = false;

    (async () => {
      const THREE = await import("three");
      if (disposed || !container) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 9);

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch (error) {
        // WebGL unavailable (old GPU, disabled hardware acceleration, some
        // privacy browsers). The hero still renders fine without the scene.
        console.warn("WebGLHero: WebGL unavailable, skipping 3D scene", error);
        return;
      }
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      // Burgundy/ivory palette
      const ivory = new THREE.Color("#ece3dc");
      const burgundy = new THREE.Color("#6b2230");

      // Core: layered wireframe icosahedron
      const coreGroup = new THREE.Group();
      const geoOuter = new THREE.IcosahedronGeometry(2.4, 1);
      const matOuter = new THREE.MeshBasicMaterial({
        color: ivory,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });
      const meshOuter = new THREE.Mesh(geoOuter, matOuter);
      coreGroup.add(meshOuter);

      const geoInner = new THREE.IcosahedronGeometry(1.55, 2);
      const matInner = new THREE.MeshBasicMaterial({
        color: burgundy,
        wireframe: true,
        transparent: true,
        opacity: 0.5,
      });
      const meshInner = new THREE.Mesh(geoInner, matInner);
      coreGroup.add(meshInner);

      scene.add(coreGroup);

      // Particle field
      const particleCount = 340;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const radius = 4.4 + Math.random() * 4.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: ivory,
        size: 0.028,
        transparent: true,
        opacity: 0.55,
        sizeAttenuation: true,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      let targetRotX = 0;
      let targetRotY = 0;
      let rotX = 0;
      let rotY = 0;

      const handlePointer = (event: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        targetRotY = nx * 0.9;
        targetRotX = ny * 0.6;
      };

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("pointermove", handlePointer, { passive: true });
      window.addEventListener("resize", handleResize);

      const clock = new THREE.Clock();

      const animate = () => {
        const t = clock.getElapsedTime();

        rotX += (targetRotX - rotX) * 0.045;
        rotY += (targetRotY - rotY) * 0.045;

        coreGroup.rotation.x = rotX + t * 0.06;
        coreGroup.rotation.y = rotY + t * 0.09;
        meshOuter.rotation.z = t * 0.03;
        meshInner.rotation.z = -t * 0.05;

        particles.rotation.y = t * 0.015 + rotY * 0.2;
        particles.rotation.x = rotX * 0.15;

        renderer.render(scene, camera);
        raf = requestAnimationFrame(animate);
      };
      animate();

      const cleanup = () => {
        disposed = true;
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", handlePointer);
        window.removeEventListener("resize", handleResize);
        geoOuter.dispose();
        matOuter.dispose();
        geoInner.dispose();
        matInner.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };

      (container as HTMLDivElement & { __cleanup?: () => void }).__cleanup = cleanup;
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      const c = container as (HTMLDivElement & { __cleanup?: () => void }) | null;
      c?.__cleanup?.();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] opacity-90 [mask-image:radial-gradient(ellipse_60%_60%_at_66%_38%,black,transparent_78%)]"
    />
  );
}
