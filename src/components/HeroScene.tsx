import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense } from "react";

const FloatingShape = ({ position, color, speed, size }: { position: [number, number, number]; color: string; speed: number; size: number }) => (
  <Float speed={speed} rotationIntensity={1.5} floatIntensity={2}>
    <mesh position={position}>
      <icosahedronGeometry args={[size, 1]} />
      <MeshDistortMaterial
        color={color}
        transparent
        opacity={0.3}
        distort={0.4}
        speed={2}
        wireframe
      />
    </mesh>
  </Float>
);

const HeroScene = () => (
  <div className="absolute inset-0 z-0">
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#00bfff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
      <Suspense fallback={null}>
        <FloatingShape position={[-3, 1, -2]} color="#00bfff" speed={1.5} size={1.2} />
        <FloatingShape position={[3, -1, -3]} color="#8b5cf6" speed={2} size={0.8} />
        <FloatingShape position={[0, 2, -4]} color="#00e5ff" speed={1} size={1} />
        <FloatingShape position={[-2, -2, -2]} color="#ff00ff" speed={1.8} size={0.6} />
      </Suspense>
    </Canvas>
  </div>
);

export default HeroScene;
