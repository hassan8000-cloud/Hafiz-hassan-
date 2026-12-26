'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function Compass() {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => { if (group.current) { group.current.rotation.y += delta * .18; group.current.rotation.z = Math.sin(state.clock.elapsedTime * .35) * .08; } });
  return <group ref={group}>
    <mesh rotation={[Math.PI/2,0,0]} position={[0,0,0]}><torusGeometry args={[1.15,.018,8,96]} /><meshBasicMaterial color="#348dff" /></mesh>
    <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[.82,.009,8,96]} /><meshBasicMaterial color="#8cc4ff" transparent opacity={.7}/></mesh>
    <mesh position={[0,.15,0]}><cylinderGeometry args={[.045,.045,.42,16]}/><meshStandardMaterial color="#b7d8ff" metalness={.8} roughness={.2}/></mesh>
    <mesh position={[-.3,-.55,0]} rotation={[0,0,-.42]}><coneGeometry args={[.035,.95,12]}/><meshStandardMaterial color="#4a9cff" metalness={.7} roughness={.25}/></mesh>
    <mesh position={[.3,-.55,0]} rotation={[0,0,.42]}><coneGeometry args={[.035,.95,12]}/><meshStandardMaterial color="#d7e9ff" metalness={.7} roughness={.25}/></mesh>
    <mesh position={[0,.38,0]}><sphereGeometry args={[.09,20,20]}/><meshStandardMaterial color="#2f8cff" emissive="#126bff" emissiveIntensity={1.3}/></mesh>
    {Array.from({length:24},(_,i)=>{const a=i/24*Math.PI*2;return <mesh key={i} position={[Math.cos(a)*1.15,0,Math.sin(a)*1.15]}><boxGeometry args={[.025,.025,.12]}/><meshBasicMaterial color="#7bb9ff"/></mesh>})}
  </group>;
}
function Blueprint() {
 const points: [number,number,number][]=[[-2,-1,-.7],[2,-1,-.7],[2,1,-.7],[-2,1,-.7],[-2,-1,-.7]];
 return <group position={[0,-.5,-1]} rotation={[.35,-.25,0]}>
  <Line points={points} color="#287de0" lineWidth={1.2} transparent opacity={.8}/>
  <Line points={[[-2,-1,-.7],[-2,-1,1],[2,-1,1],[2,-1,-.7]]} color="#287de0" lineWidth={1}/>
  <Line points={[[2,1,-.7],[2,1,1],[-2,1,1],[-2,1,-.7]]} color="#287de0" lineWidth={1}/>
  <Line points={[[-2,-1,1],[-2,1,1]]} color="#287de0" lineWidth={1}/>
  <Line points={[[2,-1,1],[2,1,1]]} color="#287de0" lineWidth={1}/>
 </group>;
}
export default function Scene(){return <div className="scene-wrap" aria-label="Animated 3D drafting compass illustration"><Canvas dpr={[1,1.5]} gl={{antialias:true,alpha:true}}><PerspectiveCamera makeDefault position={[0,0,5.8]} fov={42}/><ambientLight intensity={1.3}/><pointLight position={[3,3,4]} intensity={2} color="#6eb5ff"/><Float speed={1.2} rotationIntensity={.12} floatIntensity={.25}><Compass/></Float><Blueprint/><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={.25} maxPolarAngle={Math.PI/1.7} minPolarAngle={Math.PI/3}/></Canvas></div>}
