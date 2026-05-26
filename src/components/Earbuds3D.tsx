import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

interface Earbuds3DProps {
  color: string;
  accent: string;
  explodedProgress?: number; // 0 (assembled) to 1 (fully exploded)
  scrollProgress?: number;   // overall scroll progress for rotation
}

export default function Earbuds3D({ color, accent, explodedProgress = 0, scrollProgress = 0 }: Earbuds3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Keep references to animate materials and groups
  const earbudLGroupRef = useRef<THREE.Group | null>(null);
  const earbudRGroupRef = useRef<THREE.Group | null>(null);
  
  // Component references for exploded view
  const partsLRef = useRef<{
    tip: THREE.Mesh | null;
    body: THREE.Mesh | null;
    stem: THREE.Mesh | null;
    accent: THREE.Mesh | null;
  }>({ tip: null, body: null, stem: null, accent: null });

  const partsRRef = useRef<{
    tip: THREE.Mesh | null;
    body: THREE.Mesh | null;
    stem: THREE.Mesh | null;
    accent: THREE.Mesh | null;
  }>({ tip: null, body: null, stem: null, accent: null });

  // Material references for color transitions
  const bodyMaterialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const accentMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  // Mouse position for parallax
  const mouse = useRef({ x: 0, y: 0 });
  const targetMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse between -1 and 1
      targetMouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Update materials when color/accent props change
  useEffect(() => {
    if (bodyMaterialRef.current) {
      gsap.to(bodyMaterialRef.current.color, {
        r: new THREE.Color(color).r,
        g: new THREE.Color(color).g,
        b: new THREE.Color(color).b,
        duration: 0.8,
        ease: "power2.out"
      });
    }
    if (accentMaterialRef.current) {
      gsap.to(accentMaterialRef.current.color, {
        r: new THREE.Color(accent).r,
        g: new THREE.Color(accent).g,
        b: new THREE.Color(accent).b,
        duration: 0.8,
        ease: "power2.out"
      });
    }
  }, [color, accent]);

  // Handle exploded progress changes
  useEffect(() => {
    const pL = partsLRef.current;
    const pR = partsRRef.current;
    
    const factor = explodedProgress;

    // Left earbud part separations
    if (pL.tip) pL.tip.position.set(0.3 + factor * 0.9, 0.2 + factor * 0.4, 0.4 + factor * 0.8);
    if (pL.accent) pL.accent.position.set(0, 0, -0.15 - factor * 0.5);
    if (pL.stem) pL.stem.position.set(0, -0.6 - factor * 0.4, 0);

    // Right earbud part separations
    if (pR.tip) pR.tip.position.set(-0.3 - factor * 0.9, 0.2 + factor * 0.4, 0.4 + factor * 0.8);
    if (pR.accent) pR.accent.position.set(0, 0, -0.15 - factor * 0.5);
    if (pR.stem) pR.stem.position.set(0, -0.6 - factor * 0.4, 0);
  }, [explodedProgress]);

  // Set up Three.js Scene
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = width < 640 ? 10 : width < 1024 ? 9 : 8;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    // Key Light (Gold / Warm Accent)
    const keyLight = new THREE.DirectionalLight(0xfff5e6, 3.0);
    keyLight.position.set(5, 5, 4);
    scene.add(keyLight);

    // Fill Light (Cool blue/white)
    const fillLight = new THREE.DirectionalLight(0xe6f5ff, 1.5);
    fillLight.position.set(-5, 2, 2);
    scene.add(fillLight);

    // Back Light / Rim Light for luxurious outlines
    const rimLight = new THREE.DirectionalLight(0xffffff, 4.0);
    rimLight.position.set(0, -2, -6);
    scene.add(rimLight);

    // Top Rim Light
    const topRimLight = new THREE.DirectionalLight(0xffffff, 2.5);
    topRimLight.position.set(0, 6, 0);
    scene.add(topRimLight);

    // Large Studio Softbox Reflection Panels
    const softbox1Geom = new THREE.PlaneGeometry(4, 9);
    const softboxMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    const softbox1 = new THREE.Mesh(softbox1Geom, softboxMat);
    softbox1.position.set(-7, 4, 6);
    softbox1.rotation.y = Math.PI / 4;
    scene.add(softbox1);

    const softbox2Geom = new THREE.PlaneGeometry(4, 9);
    const softbox2 = new THREE.Mesh(softbox2Geom, softboxMat);
    softbox2.position.set(7, -3, 6);
    softbox2.rotation.y = -Math.PI / 4;
    scene.add(softbox2);

    // Materials
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      roughness: 0.12,
      metalness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.9,
      ior: 1.52,
    });
    bodyMaterialRef.current = bodyMat;

    const accentMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(accent),
      roughness: 0.08,
      metalness: 0.98,
      clearcoat: 0.4,
      reflectivity: 1.0
    });
    accentMaterialRef.current = accentMat;

    const siliconeMat = new THREE.MeshPhysicalMaterial({
      color: 0x2e2e2e,
      roughness: 0.45,
      metalness: 0.05,
      transmission: 0.65,
      thickness: 0.4,
      ior: 1.33,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });

    const meshGrilleMat = new THREE.MeshStandardMaterial({
      color: 0x1f1f1f,
      roughness: 0.5,
      metalness: 0.9
    });

    // Helper to build a single earbud
    const createEarbud = (isLeft: boolean) => {
      const group = new THREE.Group();

      // Main head body: Egg-shaped organic compound capsule
      const bodyGeom = new THREE.SphereGeometry(0.7, 32, 32);
      bodyGeom.scale(1, 0.88, 1.06); 
      const bodyMesh = new THREE.Mesh(bodyGeom, bodyMat);
      group.add(bodyMesh);

      // Acoustic nozzle gold ring (seam separator detail)
      const ringGeom = new THREE.TorusGeometry(0.24, 0.03, 16, 64);
      const ringMesh = new THREE.Mesh(ringGeom, accentMat);
      const angle = isLeft ? 0.6 : -0.6;
      ringMesh.rotation.z = angle;
      ringMesh.rotation.y = 0.5;
      ringMesh.position.set(isLeft ? 0.35 : -0.35, 0.2, 0.35);
      group.add(ringMesh);

      // Ear tip joint (nozzle core)
      const jointGeom = new THREE.CylinderGeometry(0.22, 0.22, 0.35, 32);
      const jointMesh = new THREE.Mesh(jointGeom, bodyMat);
      jointMesh.rotation.z = angle;
      jointMesh.rotation.y = 0.5;
      jointMesh.position.set(isLeft ? 0.38 : -0.38, 0.22, 0.38);
      group.add(jointMesh);

      // Acoustic grille speaker cap (inside nozzle core)
      const grilleGeom = new THREE.CylinderGeometry(0.18, 0.18, 0.04, 32);
      const grilleMesh = new THREE.Mesh(grilleGeom, meshGrilleMat);
      grilleMesh.rotation.z = angle;
      grilleMesh.rotation.y = 0.5;
      grilleMesh.position.set(isLeft ? 0.45 : -0.45, 0.25, 0.45);
      group.add(grilleMesh);

      // Translucent Silicone Tip: dual-layer illusion
      // Inner nozzle core sleeve (dark grey)
      const tipCoreGeom = new THREE.CylinderGeometry(0.16, 0.16, 0.32, 32);
      const tipCoreMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });
      const tipCoreMesh = new THREE.Mesh(tipCoreGeom, tipCoreMat);
      tipCoreMesh.rotation.z = angle;
      tipCoreMesh.rotation.y = 0.5;
      tipCoreMesh.position.set(isLeft ? 0.41 : -0.41, 0.23, 0.41);
      group.add(tipCoreMesh);

      // Outer silicone dome flange
      const tipGeom = new THREE.SphereGeometry(0.42, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.7);
      tipGeom.scale(1, 0.8, 1);
      const tipMesh = new THREE.Mesh(tipGeom, siliconeMat);
      tipMesh.rotation.z = angle;
      tipMesh.rotation.y = 0.5;
      tipMesh.position.set(isLeft ? 0.33 : -0.33, 0.2, 0.4);
      group.add(tipMesh);

      // Oval Stem: Sleeker and flatter for premium look
      const stemGeom = new THREE.CylinderGeometry(0.16, 0.12, 1.3, 32);
      stemGeom.scale(1, 1, 0.65); // Oval stem
      const stemMesh = new THREE.Mesh(stemGeom, bodyMat);
      stemMesh.position.set(0, -0.6, 0.05);
      stemMesh.rotation.x = 0.12;
      group.add(stemMesh);

      // Anodized metal charging contacts at bottom tip of stem
      const contactGeom = new THREE.CylinderGeometry(0.04, 0.04, 0.04, 16);
      const contactL = new THREE.Mesh(contactGeom, accentMat);
      contactL.position.set(-0.06, -0.65, 0.04);
      contactL.rotation.x = Math.PI / 2;
      const contactR = new THREE.Mesh(contactGeom, accentMat);
      contactR.position.set(0.06, -0.65, 0.04);
      contactR.rotation.x = Math.PI / 2;
      stemMesh.add(contactL);
      stemMesh.add(contactR);

      // Accent strip on stem outer side (touchpad capacitive panel)
      const accentGeom = new THREE.BoxGeometry(0.08, 0.85, 0.04);
      const accentMesh = new THREE.Mesh(accentGeom, accentMat);
      accentMesh.position.set(0, -0.5, 0.1);
      group.add(accentMesh);

      // Outer Mic Vent / Ambient Noise Grille (details)
      const micVentGeom = new THREE.BoxGeometry(0.12, 0.06, 0.03);
      const micVentMesh = new THREE.Mesh(micVentGeom, meshGrilleMat);
      micVentMesh.position.set(0, 0.35, -0.5);
      group.add(micVentMesh);

      // Voice Feedback Mic Vent (details at top)
      const topVentGeom = new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16);
      const topVentMesh = new THREE.Mesh(topVentGeom, meshGrilleMat);
      topVentMesh.position.set(0, 0.6, 0.2);
      topVentMesh.rotation.x = Math.PI / 2;
      group.add(topVentMesh);

      return {
        group,
        parts: {
          tip: tipMesh,
          body: bodyMesh,
          stem: stemMesh,
          accent: accentMesh
        }
      };
    };

    // Instantiate Earbuds
    const earbudL = createEarbud(true);
    const earbudR = createEarbud(false);

    earbudLGroupRef.current = earbudL.group;
    earbudRGroupRef.current = earbudR.group;

    partsLRef.current = earbudL.parts;
    partsRRef.current = earbudR.parts;

    // Initial positions: Left earbud offset, Right earbud offset
    earbudL.group.position.set(-1.8, 0.2, 0);
    earbudL.group.rotation.set(0.2, 0.5, -0.3);

    earbudR.group.position.set(1.8, -0.2, -0.5);
    earbudR.group.rotation.set(-0.2, -0.8, 0.2);

    // Scale them up slightly
    earbudL.group.scale.set(1.4, 1.4, 1.4);
    earbudR.group.scale.set(1.4, 1.4, 1.4);

    scene.add(earbudL.group);
    scene.add(earbudR.group);

    // Animation variables
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse tracking
      mouse.current.x += (targetMouse.current.x - mouse.current.x) * 0.08;
      mouse.current.y += (targetMouse.current.y - mouse.current.y) * 0.08;

      // Apply float animation (sine wave)
      if (earbudLGroupRef.current && earbudRGroupRef.current) {
        earbudLGroupRef.current.position.y = 0.2 + Math.sin(elapsedTime * 1.5) * 0.15;
        earbudRGroupRef.current.position.y = -0.2 + Math.sin(elapsedTime * 1.5 + Math.PI) * 0.15;

        // Apply mouse parallax rotation
        earbudLGroupRef.current.rotation.y = 0.5 + mouse.current.x * 0.3 + scrollProgress * Math.PI * 1.5;
        earbudLGroupRef.current.rotation.x = 0.2 + mouse.current.y * 0.3 + scrollProgress * Math.PI * 0.5;

        earbudRGroupRef.current.rotation.y = -0.8 + mouse.current.x * 0.3 - scrollProgress * Math.PI * 1.5;
        earbudRGroupRef.current.rotation.x = -0.2 + mouse.current.y * 0.3 - scrollProgress * Math.PI * 0.5;

        // Adjust positions based on scroll to make them move dynamically
        earbudLGroupRef.current.position.x = -1.8 + scrollProgress * 0.8;
        earbudRGroupRef.current.position.x = 1.8 - scrollProgress * 0.8;
        
        // As scroll progress goes high (approaching checkout or bento grid), pull them back/center
        if (scrollProgress > 0.4) {
          const t = (scrollProgress - 0.4) / 0.6; // normalized progress from 0 to 1
          // Pull them closer in the center
          earbudLGroupRef.current.position.x = -1.8 + 0.8 + t * 0.7; 
          earbudRGroupRef.current.position.x = 1.8 - 0.8 - t * 0.7;
          
          // Rotate them slightly to stand side by side
          earbudLGroupRef.current.rotation.z = -0.3 + t * 0.3;
          earbudRGroupRef.current.rotation.z = 0.2 - t * 0.2;
        }
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current || !canvasRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
      
      // Dynamic camera Z based on width for mobile responsiveness
      camera.position.z = w < 640 ? 10 : w < 1024 ? 9 : 8;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      
      // Traverse scene to dispose geometries and materials
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          if (object.geometry) {
            object.geometry.dispose();
          }
          if (object.material) {
            if (Array.isArray(object.material)) {
              object.material.forEach((mat) => mat.dispose());
            } else {
              object.material.dispose();
            }
          }
        }
      });

      bodyMat.dispose();
      accentMat.dispose();
      siliconeMat.dispose();
      meshGrilleMat.dispose();
    };
  }, [scrollProgress]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full min-h-[350px] md:min-h-[500px]"
    >
      <canvas 
        ref={canvasRef} 
        className="w-full h-full block cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
