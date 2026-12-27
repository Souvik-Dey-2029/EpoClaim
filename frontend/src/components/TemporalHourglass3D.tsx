import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * TemporalHourglass3D
 *
 * Clean, upright, symmetrical 3D hourglass:
 * - Smooth LatheGeometry upper & lower glass bulbs with narrow central neck
 * - Clear emerald-tinted glass (no opaque blue triangles)
 * - Dark polished metallic top/bottom caps + 2 symmetrical outer pillars
 * - Internal violet sand cones + falling particle stream contained inside the glass
 * - 2 centered 3D orbital rings (emerald & violet)
 * - Upright coordinate system with gentle idle float & slow Y-axis rotation
 */
export function TemporalHourglass3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasWebGLError, setHasWebGLError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth <= 768;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = mediaQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    // Scene & Camera
    const scene = new THREE.Scene();
    const initialW = container.clientWidth || 360;
    const initialH = container.clientHeight || 360;
    const camera = new THREE.PerspectiveCamera(32, initialW / initialH, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 8.8 : 8.2);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: isMobile ? "default" : "high-performance",
      });
      renderer.setPixelRatio(
        isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      );
      renderer.setSize(initialW, initialH, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
    } catch {
      queueMicrotask(() => setHasWebGLError(true));
      return;
    }

    const domElement = renderer.domElement;
    domElement.style.width = "100%";
    domElement.style.height = "100%";
    domElement.style.display = "block";
    container.appendChild(domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xd1fae5, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const emeraldRim = new THREE.DirectionalLight(0x34d399, 1.6);
    emeraldRim.position.set(-5, 2, -4);
    scene.add(emeraldRim);

    const violetCoreLight = new THREE.PointLight(0xa78bfa, 2.2, 6);
    violetCoreLight.position.set(0, 0, 0.5);
    scene.add(violetCoreLight);

    // Root Group (upright)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Symmetrical Glass Vessel
    const height = 3.1;
    const halfH = height * 0.5;
    const waistRadius = 0.13;
    const bellRadius = 0.96;
    const lathePoints: THREE.Vector2[] = [];
    const segments = isMobile ? 28 : 48;

    const getGlassRadiusAtY = (y: number) => {
      const t = Math.min(1, Math.abs(y) / halfH);
      return waistRadius + (bellRadius - waistRadius) * Math.pow(t, 1.55);
    };

    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * 2 - 1;
      const y = t * halfH;
      lathePoints.push(new THREE.Vector2(getGlassRadiusAtY(y), y));
    }

    const glassGeom = new THREE.LatheGeometry(
      lathePoints,
      isMobile ? 32 : 56
    );
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#34D399"),
      emissive: new THREE.Color("#064E3B"),
      emissiveIntensity: 0.28,
      roughness: 0.08,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      reflectivity: 0.95,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const glassMesh = new THREE.Mesh(glassGeom, glassMat);
    rootGroup.add(glassMesh);

    // 2. Dark Polished Metallic Frame (Caps, Bevels, 2 Symmetrical Outer Pillars)
    const frameMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#18201D"),
      metalness: 0.85,
      roughness: 0.26,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#34D399"),
      emissive: new THREE.Color("#10B981"),
      emissiveIntensity: 0.4,
      metalness: 0.7,
      roughness: 0.25,
    });

    const capGeom = new THREE.CylinderGeometry(1.12, 1.12, 0.14, 48);
    const topCap = new THREE.Mesh(capGeom, frameMat);
    topCap.position.y = halfH + 0.07;
    rootGroup.add(topCap);

    const bottomCap = new THREE.Mesh(capGeom, frameMat);
    bottomCap.position.y = -halfH - 0.07;
    rootGroup.add(bottomCap);

    const bevelGeom = new THREE.TorusGeometry(1.06, 0.028, 16, 48);
    const topBevel = new THREE.Mesh(bevelGeom, accentMat);
    topBevel.rotation.x = Math.PI / 2;
    topBevel.position.y = halfH;
    rootGroup.add(topBevel);

    const bottomBevel = new THREE.Mesh(bevelGeom, accentMat);
    bottomBevel.rotation.x = Math.PI / 2;
    bottomBevel.position.y = -halfH;
    rootGroup.add(bottomBevel);

    // 2 symmetrical outer pillars so no bars cross the glass interior
    const pillarGeom = new THREE.CylinderGeometry(0.032, 0.032, height + 0.14, 16);
    [-1.08, 1.08].forEach((xPos) => {
      const pillar = new THREE.Mesh(pillarGeom, frameMat);
      pillar.position.set(xPos, 0, 0);
      rootGroup.add(pillar);
    });

    // 3. Violet Sand Cones & Falling Particle Stream
    const sandMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#8B5CF6"),
      emissive: new THREE.Color("#6D28D9"),
      emissiveIntensity: 0.8,
      roughness: 0.55,
      metalness: 0.1,
    });

    const lowerSand = new THREE.Mesh(
      new THREE.ConeGeometry(0.68, 0.8, 32),
      sandMat
    );
    lowerSand.position.y = -halfH + 0.4;
    rootGroup.add(lowerSand);

    const upperSand = new THREE.Mesh(
      new THREE.ConeGeometry(0.54, 0.56, 32),
      sandMat
    );
    upperSand.rotation.x = Math.PI;
    upperSand.position.y = halfH - 0.52;
    rootGroup.add(upperSand);

    const particleCount = isMobile ? 100 : 200;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const y = (Math.random() * 2 - 1) * (halfH - 0.2);
      const maxR = Math.max(0.025, getGlassRadiusAtY(y) * 0.55);
      const r = Math.random() * maxR;
      const theta = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r;
      speeds[i] = 0.008 + Math.random() * 0.011;
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color("#C4B5FD"),
      size: isMobile ? 0.042 : 0.036,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    rootGroup.add(new THREE.Points(particleGeom, particleMat));

    // 4. Two Clean Centered 3D Orbital Rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.01, 12, 96),
      new THREE.MeshBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.5,
      })
    );
    ring1.rotation.set(Math.PI / 3, Math.PI / 8, 0);
    rootGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.74, 0.008, 12, 96),
      new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        transparent: true,
        opacity: 0.38,
      })
    );
    ring2.rotation.set(-Math.PI / 3.2, Math.PI / 5, 0);
    rootGroup.add(ring2);

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
        }
      }
    });
    resizeObserver.observe(container);

    // IntersectionObserver
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        rootGroup.rotation.y = t * 0.2;
        rootGroup.position.y = Math.sin(t * 0.8) * 0.05;

        ring1.rotation.z = t * 0.16;
        ring2.rotation.z = -t * 0.12;

        const posAttr = particleGeom.getAttribute(
          "position"
        ) as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let y = posAttr.getY(i) - speeds[i];
          if (y < -halfH + 0.22) {
            y = halfH - 0.28;
          }
          const maxR = Math.max(0.02, getGlassRadiusAtY(y) * 0.52);
          const x = posAttr.getX(i);
          const z = posAttr.getZ(i);
          const currentR = Math.hypot(x, z);
          if (currentR > maxR && currentR > 0.0001) {
            const scale = maxR / currentR;
            posAttr.setX(i, x * scale);
            posAttr.setZ(i, z * scale);
          }
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      mediaQuery.removeEventListener("change", handleMotionChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.dispose();
      if (domElement.parentNode === container) {
        container.removeChild(domElement);
      }
    };
  }, []);

  if (hasWebGLError) {
    return (
      <div className="cine-hourglass-fallback" aria-hidden="true">
        <img src="/epoclaim-symbol.png" alt="EpoClaim Temporal Hourglass" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%", position: "relative" }}
      aria-hidden="true"
    />
  );
}
