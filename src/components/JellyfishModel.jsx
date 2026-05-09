import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useCursor } from '@react-three/drei';
import * as THREE from 'three';

function Tentacle({ index, total, isActive }) {
  const lineRef = useRef();
  const materialRef = useRef();
  const angle = (index / total) * Math.PI * 2;
  const radius = 0.46 + (index % 3) * 0.055;
  const length = 1.7 + (index % 4) * 0.18;

  const curve = useMemo(() => {
    const points = Array.from({ length: 18 }, (_, pointIndex) => {
      const t = pointIndex / 17;
      const sway = Math.sin(t * Math.PI * 2 + index) * 0.08;
      return new THREE.Vector3(
        Math.cos(angle) * radius * (1 - t * 0.34) + sway,
        -0.12 - t * length,
        Math.sin(angle) * radius * (1 - t * 0.34),
      );
    });

    return new THREE.CatmullRomCurve3(points);
  }, [angle, index, length, radius]);

  const points = useMemo(() => curve.getPoints(40), [curve]);
  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    const time = clock.getElapsedTime();
    const activity = isActive ? 1.75 : 1;
    lineRef.current.rotation.x = Math.sin(time * 1.3 + index) * 0.08 * activity;
    lineRef.current.rotation.z = Math.cos(time * 1.1 + index * 0.7) * 0.07 * activity;

    if (materialRef.current) {
      materialRef.current.opacity = THREE.MathUtils.lerp(
        materialRef.current.opacity,
        isActive ? 0.82 : 0.5,
        0.08,
      );
    }
  });

  return (
    <line ref={lineRef}>
      <primitive object={geometry} attach="geometry" />
      <lineBasicMaterial ref={materialRef} attach="material" color="#b7f7ff" transparent opacity={0.5} />
    </line>
  );
}

export default function JellyfishModel(props) {
  const motionRef = useRef();
  const innerGlowRef = useRef();
  const domeMaterialRef = useRef();
  const ringMaterialRef = useRef();
  const clickPulseRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  useCursor(hovered, pressed ? 'grabbing' : 'grab');

  // Future model swap:
  // 1. Place your model at public/models/jellyfish.glb or public/models/jellyfish.gltf.
  // 2. Import useGLTF from '@react-three/drei'.
  // 3. Replace the placeholder geometry below with:
  //    const { scene } = useGLTF('/models/jellyfish.glb');
  //    return <primitive object={scene} {...props} />;
  // 4. If needed, adjust scale, rotation, and position here to frame your custom model.

  useFrame(({ clock }) => {
    if (!motionRef.current) return;

    const time = clock.getElapsedTime();
    const pulse = clickPulseRef.current;
    const hoverLift = hovered ? 0.12 : 0;
    const targetScale = 1 + (hovered ? 0.06 : 0) + pulse * 0.18;

    motionRef.current.position.y = Math.sin(time * 0.75) * 0.18 + hoverLift;
    motionRef.current.rotation.y = time * (hovered ? 0.28 : 0.16);
    motionRef.current.rotation.z = Math.sin(time * 0.45) * 0.06;
    motionRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

    if (innerGlowRef.current) {
      innerGlowRef.current.scale.setScalar(0.82 + Math.sin(time * 1.7) * 0.035 + pulse * 0.16);
    }

    if (domeMaterialRef.current) {
      domeMaterialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        domeMaterialRef.current.emissiveIntensity,
        hovered ? 1.1 : 0.55,
        0.08,
      );
      domeMaterialRef.current.opacity = THREE.MathUtils.lerp(
        domeMaterialRef.current.opacity,
        pressed ? 0.52 : hovered ? 0.46 : 0.38,
        0.08,
      );
    }

    if (ringMaterialRef.current) {
      ringMaterialRef.current.opacity = THREE.MathUtils.lerp(
        ringMaterialRef.current.opacity,
        hovered ? 0.75 : 0.42,
        0.08,
      );
    }

    clickPulseRef.current = Math.max(0, pulse - 0.035);
  });

  return (
    <group
      {...props}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        setHovered(false);
        setPressed(false);
      }}
      onPointerDown={(event) => {
        event.stopPropagation();
        setPressed(true);
        clickPulseRef.current = 1;
      }}
      onPointerUp={(event) => {
        event.stopPropagation();
        setPressed(false);
      }}
      onClick={(event) => {
        event.stopPropagation();
        clickPulseRef.current = 1;
      }}
    >
      <group ref={motionRef}>
      <mesh position={[0, 0.18, 0]} scale={[1, 0.72, 1]}>
        <sphereGeometry args={[0.86, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        <meshPhysicalMaterial
          ref={domeMaterialRef}
          color="#8bf6ff"
          emissive="#1dd8f0"
          emissiveIntensity={0.55}
          transparent
          opacity={0.38}
          roughness={0.16}
          transmission={0.45}
          thickness={0.55}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={innerGlowRef} position={[0, 0.1, 0]} scale={[0.68, 0.38, 0.68]}>
        <sphereGeometry args={[0.82, 32, 18]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.16} depthWrite={false} />
      </mesh>

      <mesh position={[0, -0.05, 0]} scale={[0.72, 0.13, 0.72]}>
        <torusGeometry args={[0.68, 0.018, 16, 96]} />
        <meshBasicMaterial ref={ringMaterialRef} color="#d9fbff" transparent opacity={0.42} />
      </mesh>

      {Array.from({ length: 18 }, (_, index) => (
        <Tentacle key={index} index={index} total={18} isActive={hovered || pressed} />
      ))}
      </group>
    </group>
  );
}
