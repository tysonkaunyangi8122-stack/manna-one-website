"use client";

import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";

/* =========================================================
   1. DIGITAL NETWORK GEOMETRY
   ========================================================= */
function createNetworkGeometry(radius: number) {
  const nodes: THREE.Vector3[] = [];
  const count = 520;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ringRadius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    nodes.push(
      new THREE.Vector3(
        Math.cos(theta) * ringRadius,
        y,
        Math.sin(theta) * ringRadius
      ).multiplyScalar(radius)
    );
  }

  const connections: number[] = [];

  nodes.forEach((node, index) => {
    const nearest = nodes
      .map((other, otherIndex) => ({
        index: otherIndex,
        distance: node.distanceTo(other),
      }))
      .filter(
        (item) => item.index !== index && item.distance < radius * 0.24
      )
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);

    nearest.forEach(({ index: otherIndex }) => {
      if (otherIndex <= index) return;
      connections.push(
        node.x, node.y, node.z,
        nodes[otherIndex].x, nodes[otherIndex].y, nodes[otherIndex].z
      );
    });
  });

  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(connections, 3)
  );

  const pointPositions = nodes.flatMap((node) => [node.x, node.y, node.z]);
  const pointGeometry = new THREE.BufferGeometry();
  pointGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(pointPositions, 3)
  );

  return { lineGeometry, pointGeometry };
}

/* =========================================================
   2. NETWORK LAYER
   ========================================================= */
function NetworkLayer() {
  const network = useMemo(() => createNetworkGeometry(1.674), []);

  return (
    <group>
      <lineSegments geometry={network.lineGeometry}>
        <lineBasicMaterial
          color="#00b4d8"
          transparent
          opacity={0.25}
          depthWrite={false}
        />
      </lineSegments>
      <points geometry={network.pointGeometry}>
        <pointsMaterial
          color="#65eaff"
          size={0.018}
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/* =========================================================
   3. EARTH SURFACE
   ========================================================= */
function EarthSurface() {
  const [earthMap, normalMap] = useTexture([
    "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
    "https://threejs.org/examples/textures/planets/earth_normal_2048.jpg",
  ]);

  const configuredTextures = useMemo(() => {
    const color = earthMap.clone();
    const normal = normalMap.clone();
    color.colorSpace = THREE.SRGBColorSpace;
    color.anisotropy = 4;
    normal.anisotropy = 4;
    return { color, normal };
  }, [earthMap, normalMap]);

  return (
    <mesh>
      <sphereGeometry args={[1.66, 96, 96]} />
      <meshStandardMaterial
        map={configuredTextures.color}
        normalMap={configuredTextures.normal}
        normalScale={new THREE.Vector2(0.65, 0.65)}
        roughness={0.88}
        metalness={0.08}
      />
    </mesh>
  );
}

/* =========================================================
   4. ATMOSPHERE
   ========================================================= */
function Atmosphere() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.72, 72, 72]} />
        <meshBasicMaterial
          color="#00b4d8"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.82, 72, 72]} />
        <meshBasicMaterial
          color="#087da9"
          transparent
          opacity={0.055}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.685, 72, 72]} />
        <meshBasicMaterial
          color="#8cefff"
          wireframe
          transparent
          opacity={0.025}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* =========================================================
   5. PLANET
   ========================================================= */
function Planet() {
  const planetRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (planetRef.current) planetRef.current.rotation.y += delta * 0.025;
  });

  return (
    <group ref={planetRef}>
      <EarthSurface />
      <NetworkLayer />
      <Atmosphere />
    </group>
  );
}

/* =========================================================
   6. ORBITAL SYSTEM
   ========================================================= */
function Orbits() {
  const primary = useRef<THREE.Group>(null);
  const secondary = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (primary.current) primary.current.rotation.z += delta * 0.025;
    if (secondary.current) secondary.current.rotation.z -= delta * 0.012;
  });

  return (
    <>
      <group ref={primary} rotation={[1.05, 0.15, 0.15]}>
        <mesh>
          <torusGeometry args={[2.12, 0.006, 12, 180]} />
          <meshBasicMaterial color="#00b4d8" transparent opacity={0.72} />
        </mesh>
        <mesh position={[2.12, 0, 0]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color="#d8fbff" />
        </mesh>
        <pointLight position={[2.12, 0, 0]} color="#00b4d8" intensity={1} distance={1.5} />
      </group>
      <group ref={secondary} rotation={[0.35, -0.65, -0.35]}>
        <mesh>
          <torusGeometry args={[2.3, 0.0035, 8, 180]} />
          <meshBasicMaterial color="#b5d6e2" transparent opacity={0.35} />
        </mesh>
      </group>
    </>
  );
}

