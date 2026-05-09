import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import JellyfishModel from './JellyfishModel.jsx';

function SceneRig({ children }) {
  const { camera, pointer } = useThree();

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.28, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.35 + pointer.y * 0.18, 0.035);
    camera.lookAt(0, 0, 0);
  });

  return children;
}

export default function JellyfishScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.35, 6.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.75]}
      style={{ cursor: 'default' }}
    >
      <color attach="background" args={['#020713']} />
      <fog attach="fog" args={['#020713', 5, 15]} />

      <ambientLight intensity={0.35} />
      <pointLight position={[2.5, 2.5, 3]} intensity={18} color="#67e8f9" distance={8} />
      <pointLight position={[-3, -1.5, 2]} intensity={9} color="#a78bfa" distance={7} />
      <spotLight position={[0, 5, 4]} angle={0.45} penumbra={0.7} intensity={28} color="#e0faff" />

      <Stars radius={80} depth={40} count={900} factor={3} saturation={0} fade speed={0.25} />
      <Sparkles count={90} scale={[8, 5, 5]} size={3.2} speed={0.22} color="#67e8f9" opacity={0.38} />

      <SceneRig>
        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.45}>
          <JellyfishModel position={[1.4, 0.05, 0]} scale={1.25} />
        </Float>
      </SceneRig>
    </Canvas>
  );
}
