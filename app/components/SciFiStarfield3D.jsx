"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Generates a high-contrast, vivid planetary surface texture so 3D planets
 * stand out clearly against the dark outer space void.
 */
function createDeepSpacePlanetTexture(c1, c2, c3, bandColor) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, c1);
  grad.addColorStop(0.5, c2);
  grad.addColorStop(1, c3);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  for (let y = 0; y < 256; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? bandColor : "rgba(0,0,0,0.22)";
    ctx.fillRect(0, y, 512, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Full-Viewport Scroll-Reactive 3D WebGL Outer Space Universe.
 * Features vivid 3D planets with glowing atmospheric rims, a luminous 3D spiral galaxy,
 * orbiting moons, tumbling 3D asteroids, and shooting stars across a true dark (#020205) cosmos.
 */
export default function SciFiStarfield3D({
  enabled = true,
  warpActive = false,
}) {
  const mountRef = useRef(null);
  const warpRef = useRef(warpActive);

  useEffect(() => {
    warpRef.current = warpActive;
  }, [warpActive]);

  useEffect(() => {
    if (!enabled) return;
    const container = mountRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 220);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.4));
    container.appendChild(renderer.domElement);

    // =========================================================================
    // 1. VIVID ASTRONOMICAL LIGHTING
    // =========================================================================
    const ambientLight = new THREE.AmbientLight(0x27273a, 2.2);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 4.2);
    sunLight.position.set(12, 9, 11);
    scene.add(sunLight);

    const cosmicRimLight = new THREE.PointLight(0x818cf8, 6, 55);
    cosmicRimLight.position.set(-10, -5, 6);
    scene.add(cosmicRimLight);

    // =========================================================================
    // 2. 3D SPIRAL GALAXY & VOLUMETRIC STARFIELD (1,600 PARTICLES)
    // =========================================================================
    const starCount = 1600;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const palette = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#fef08a"),
      new THREE.Color("#a5b4fc"),
      new THREE.Color("#7dd3fc"),
      new THREE.Color("#f9a8d4"),
    ];

    for (let i = 0; i < starCount; i++) {
      // First 650 particles form a bright 3D Spiral Galaxy in deep space
      if (i < 650) {
        const arm = i % 3;
        const radius = Math.pow(Math.random(), 1.3) * 20 + 0.4;
        const spinAngle = radius * 0.55;
        const branchAngle = (arm / 3) * Math.PI * 2;
        const spread = (Math.random() - 0.5) * 1.8;

        starPositions[i * 3] =
          Math.cos(branchAngle + spinAngle) * radius + spread;
        starPositions[i * 3 + 1] =
          (Math.random() - 0.5) * 2.4 - 7;
        starPositions[i * 3 + 2] =
          Math.sin(branchAngle + spinAngle) * radius - 16 + spread;
      } else {
        starPositions[i * 3] = (Math.random() - 0.5) * 70;
        starPositions[i * 3 + 1] = (Math.random() - 0.5) * 85;
        starPositions[i * 3 + 2] = (Math.random() - 0.5) * 60 - 8;
      }

      const col = i < 120 ? new THREE.Color("#fef08a") : palette[i % palette.length];
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }

    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3)
    );
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    starPoints.rotation.x = 0.42;
    starPoints.rotation.z = -0.22;
    scene.add(starPoints);

    // =========================================================================
    // 3. VIVID 3D RINGED PLANET IN UPPER-LEFT SPACE
    // =========================================================================
    const texPlanet1 = createDeepSpacePlanetTexture(
      "#1e1b4b",
      "#4f46e5",
      "#0f172a",
      "rgba(224, 231, 255, 0.35)"
    );
    const planet1Group = new THREE.Group();
    planet1Group.position.set(-6.4, 2.4, -4.5);
    planet1Group.rotation.z = 0.3;
    planet1Group.rotation.x = 0.25;
    scene.add(planet1Group);

    const planet1Mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.75, 36, 28),
      new THREE.MeshStandardMaterial({
        map: texPlanet1,
        roughness: 0.48,
        metalness: 0.2,
        emissive: new THREE.Color(0x1e1b4b),
        emissiveIntensity: 0.35,
      })
    );
    planet1Group.add(planet1Mesh);

    // Atmospheric Rim Halo
    const p1Atmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.88, 28, 20),
      new THREE.MeshBasicMaterial({
        color: 0x818cf8,
        transparent: true,
        opacity: 0.16,
      })
    );
    planet1Group.add(p1Atmo);

    const p1RingInner = new THREE.Mesh(
      new THREE.RingGeometry(2.2, 2.95, 72).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xc7d2fe,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.42,
      })
    );
    planet1Group.add(p1RingInner);

    const p1RingOuter = new THREE.Mesh(
      new THREE.RingGeometry(3.1, 3.6, 72).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.25,
      })
    );
    planet1Group.add(p1RingOuter);

    const p1MoonPivot = new THREE.Group();
    planet1Group.add(p1MoonPivot);
    const p1Moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 20, 20),
      new THREE.MeshStandardMaterial({
        color: 0xfde68a,
        roughness: 0.4,
        emissive: 0x78350f,
        emissiveIntensity: 0.3,
      })
    );
    p1Moon.position.set(4.1, 0.25, 0);
    p1MoonPivot.add(p1Moon);

    // =========================================================================
    // 4. GOLDEN-AMBER GAS GIANT IN MID-RIGHT SPACE (EXPERIENCE / PROJECTS)
    // =========================================================================
    const texPlanet2 = createDeepSpacePlanetTexture(
      "#451a03",
      "#d97706",
      "#1c1917",
      "rgba(254, 240, 138, 0.35)"
    );
    const planet2Group = new THREE.Group();
    planet2Group.position.set(6.8, -8.5, -5.5);
    planet2Group.rotation.z = -0.26;
    planet2Group.rotation.x = 0.28;
    scene.add(planet2Group);

    const planet2Mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.95, 36, 28),
      new THREE.MeshStandardMaterial({
        map: texPlanet2,
        roughness: 0.45,
        metalness: 0.2,
        emissive: new THREE.Color(0x451a03),
        emissiveIntensity: 0.35,
      })
    );
    planet2Group.add(planet2Mesh);

    const p2Ring = new THREE.Mesh(
      new THREE.RingGeometry(2.45, 3.4, 72).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.38,
      })
    );
    planet2Group.add(p2Ring);

    // =========================================================================
    // 5. NEPTUNE ICE GIANT IN LOWER-LEFT SPACE (SKILLS / CONTACT)
    // =========================================================================
    const texPlanet3 = createDeepSpacePlanetTexture(
      "#0c4a6e",
      "#0ea5e9",
      "#082f49",
      "rgba(186, 230, 253, 0.38)"
    );
    const planet3Group = new THREE.Group();
    planet3Group.position.set(-6.2, -18.5, -5);
    planet3Group.rotation.z = 0.22;
    scene.add(planet3Group);

    const planet3Mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.65, 32, 24),
      new THREE.MeshStandardMaterial({
        map: texPlanet3,
        roughness: 0.42,
        metalness: 0.25,
        emissive: new THREE.Color(0x0c4a6e),
        emissiveIntensity: 0.35,
      })
    );
    planet3Group.add(planet3Mesh);

    const p3Ring = new THREE.Mesh(
      new THREE.RingGeometry(2.1, 2.7, 64).rotateX(Math.PI / 2.2),
      new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.32,
      })
    );
    planet3Group.add(p3Ring);

    // =========================================================================
    // 6. 3D TUMBLING ASTEROID FIELD FLOATING THROUGH THE VIEWPORT
    // =========================================================================
    const asteroidGroup = new THREE.Group();
    scene.add(asteroidGroup);

    const asteroidGeo = new THREE.DodecahedronGeometry(0.19, 0);
    const asteroidMat = new THREE.MeshStandardMaterial({
      color: 0xa1a1aa,
      roughness: 0.65,
      metalness: 0.35,
    });

    const asteroids = [];
    for (let i = 0; i < 40; i++) {
      const mesh = new THREE.Mesh(asteroidGeo, asteroidMat);
      mesh.position.set(
        (Math.random() - 0.5) * 24,
        (Math.random() - 0.5) * 34 - 7,
        (Math.random() - 0.5) * 12 - 1
      );
      const scale = 0.45 + Math.random() * 1.4;
      mesh.scale.set(scale, scale * 0.8, scale * 1.15);
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      asteroidGroup.add(mesh);
      asteroids.push({
        mesh,
        rx: (Math.random() - 0.5) * 0.014,
        ry: (Math.random() - 0.5) * 0.016,
        floatOffset: Math.random() * Math.PI * 2,
      });
    }

    // =========================================================================
    // 7. SCROLL & CURSOR 3D CAMERA TRACKING
    // =========================================================================
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / width - 0.5) * 2.8;
      targetMouseY = -(e.clientY / height - 0.5) * 1.9;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const elapsed = clock.getElapsedTime();
      const speedMult = warpRef.current ? 3.8 : 1.0;

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;
      currentScrollY += (targetScrollY - currentScrollY) * 0.06;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollRatio = currentScrollY / maxScroll;

      // 3D Camera flies smoothly through the planetary system as you scroll
      camera.position.x =
        currentMouseX + Math.sin(scrollRatio * Math.PI * 1.5) * 1.5;
      camera.position.y = -scrollRatio * 21 + currentMouseY;
      camera.position.z = 13.5 - Math.sin(scrollRatio * Math.PI) * 2.2;
      camera.lookAt(currentMouseX * 0.45, camera.position.y - 0.4, -5);

      // Rotate 3D Galaxy & Starfield
      starPoints.rotation.y = elapsed * 0.03 * speedMult;

      // Rotate 3D Planets & Moons
      planet1Mesh.rotation.y = elapsed * 0.22 * speedMult;
      p1MoonPivot.rotation.y = elapsed * 0.5 * speedMult;

      planet2Mesh.rotation.y = -elapsed * 0.2 * speedMult;
      p2Ring.rotation.z = elapsed * 0.09;

      planet3Mesh.rotation.y = elapsed * 0.25 * speedMult;

      // Tumble 3D Asteroids
      for (let i = 0; i < asteroids.length; i++) {
        const a = asteroids[i];
        a.mesh.rotation.x += a.rx * speedMult;
        a.mesh.rotation.y += a.ry * speedMult;
        a.mesh.position.y += Math.sin(elapsed * 0.9 + a.floatOffset) * 0.003;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      texPlanet1.dispose();
      texPlanet2.dispose();
      texPlanet3.dispose();
      starGeo.dispose();
      starMat.dispose();
      asteroidGeo.dispose();
      asteroidMat.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-black"
      aria-hidden="true"
    >
      {/* Animated Shooting Stars / Meteors on Pure Pitch-Black Sky */}
      <span className="absolute top-24 right-1/4 w-36 h-[1.5px] bg-gradient-to-r from-white via-zinc-300 to-transparent animate-shooting-star" />
      <span className="absolute top-1/2 right-16 w-28 h-[1.5px] bg-gradient-to-r from-amber-200 via-white to-transparent animate-shooting-star-delayed" />

      {/* Full-Screen Three.js 3D Universe Canvas */}
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
