import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls, useGLTF } from '@react-three/drei'

function Model({ url }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} />
}

/** Render only with a supplied, verified GLB/GLTF model URL. No project model is currently available. */
export default function BuildingViewer({ modelUrl, title = 'Interactive building model' }) {
  if (!modelUrl) return null
  return <div className="building-viewer" role="region" aria-label={title}>
    <Canvas camera={{ position: [5, 4, 7], fov: 42 }} dpr={[1, 1.5]}>
      <ambientLight intensity={1.5}/><directionalLight position={[5, 8, 5]} intensity={2}/>
      <Suspense fallback={<Html center>Loading model…</Html>}><Model url={modelUrl}/></Suspense>
      <OrbitControls makeDefault enableDamping minDistance={2} maxDistance={14}/>
    </Canvas>
  </div>
}