/* =========================================================
   7. TEXTURE-LOADING FALLBACK
   Rendered inside the WebGL scene while Earth maps load.
   This avoids a blank Suspense fallback.
   ========================================================= */
function GlobeLoadingScene() {
  const fallbackRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (fallbackRef.current) fallbackRef.current.rotation.y += delta * 0.012;
  });

  return (
    <group ref={fallbackRef}>
      <mesh>
        <sphereGeometry args={[1.66, 48, 48]} />
        <meshBasicMaterial
          color="#0b3042"
          wireframe
          transparent
          opacity={0.62}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.72, 48, 48]} />
        <meshBasicMaterial
          color="#00b4d8"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
      <mesh rotation={[1.05, 0.15, 0.15]}>
        <torusGeometry args={[2.12, 0.006, 8, 160]} />
        <meshBasicMaterial color="#00b4d8" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

/* =========================================================
   8. THREE-DIMENSIONAL SCENE
   ========================================================= */
function Scene() {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 3, 5]} intensity={2.4} color="#e4f8ff" />
      <pointLight position={[-4, -2, -3]} intensity={5} color="#007da8" />
      <pointLight position={[0, 2, 4]} intensity={2} color="#00b4d8" />
      <Stars radius={70} depth={50} count={900} factor={2} saturation={0.45} fade speed={0.035} />
      <Planet />
      <Orbits />
    </>
  );
}

/* =========================================================
   9. MANNA ONE METALLIC BRAND IDENTITY
   ========================================================= */
function BrandEmblem() {
  return (
    <div className="brand-orbital-identity">
      <svg className="brand-emblem" viewBox="0 0 300 180" role="img" aria-label="MANNA ONE metallic M emblem">
        <defs>
          <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="22%" stopColor="#8b9ba9" />
            <stop offset="43%" stopColor="#f8fdff" />
            <stop offset="63%" stopColor="#8298a8" />
            <stop offset="82%" stopColor="#f3fbff" />
            <stop offset="100%" stopColor="#6f8798" />
          </linearGradient>
          <linearGradient id="cyan-edge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d7fbff" />
            <stop offset="50%" stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#07516e" />
          </linearGradient>
          <filter id="metal-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0 0 0 0 0 0.5 0 0 0 0 0.8 0 0 0 0.55 0" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#metal-shadow)">
          <path d="M35 139 L76 35 Q82 20 99 20 L126 20 L151 79 L176 20 L204 20 Q219 20 225 36 L266 139 L215 139 L192 78 L166 139 L137 139 L111 78 L87 139 Z" fill="url(#chrome)" stroke="url(#cyan-edge)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M76 35 L99 20 L126 20 L151 79 L137 139 L111 78 Z" fill="rgba(255,255,255,0.22)" />
          <path d="M151 79 L176 20 L204 20 L225 36 L192 78 L166 139 Z" fill="rgba(0,180,216,0.15)" />
          <path d="M35 139 L76 35" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <path d="M176 20 L204 20 L266 139" stroke="#8eefff" strokeWidth="2" opacity="0.65" />
        </g>
      </svg>
      <div className="orbital-wordmark">
        <span>MANNA</span>
        <span className="orbital-one">ONE</span>
      </div>
      <div className="orbital-descriptor">DIGITAL SYSTEMS AND SOLUTIONS</div>
    </div>
  );
}

/* =========================================================
   10. MAIN COMPONENT
   ========================================================= */
export default function DigitalGlobe() {
  return (
    <div
      className="digital-globe"
      role="img"
      aria-label="MANNA ONE identity above a rotating digital Earth"
    >
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 42 }}
        dpr={[1, 1.25]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "default",
        }}
        fallback={<div className="globe-canvas-fallback">Your browser could not start the 3D globe.</div>}
      >
        <Suspense fallback={<GlobeLoadingScene />}>
          <Scene />
        </Suspense>
      </Canvas>
      <BrandEmblem />
    </div>
  );
}
