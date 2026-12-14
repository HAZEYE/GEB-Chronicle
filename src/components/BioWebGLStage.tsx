"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface PaletteStop {
  primary: THREE.Color;
  secondary: THREE.Color;
  fog: THREE.Color;
}

// Pure modern shades of green & white across all 6 scroll chapters
const CHAPTER_PALETTES: PaletteStop[] = [
  // 0: Origin — Fresh Emerald & Botanical Jade
  {
    primary: new THREE.Color("#059669"),
    secondary: new THREE.Color("#34d399"),
    fog: new THREE.Color("#f8fcfa"),
  },
  // 1: 4-Year Journey — Deep Forest & Vibrant Leaf
  {
    primary: new THREE.Color("#047857"),
    secondary: new THREE.Color("#10b981"),
    fog: new THREE.Color("#f3faf6"),
  },
  // 2: Lab Equipment — Clinical Pine & Crisp Mint
  {
    primary: new THREE.Color("#065f46"),
    secondary: new THREE.Color("#22c55e"),
    fog: new THREE.Color("#f6fcf9"),
  },
  // 3: Wet-Lab Logbook — Rich Chlorophyll & Seafoam
  {
    primary: new THREE.Color("#15803d"),
    secondary: new THREE.Color("#4ade80"),
    fog: new THREE.Color("#f4fbf7"),
  },
  // 4: DNA Console — Emerald Viridian & Sage Glow
  {
    primary: new THREE.Color("#059669"),
    secondary: new THREE.Color("#6ee7b7"),
    fog: new THREE.Color("#f7fcfa"),
  },
  // 5: Footer — Deep Evergreen & Pure White Mist
  {
    primary: new THREE.Color("#064e3b"),
    secondary: new THREE.Color("#10b981"),
    fog: new THREE.Color("#f8fcfa"),
  },
];

