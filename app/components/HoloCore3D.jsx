"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Orbit, Sun, Disc, Globe2, Sparkles, Zap, Trophy, GraduationCap } from "lucide-react";

/**
 * Generates a natural banded gas-giant texture (Saturn/Jupiter style)
 */
function createGasGiantTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#1e1b4b");
  grad.addColorStop(0.2, "#312e81");
  grad.addColorStop(0.42, "#6366f1");
  grad.addColorStop(0.55, "#f59e0b");
  grad.addColorStop(0.75, "#4338ca");
  grad.addColorStop(1, "#0f172a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle =
      y % 8 === 0
        ? "rgba(253, 230, 138, 0.22)"
        : "rgba(9, 9, 11, 0.22)";
    ctx.fillRect(0, y, 512, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Generates a natural blue ocean & cloud exoplanet texture
 */
function createBlueWorldTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#e0f2fe");
  grad.addColorStop(0.15, "#0284c7");
  grad.addColorStop(0.5, "#0369a1");
  grad.addColorStop(0.85, "#1d4ed8");
  grad.addColorStop(1, "#e0f2fe");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = "rgba(16, 185, 129, 0.5)";
  const blobs = [
    [90, 80, 55, 32],
    [210, 110, 75, 40],
    [350, 95, 60, 35],
    [430, 150, 48, 28],
    [140, 165, 50, 25],
  ];
  blobs.forEach(([x, y, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0.3, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "rgba(255, 255, 255, 0.32)";
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.ellipse(
      (i * 67) % 512,
      30 + ((i * 43) % 196),
      42,
      8,
      0.15,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

const CAMERA_PRESETS = {
  saturn: new THREE.Vector3(0, 1.25, 7.1),
  earth: new THREE.Vector3(0.35, 0.85, 6.7),
  solar: new THREE.Vector3(0, 2.4, 7.9),
  blackhole: new THREE.Vector3(-0.25, 1.15, 6.9),
};

export default function HoloCore3D() {
  const mountRef = useRef(null);
  const [mode, setMode] = useState("saturn"); // "saturn" | "earth" | "solar" | "blackhole"
  const [hyperOrbit, setHyperOrbit] = useState(false);

  const modeRef = useRef(mode);
  const hyperRef = useRef(hyperOrbit);
  const scaleAnimRef = useRef(1);
  const targetCamPosRef = useRef(CAMERA_PRESETS.saturn.clone());

  const handleSelectMode = (nextMode) => {
    if (nextMode === modeRef.current) return;
    scaleAnimRef.current = 0.68; // dramatic 3D scale & camera sweep
    targetCamPosRef.current = (
      CAMERA_PRESETS[nextMode] || CAMERA_PRESETS.saturn
    ).clone();
    setMode(nextMode);
  };

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    hyperRef.current = hyperOrbit;
  }, [hyperOrbit]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.copy(CAMERA_PRESETS.saturn);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Vivid 3D Astronomical Lighting
    const ambientLight = new THREE.AmbientLight(0x3f3f5a, 2.6);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 4.2);
    sunLight.position.set(6, 4, 5);
    scene.add(sunLight);

    const rimLight = new THREE.PointLight(0x818cf8, 5, 20);
    rimLight.position.set(-5, -3, -2);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Local 3D Star Dust Halo Around the Planetarium
    const localStarCount = 280;
    const localStarGeo = new THREE.BufferGeometry();
    const localStarPos = new Float32Array(localStarCount * 3);
    for (let i = 0; i < localStarCount; i++) {
      const r = 3.2 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      localStarPos[i * 3] = r * Math.cos(phi) * Math.cos(theta);
      localStarPos[i * 3 + 1] = r * Math.sin(phi) * 0.65;
      localStarPos[i * 3 + 2] = r * Math.cos(phi) * Math.sin(theta);
    }
    localStarGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(localStarPos, 3)
    );
    const localStars = new THREE.Points(
      localStarGeo,
      new THREE.PointsMaterial({
        color: 0xfef08a,
        size: 0.048,
        transparent: true,
        opacity: 0.75,
      })
    );
    rootGroup.add(localStars);

    const gasTexture = createGasGiantTexture();
    const blueTexture = createBlueWorldTexture();

    // =========================================================================
    // 1. RINGED GAS GIANT (SATURN + 3D ASTEROID BELT + MOONS)
    // =========================================================================
    const saturnGroup = new THREE.Group();
    saturnGroup.rotation.z = 0.25;
    saturnGroup.rotation.x = 0.22;
    rootGroup.add(saturnGroup);

    const saturnMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.42, 42, 32),
      new THREE.MeshStandardMaterial({
        map: gasTexture,
        roughness: 0.45,
        metalness: 0.18,
        emissive: new THREE.Color(0x1e1b4b),
        emissiveIntensity: 0.25,
      })
    );
    saturnGroup.add(saturnMesh);

    const saturnAtmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.52, 32, 24),
      new THREE.MeshBasicMaterial({
        color: 0x818cf8,
        transparent: true,
        opacity: 0.16,
      })
    );
    saturnGroup.add(saturnAtmo);

    const ringInner = new THREE.Mesh(
      new THREE.RingGeometry(1.78, 2.38, 88).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.52,
      })
    );
    saturnGroup.add(ringInner);

    const ringOuter = new THREE.Mesh(
      new THREE.RingGeometry(2.48, 3.05, 88).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xa5b4fc,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35,
      })
    );
    saturnGroup.add(ringOuter);

    // 3D Asteroid Rocks in the Ring Plane
    const asteroidGroup = new THREE.Group();
    saturnGroup.add(asteroidGroup);
    const rockGeo = new THREE.DodecahedronGeometry(0.068, 0);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      roughness: 0.55,
      metalness: 0.35,
    });
    for (let i = 0; i < 34; i++) {
      const rock = new THREE.Mesh(rockGeo, rockMat);
      const angle = (i / 34) * Math.PI * 2;
      const rad = 1.92 + (i % 3) * 0.46;
      rock.position.set(
        Math.cos(angle) * rad,
        (Math.random() - 0.5) * 0.09,
        Math.sin(angle) * rad
      );
      rock.rotation.set(i, i * 2, 0);
      rock.scale.setScalar(0.65 + (i % 4) * 0.25);
      asteroidGroup.add(rock);
    }

    const saturnMoons = new THREE.Group();
    saturnGroup.add(saturnMoons);

    const titanMoon = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 20, 20),
      new THREE.MeshStandardMaterial({
        color: 0xfde68a,
        roughness: 0.4,
      })
    );
    titanMoon.position.set(3.25, 0.25, 0);
    saturnMoons.add(titanMoon);

    const enceladusMoon = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        roughness: 0.3,
      })
    );
    enceladusMoon.position.set(-2.7, -0.25, 1.4);
    saturnMoons.add(enceladusMoon);

    // =========================================================================
    // 2. BLUE EXOPLANET & ORBITING MOON (EARTH-LIKE WORLD)
    // =========================================================================
    const earthGroup = new THREE.Group();
    earthGroup.visible = false;
    earthGroup.rotation.z = 0.2;
    earthGroup.rotation.x = 0.15;
    rootGroup.add(earthGroup);

    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.56, 42, 32),
      new THREE.MeshStandardMaterial({
        map: blueTexture,
        roughness: 0.4,
        metalness: 0.15,
      })
    );
    earthGroup.add(earthMesh);

    const earthAtmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.66, 32, 24),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.18,
      })
    );
    earthGroup.add(earthAtmo);

    const moonOrbitTrack = new THREE.Mesh(
      new THREE.RingGeometry(2.65, 2.68, 80).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xa1a1aa,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.32,
      })
    );
    earthGroup.add(moonOrbitTrack);

    const earthMoonOrbit = new THREE.Group();
    earthGroup.add(earthMoonOrbit);

    const lunarMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 24, 24),
      new THREE.MeshStandardMaterial({
        color: 0xf4f4f5,
        roughness: 0.6,
      })
    );
    lunarMesh.position.set(2.66, 0, 0);
    earthMoonOrbit.add(lunarMesh);

    // =========================================================================
    // 3. 3D SOLAR SYSTEM
    // =========================================================================
    const solarGroup = new THREE.Group();
    solarGroup.visible = false;
    solarGroup.rotation.x = 0.45;
    rootGroup.add(solarGroup);

    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.8, 28, 28),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    solarGroup.add(sunMesh);

    const sunGlow = new THREE.Mesh(
      new THREE.SphereGeometry(1.0, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.34,
      })
    );
    solarGroup.add(sunGlow);

    const orbitSpecs = [
      { r: 1.36, size: 0.15, color: 0xe4e4e7, speed: 1.75 },
      { r: 1.95, size: 0.22, color: 0x38bdf8, speed: 1.15 },
      { r: 2.65, size: 0.3, color: 0xf59e0b, speed: 0.72, hasRing: true },
      { r: 3.3, size: 0.2, color: 0x818cf8, speed: 0.46 },
    ];
    const solarPlanets = [];

    orbitSpecs.forEach((spec, idx) => {
      const trackGeo = new THREE.RingGeometry(
        spec.r - 0.015,
        spec.r + 0.015,
        80
      ).rotateX(Math.PI / 2);
      solarGroup.add(
        new THREE.Mesh(
          trackGeo,
          new THREE.MeshBasicMaterial({
            color: 0xa1a1aa,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.28,
          })
        )
      );

      const pivot = new THREE.Group();
      pivot.rotation.y = idx * 1.6;
      solarGroup.add(pivot);

      const pMesh = new THREE.Mesh(
        new THREE.SphereGeometry(spec.size, 20, 20),
        new THREE.MeshStandardMaterial({
          color: spec.color,
          roughness: 0.42,
        })
      );
      pMesh.position.x = spec.r;

      if (spec.hasRing) {
        const miniRingGeo = new THREE.RingGeometry(
          spec.size * 1.4,
          spec.size * 2.15,
          32
        ).rotateX(Math.PI / 2.3);
        pMesh.add(
          new THREE.Mesh(
            miniRingGeo,
            new THREE.MeshBasicMaterial({
              color: 0xfde68a,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.78,
            })
          )
        );
      }

      pivot.add(pMesh);
      solarPlanets.push({ pivot, speed: spec.speed });
    });

    // =========================================================================
    // 4. GARGANTUA BLACK HOLE
    // =========================================================================
    const bhGroup = new THREE.Group();
    bhGroup.visible = false;
    bhGroup.rotation.x = 0.34;
    bhGroup.rotation.z = -0.16;
    rootGroup.add(bhGroup);

    const ehMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.04, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x000000 })
    );
    bhGroup.add(ehMesh);

    const photonRing = new THREE.Mesh(
      new THREE.RingGeometry(1.07, 1.25, 64),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.92,
      })
    );
    bhGroup.add(photonRing);

    const diskCount = 600;
    const diskGeo = new THREE.BufferGeometry();
    const diskPos = new Float32Array(diskCount * 3);
    const diskCol = new Float32Array(diskCount * 3);
    const cInner = new THREE.Color("#fef08a");
    const cMid = new THREE.Color("#f59e0b");
    const cOuter = new THREE.Color("#818cf8");

    for (let i = 0; i < diskCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const t = Math.random();
      const radius = 1.32 + t * 2.1;
      diskPos[i * 3] = Math.cos(angle) * radius;
      diskPos[i * 3 + 1] = (Math.random() - 0.5) * 0.1;
      diskPos[i * 3 + 2] = Math.sin(angle) * radius;

      const col = t < 0.35 ? cInner : t < 0.7 ? cMid : cOuter;
      diskCol[i * 3] = col.r;
      diskCol[i * 3 + 1] = col.g;
      diskCol[i * 3 + 2] = col.b;
    }
    diskGeo.setAttribute("position", new THREE.BufferAttribute(diskPos, 3));
    diskGeo.setAttribute("color", new THREE.BufferAttribute(diskCol, 3));
    const accretionDisk = new THREE.Points(
      diskGeo,
      new THREE.PointsMaterial({
        size: 0.062,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
      })
    );
    bhGroup.add(accretionDisk);

    // Drag to rotate interaction
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let userRotX = 0.14;
    let userRotY = 0.38;
    let velX = 0;
    let velY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.0075;
      velX = dy * 0.0075;
      userRotY += velY;
      userRotX = Math.max(-1.05, Math.min(1.05, userRotX + velX));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domElem = renderer.domElement;
    domElem.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    let isInViewport = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewport = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isInViewport || document.hidden) return;

      const elapsed = clock.getElapsedTime();
      const currentMode = modeRef.current;
      const speedMult = hyperRef.current ? 2.8 : 1.0;

      saturnGroup.visible = currentMode === "saturn";
      earthGroup.visible = currentMode === "earth";
      solarGroup.visible = currentMode === "solar";
      bhGroup.visible = currentMode === "blackhole";

      // Smooth 3D camera sweep & scale transition
      camera.position.lerp(targetCamPosRef.current, 0.06);
      camera.lookAt(0, 0, 0);

      scaleAnimRef.current += (1 - scaleAnimRef.current) * 0.09;
      rootGroup.scale.setScalar(scaleAnimRef.current);

      if (!isDragging) {
        userRotY += 0.0045 * speedMult;
        velX *= 0.92;
        velY *= 0.92;
        userRotY += velY;
        userRotX += velX;
      }

      rootGroup.rotation.y = userRotY;
      rootGroup.rotation.x = userRotX;
      localStars.rotation.y = -elapsed * 0.05;

      if (currentMode === "saturn") {
        saturnMesh.rotation.y = elapsed * 0.32 * speedMult;
        asteroidGroup.rotation.y = -elapsed * 0.26 * speedMult;
        saturnMoons.rotation.y = elapsed * 0.52 * speedMult;
      } else if (currentMode === "earth") {
        earthMesh.rotation.y = elapsed * 0.28 * speedMult;
        earthMoonOrbit.rotation.y = elapsed * 0.62 * speedMult;
      } else if (currentMode === "solar") {
        solarPlanets.forEach((p) => {
          p.pivot.rotation.y = elapsed * p.speed * speedMult;
        });
      } else if (currentMode === "blackhole") {
        accretionDisk.rotation.y = elapsed * 1.1 * speedMult;
        photonRing.lookAt(camera.position);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      domElem.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);
      gasTexture.dispose();
      blueTexture.dispose();
      localStarGeo.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const models = [
    { id: "saturn", label: "Saturn 3D", icon: Orbit },
    { id: "earth", label: "Earth 3D", icon: Globe2 },
    { id: "solar", label: "Solar System", icon: Sun },
    { id: "blackhole", label: "Black Hole", icon: Disc },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Subtle Interactive 360° Hint Pill */}
      <div className="pointer-events-none mb-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] text-zinc-400">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
        <span>Interactive 3D Planetarium · Drag to Rotate 360°</span>
      </div>

      {/* Frameless 3D WebGL Space Viewport */}
      <div className="relative h-[350px] sm:h-[420px] w-full cursor-grab active:cursor-grabbing select-none">
        <div ref={mountRef} className="w-full h-full relative z-10" />
      </div>

      {/* Floating Celestial Switcher Dock */}
      <div className="relative z-20 -mt-2 flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-2xl bg-zinc-950/90 border border-white/10 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,1)]">
          {models.map((item) => {
            const Icon = item.icon;
            const isActive = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectMode(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-white text-zinc-950 shadow-sm scale-[1.03]"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon size={13} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <span className="w-[1px] h-4 bg-white/10 mx-1 hidden sm:inline-block" />

          <button
            type="button"
            onClick={() => setHyperOrbit((v) => !v)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 ${
              hyperOrbit
                ? "bg-amber-300 text-zinc-950 font-semibold shadow-[0_0_20px_rgba(253,224,71,0.4)]"
                : "text-amber-200 hover:bg-white/5"
            }`}
          >
            <Zap size={12} />
            <span>{hyperOrbit ? "2.8× Orbit" : "Boost"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
