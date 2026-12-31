import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const cream = '#e8e3d9'
const copper = '#c0834a'
const glass = '#445b64'

function Window({ position, width = .9, height = .78 }) {
  return <group position={position}>
    <mesh><boxGeometry args={[width, height, .055]}/><meshStandardMaterial color={glass} metalness={.22} roughness={.24}/></mesh>
    <mesh position={[0, 0, .035]}><boxGeometry args={[.045, height, .04]}/><meshStandardMaterial color={cream}/></mesh>
    <mesh position={[0, 0, .037]}><boxGeometry args={[width, .045, .04]}/><meshStandardMaterial color={cream}/></mesh>
    {[-1, 1].map((side) => <mesh key={side} position={[side * (width / 2), 0, .028]}><boxGeometry args={[.06, height + .06, .06]}/><meshStandardMaterial color={copper}/></mesh>)}
  </group>
}

function House() {
  const house = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  useFrame((state, delta) => {
    if (!house.current) return
    house.current.rotation.y = THREE.MathUtils.damp(house.current.rotation.y, .44 + pointer.current.x * .12, 2.2, delta)
    house.current.rotation.x = THREE.MathUtils.damp(house.current.rotation.x, pointer.current.y * .025, 2.2, delta)
    house.current.position.y = Math.sin(state.clock.elapsedTime * .4) * .022
  })
  const roofAngle = Math.atan(.8 / 2.4)
  return <group ref={house} onPointerMove={(event) => { pointer.current = { x: event.pointer.x, y: event.pointer.y } }} onPointerLeave={() => { pointer.current = { x: 0, y: 0 } }}>
    {/* A compact, complete home massing model with a connected pitched roof. */}
    <mesh position={[0, .12, 0]} castShadow receiveShadow><boxGeometry args={[4.75, .24, 3.75]}/><meshStandardMaterial color={copper} roughness={.68}/></mesh>
    <mesh position={[0, 1.31, 0]} castShadow receiveShadow><boxGeometry args={[4.3, 2.15, 3.25]}/><meshStandardMaterial color={cream} roughness={.83}/></mesh>
    <mesh position={[0, 2.39, -1.64]}><shapeGeometry args={[(() => { const shape = new THREE.Shape(); shape.moveTo(-2.15, 0); shape.lineTo(2.15, 0); shape.lineTo(0, .82); shape.closePath(); return shape })()]}/><meshStandardMaterial color={cream} side={THREE.DoubleSide}/></mesh>
    <mesh position={[0, 2.39, 1.64]} rotation={[0, Math.PI, 0]}><shapeGeometry args={[(() => { const shape = new THREE.Shape(); shape.moveTo(-2.15, 0); shape.lineTo(2.15, 0); shape.lineTo(0, .82); shape.closePath(); return shape })()]}/><meshStandardMaterial color={cream} side={THREE.DoubleSide}/></mesh>
    <mesh position={[-1.2, 2.81, 0]} rotation={[0, 0, roofAngle]} castShadow><boxGeometry args={[2.72, .16, 3.6]}/><meshStandardMaterial color="#263f4d" roughness={.55}/></mesh>
    <mesh position={[1.2, 2.81, 0]} rotation={[0, 0, -roofAngle]} castShadow><boxGeometry args={[2.72, .16, 3.6]}/><meshStandardMaterial color="#263f4d" roughness={.55}/></mesh>
    {/* Front elevation: window, entry, and copper trim */}
    <Window position={[-1.25, 1.45, 1.66]} width={1.05} height={.86}/>
    <Window position={[.12, 1.45, 1.66]} width={.78} height={.86}/>
    <mesh position={[1.25, 1.13, 1.68]}><boxGeometry args={[.78, 1.52, .08]}/><meshStandardMaterial color={copper} roughness={.62}/></mesh>
    <mesh position={[1.25, 1.14, 1.73]}><boxGeometry args={[.64, 1.38, .025]}/><meshStandardMaterial color="#354a52" roughness={.38}/></mesh>
    <mesh position={[1.47, 1.15, 1.75]}><sphereGeometry args={[.035, 12, 8]}/><meshStandardMaterial color="#e7c38c" metalness={.62}/></mesh>
    {/* Fascia follows each roof slope */}
    <mesh position={[-1.2, 2.73, 1.83]} rotation={[0, 0, roofAngle]}><boxGeometry args={[2.74, .11, .1]}/><meshStandardMaterial color={copper}/></mesh>
    <mesh position={[1.2, 2.73, 1.83]} rotation={[0, 0, -roofAngle]}><boxGeometry args={[2.74, .11, .1]}/><meshStandardMaterial color={copper}/></mesh>
    {/* Entry path and low planting */}
    {[0, 1, 2].map((step) => <mesh key={step} position={[1.25, .17 + step * .1, 2.03 + step * .22]} castShadow><boxGeometry args={[1.05, .12, .27]}/><meshStandardMaterial color="#d0c9bd" roughness={.8}/></mesh>)}
    {[-1.9, 1.9].map((x) => <group key={x} position={[x, .38, 2.0]}><mesh position={[0, .22, 0]}><cylinderGeometry args={[.025, .035, .44, 7]}/><meshStandardMaterial color="#75644d"/></mesh><mesh position={[0, .55, 0]}><dodecahedronGeometry args={[.28, 1]}/><meshStandardMaterial color="#657461" roughness={.9}/></mesh></group>)}
  </group>
}

export default function HeroConstructionScene() {
  return <Canvas className="hero-3d-canvas" dpr={[1, 1.25]} camera={{ position: [6.1, 3.7, 7.3], fov: 35 }} shadows gl={{ alpha: true, antialias: true }}>
    <ambientLight intensity={1.65}/><directionalLight position={[4, 8, 5]} intensity={2.7} castShadow/><pointLight position={[-3, 2, 1]} color={copper} intensity={10}/>
    <House/><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.025, 0]} receiveShadow><planeGeometry args={[11, 9]}/><shadowMaterial transparent opacity={.2}/></mesh>
  </Canvas>
}