export function BioWebGLStage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const fogColor = CHAPTER_PALETTES[0].fog.clone();
    scene.fog = new THREE.FogExp2(fogColor.getHex(), 0.036);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, 14);

    // Bright clean studio lighting for crisp sculptural green DNA on white
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(8, 10, 10);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x10b981, 32, 42);
    fillLight.position.set(-7, -4, 8);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x6ee7b7, 26, 40);
    rimLight.position.set(6, 5, -5);
    scene.add(rimLight);

    const helixGroup = new THREE.Group();
    scene.add(helixGroup);

    const strandMatA = new THREE.MeshPhysicalMaterial({
      color: 0x059669,
      emissive: 0x047857,
      emissiveIntensity: 0.28,
      roughness: 0.22,
      metalness: 0.15,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });

    const strandMatB = new THREE.MeshPhysicalMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.25,
      roughness: 0.25,
      metalness: 0.1,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
    });

    const rungMat = new THREE.MeshStandardMaterial({
      color: 0xa7f3d0,
      emissive: 0x10b981,
      emissiveIntensity: 0.15,
      roughness: 0.35,
      metalness: 0.1,
      transparent: true,
      opacity: 0.78,
    });

    // Build sculptural 3D DNA Double Helix
    const PAIR_COUNT = 44;
    const RADIUS = 2.15;
    const HEIGHT = 26;
    const TURNS = 3.3;

    const pointsA: THREE.Vector3[] = [];
    const pointsB: THREE.Vector3[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.155, 16, 16);
    const rungGeo = new THREE.CylinderGeometry(0.032, 0.032, RADIUS * 2, 10);

    for (let i = 0; i < PAIR_COUNT; i++) {
      const t = i / (PAIR_COUNT - 1);
      const angle = t * Math.PI * 2 * TURNS;
      const y = (t - 0.5) * HEIGHT;

      const xA = Math.cos(angle) * RADIUS;
      const zA = Math.sin(angle) * RADIUS;
      const xB = Math.cos(angle + Math.PI) * RADIUS;
      const zB = Math.sin(angle + Math.PI) * RADIUS;

      const vA = new THREE.Vector3(xA, y, zA);
      const vB = new THREE.Vector3(xB, y, zB);
      pointsA.push(vA);
      pointsB.push(vB);

      const nodeA = new THREE.Mesh(nodeGeo, strandMatA);
      nodeA.position.copy(vA);
      helixGroup.add(nodeA);

      const nodeB = new THREE.Mesh(nodeGeo, strandMatB);
      nodeB.position.copy(vB);
      helixGroup.add(nodeB);

      const rung = new THREE.Mesh(rungGeo, rungMat);
      rung.position.set(0, y, 0);
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = -angle;
      helixGroup.add(rung);
    }

    const curveA = new THREE.CatmullRomCurve3(pointsA);
    const curveB = new THREE.CatmullRomCurve3(pointsB);
    const tubeGeoA = new THREE.TubeGeometry(curveA, 180, 0.06, 10, false);
    const tubeGeoB = new THREE.TubeGeometry(curveB, 180, 0.06, 10, false);
    helixGroup.add(new THREE.Mesh(tubeGeoA, strandMatA), new THREE.Mesh(tubeGeoB, strandMatB));

    // Soft architectural orbital plasmid rings in sage & emerald
    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const plasmidMatA = new THREE.MeshBasicMaterial({
      color: 0x059669,
      transparent: true,
      opacity: 0.16,
    });
    const plasmidMatB = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.2,
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(4.9, 0.018, 12, 120), plasmidMatA);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = 0.3;

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.014, 12, 120), plasmidMatB);
    ring2.rotation.x = Math.PI / 1.8;
    ring2.rotation.y = -0.5;

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(9.4, 0.012, 12, 140), plasmidMatA);
    ring3.rotation.x = Math.PI / 3.2;
    ring3.rotation.z = 0.4;

    ringGroup.add(ring1, ring2, ring3);

    // Floating chlorophyll / mint cellular particles
    const PARTICLE_COUNT = 480;
    const pPositions = new Float32Array(PARTICLE_COUNT * 3);
    const pColors = new Float32Array(PARTICLE_COUNT * 3);

    const c1 = new THREE.Color("#059669");
    const c2 = new THREE.Color("#10b981");
    const c3 = new THREE.Color("#6ee7b7");

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pPositions[i3] = (Math.random() - 0.5) * 24;
      pPositions[i3 + 1] = (Math.random() - 0.5) * 32;
      pPositions[i3 + 2] = (Math.random() - 0.5) * 18 - 2;

      const pick = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      pColors[i3] = pick.r;
      pColors[i3 + 1] = pick.g;
      pColors[i3 + 2] = pick.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const targetPointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    let targetScroll = 0;
    let smoothScroll = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    const currentPrimary = CHAPTER_PALETTES[0].primary.clone();
    const currentSecondary = CHAPTER_PALETTES[0].secondary.clone();
    const currentFog = CHAPTER_PALETTES[0].fog.clone();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      smoothPointer.x += (targetPointer.x - smoothPointer.x) * 0.045;
      smoothPointer.y += (targetPointer.y - smoothPointer.y) * 0.045;
      smoothScroll += (targetScroll - smoothScroll) * 0.055;

      const scaled = smoothScroll * (CHAPTER_PALETTES.length - 1);
      const idx = Math.min(CHAPTER_PALETTES.length - 2, Math.floor(scaled));
      const frac = scaled - idx;

      currentPrimary.lerpColors(
        CHAPTER_PALETTES[idx].primary,
        CHAPTER_PALETTES[idx + 1].primary,
        frac
      );
      currentSecondary.lerpColors(
        CHAPTER_PALETTES[idx].secondary,
        CHAPTER_PALETTES[idx + 1].secondary,
        frac
      );
      currentFog.lerpColors(CHAPTER_PALETTES[idx].fog, CHAPTER_PALETTES[idx + 1].fog, frac);

      strandMatA.color.copy(currentPrimary);
      strandMatA.emissive.copy(currentPrimary);
      strandMatB.color.copy(currentSecondary);
      strandMatB.emissive.copy(currentSecondary);
      plasmidMatA.color.copy(currentPrimary);
      plasmidMatB.color.copy(currentSecondary);
      fillLight.color.copy(currentPrimary);
      rimLight.color.copy(currentSecondary);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(currentFog);
      }

      helixGroup.rotation.y = elapsed * 0.28 + smoothScroll * Math.PI * 3.2;
      helixGroup.rotation.z =
        0.26 + Math.sin(smoothScroll * Math.PI * 2) * 0.52 + smoothPointer.x * 0.12;
      helixGroup.rotation.x = smoothPointer.y * 0.14;

      helixGroup.position.x =
        2.9 * Math.cos(smoothScroll * Math.PI * 2.5) + smoothPointer.x * 0.45;
      helixGroup.position.y = (smoothScroll - 0.5) * 4.2 + smoothPointer.y * 0.32;

      const zoomWave = Math.sin(smoothScroll * Math.PI * 3) * 2.0;
      camera.position.z = 12.8 + zoomWave;
      camera.position.x = smoothPointer.x * 0.75;
      camera.position.y = smoothPointer.y * 0.55;
      camera.lookAt(0, 0, 0);

      ring1.rotation.z = elapsed * 0.18 + smoothScroll * 2;
      ring2.rotation.z = -elapsed * 0.14 - smoothScroll * 2.5;
      ring3.rotation.y = elapsed * 0.1 + smoothScroll * 1.5;
      ringGroup.position.x = -helixGroup.position.x * 0.35;

      particles.rotation.y = elapsed * 0.03 + smoothScroll * 0.55;
      particles.position.y = Math.sin(elapsed * 0.25) * 0.5 - smoothScroll * 2.8;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      nodeGeo.dispose();
      rungGeo.dispose();
      tubeGeoA.dispose();
      tubeGeoB.dispose();
      particleGeo.dispose();
      strandMatA.dispose();
      strandMatB.dispose();
      rungMat.dispose();
      plasmidMatA.dispose();
      plasmidMatB.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#f4fbf7] to-[#e9f7ef]"
    >
      {/* Soft mint & white luminous radial halo for modern editorial contrast */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.09),transparent_55%)]" />
      <div className="bio-grain pointer-events-none absolute inset-0 opacity-45" />
    </div>
  );
}
