"use client";

/* eslint-disable react/no-unknown-property -- React Three Fiber exposes Three.js props through JSX. */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type StoryChapterId = "origin" | "builds" | "research" | "systems" | "contact";

type StoryWorldProps = {
  activeChapter: StoryChapterId;
  onSelect: (chapter: StoryChapterId) => void;
  compact?: boolean;
};

const cameraPositions: Record<StoryChapterId, [number, number, number]> = {
  origin: [0, 1.2, 8.6],
  builds: [-3.2, 1.1, 6.8],
  research: [3.1, 1.4, 6.6],
  systems: [-2.2, 3.1, 7.1],
  contact: [2.4, -1.8, 6.8],
};

function CameraRig({ activeChapter }: { activeChapter: StoryChapterId }) {
  const { camera } = useThree();

  useEffect(() => {
    const [x, y, z] = cameraPositions[activeChapter];
    const transition = gsap.to(camera.position, {
      x,
      y,
      z,
      duration: 1.35,
      ease: "power3.inOut",
      onUpdate: () => camera.lookAt(0, 0, 0),
    });
    return () => transition.kill();
  }, [activeChapter, camera]);

  return null;
}

type NodeProps = {
  id: StoryChapterId;
  activeChapter: StoryChapterId;
  position: [number, number, number];
  color: string;
  accent: string;
  onSelect: (chapter: StoryChapterId) => void;
  shape: "orb" | "box" | "network" | "core" | "portal";
};

function StoryNode({ id, activeChapter, position, color, accent, onSelect, shape }: NodeProps) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const isActive = activeChapter === id;

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * (isActive ? 0.32 : 0.12);
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.42 + position[0]) * 0.08;
    const targetScale = isActive ? 1.18 : hovered ? 1.08 : 1;
    group.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
  });

  const material = (
    <meshStandardMaterial
      color={color}
      emissive={accent}
      emissiveIntensity={isActive ? 0.42 : hovered ? 0.28 : 0.12}
      roughness={0.3}
      metalness={0.08}
    />
  );

  return (
    <Float speed={isActive ? 2 : 1.15} rotationIntensity={0.2} floatIntensity={0.55}>
      <group
        ref={group}
        position={position}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(id);
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {shape === "orb" && (
          <>
            <mesh>{/* origin */}
              <icosahedronGeometry args={[0.72, 2]} />
              {material}
            </mesh>
            <mesh rotation={[Math.PI / 2, 0.2, 0]}>
              <torusGeometry args={[1.05, 0.025, 12, 80]} />
              <meshBasicMaterial color={accent} transparent opacity={0.68} />
            </mesh>
          </>
        )}
        {shape === "box" && (
          <>
            <RoundedBox args={[1.25, 1.25, 1.25]} radius={0.2} smoothness={4} rotation={[0.25, 0.35, 0]}>
              {material}
            </RoundedBox>
            <mesh position={[0, 0, 0.72]}>
              <planeGeometry args={[0.66, 0.66]} />
              <meshBasicMaterial color="#fffdf9" transparent opacity={0.72} />
            </mesh>
          </>
        )}
        {shape === "network" && (
          <>
            <mesh>
              <dodecahedronGeometry args={[0.7, 1]} />
              {material}
            </mesh>
            {[-1, 0, 1].map((offset) => (
              <mesh key={offset} position={[offset * 0.62, Math.abs(offset) * 0.36 - 0.2, 0.08]}>
                <sphereGeometry args={[0.13, 18, 18]} />
                <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.38} />
              </mesh>
            ))}
          </>
        )}
        {shape === "core" && (
          <>
            <mesh>
              <octahedronGeometry args={[0.75, 1]} />
              {material}
            </mesh>
            <mesh rotation={[0.8, 0.4, 0.1]}>
              <torusGeometry args={[1.02, 0.025, 12, 72]} />
              <meshBasicMaterial color={accent} transparent opacity={0.62} />
            </mesh>
          </>
        )}
        {shape === "portal" && (
          <>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.68, 0.17, 22, 90]} />
              {material}
            </mesh>
            <mesh position={[0, 0, -0.02]}>
              <circleGeometry args={[0.55, 48]} />
              <meshBasicMaterial color={accent} transparent opacity={0.25} side={THREE.DoubleSide} />
            </mesh>
          </>
        )}
        <pointLight color={accent} intensity={isActive ? 2.1 : 0.7} distance={4.2} />
      </group>
    </Float>
  );
}

function World({ activeChapter, onSelect }: Omit<StoryWorldProps, "compact">) {
  return (
    <>
      <ambientLight intensity={1.5} color="#fdf7ff" />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#fff4df" />
      <pointLight position={[-5, -1, 4]} intensity={18} distance={10} color="#d8c8ff" />
      <pointLight position={[5, 2, 2]} intensity={15} distance={9} color="#bfeee3" />
      <Sparkles count={68} scale={[10, 7, 5]} size={1.65} speed={0.28} color="#ffffff" opacity={0.66} />
      <StoryNode id="origin" activeChapter={activeChapter} position={[0, 0.15, 0]} color="#f5e7ff" accent="#a981ff" onSelect={onSelect} shape="orb" />
      <StoryNode id="builds" activeChapter={activeChapter} position={[-2.65, -0.6, -0.55]} color="#ffd7c5" accent="#ff8f79" onSelect={onSelect} shape="box" />
      <StoryNode id="research" activeChapter={activeChapter} position={[2.75, 0.45, -0.8]} color="#c9f2e4" accent="#4bc99a" onSelect={onSelect} shape="network" />
      <StoryNode id="systems" activeChapter={activeChapter} position={[-1.7, 2.25, -1.25]} color="#cfe6ff" accent="#68a8ff" onSelect={onSelect} shape="core" />
      <StoryNode id="contact" activeChapter={activeChapter} position={[1.9, -2, -0.85]} color="#fff0b9" accent="#f5b847" onSelect={onSelect} shape="portal" />
      <CameraRig activeChapter={activeChapter} />
    </>
  );
}

export default function StoryWorld({ activeChapter, onSelect, compact = false }: StoryWorldProps) {
  return (
    <Canvas
      dpr={compact ? [1, 1.35] : [1, 1.6]}
      camera={{ position: cameraPositions.origin, fov: compact ? 46 : 40, near: 0.1, far: 60 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      performance={{ min: 0.55 }}
      aria-label="Interactive 3D map of Arjun's story"
    >
      <World activeChapter={activeChapter} onSelect={onSelect} />
    </Canvas>
  );
}
