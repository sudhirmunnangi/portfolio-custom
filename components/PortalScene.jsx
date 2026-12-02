import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

const COLORS = ['#e62445', '#2454ff', '#d62976'];
function Rift() {
  const group = useRef();
  const torus = useRef();
  const [hovered, setHovered] = useState(false);
  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * .42, 2, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * .20, 2, delta);
    group.current.rotation.z += delta * .055;
    if (torus.current) torus.current.rotation.z += delta * (hovered ? .65 : .12);
  });
  return <group ref={group} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
    <Float speed={1.4} floatIntensity={.45} rotationIntensity={.3}>
      <mesh ref={torus} rotation={[.28,.18,0]}>
        <torusGeometry args={[1.49,.082,18,120]}/>
        <meshStandardMaterial emissive={COLORS[0]} emissiveIntensity={1.6} color={COLORS[0]} metalness={.38} roughness={.28}/>
      </mesh>
      <mesh rotation={[.64, .30, .55]}>
        <torusGeometry args={[1.10,.035,12,100]}/>
        <meshBasicMaterial color={COLORS[1]}/>
      </mesh>
      <mesh rotation={[-.3, .85, -.12]}>
        <torusGeometry args={[.85,.031,12,100]}/>
        <meshBasicMaterial color={COLORS[2]}/>
      </mesh>
      <mesh>
        <icosahedronGeometry args={[.72,2]}/>
        <meshStandardMaterial color={'#2c1147'} emissive={'#6522aa'} emissiveIntensity={.55} wireframe metalness={.6}/>
      </mesh>
      <mesh>
        <icosahedronGeometry args={[.40,1]}/>
        <meshStandardMaterial color={'#83aaff'} emissive={'#2454ff'} emissiveIntensity={.8} roughness={.12}/>
      </mesh>
    </Float>
  </group>;
}
export default function PortalScene() {
  return <div className="portal-canvas" aria-label="Interactive 3D neon portal with rotating rings">
    <Canvas camera={{position:[0,0,5.5],fov:43}} dpr={[1,1.5]} gl={{antialias:true, alpha:true, powerPreference:'high-performance'}} fallback={<div className="scene-fallback">✦</div>}>
      <ambientLight intensity={1.5}/>
      <pointLight position={[2,2,4]} color="#e62445" intensity={35}/>
      <pointLight position={[-3,-2,2]} color="#2454ff" intensity={32}/>
      <Suspense fallback={null}><Rift/><Stars radius={32} depth={20} count={250} factor={1.4} saturation={0} fade speed={.4}/></Suspense>
    </Canvas>
  </div>;
}
