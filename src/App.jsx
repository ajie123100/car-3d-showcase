import { OrbitControls, Stats } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React, { Suspense } from 'react'
import Ground from './components/Ground'
import Car from './components/Car'

const App = () => {
  return (
    <Canvas
      shadows
      camera={{
        position: [4, 4, 4],
        fov: 75
      }}
    >
      <Stats />
      <color attach='background' args={['#87CEEB']} />
      {/* 环境光 */}
      <ambientLight intensity={2.2} />
      {/* 平行光 */}
      <directionalLight
        position={[0, 10, 0]}
        intensity={22}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* 补光 */}
      <pointLight position={[10, 5, 10]} intensity={1.5} castShadow />
      <pointLight position={[-10, 5, -10]} intensity={1.5} castShadow />
      {/* 地面 */}
      <Ground />
      {/* 3D模型 */}
      <Suspense fallback={null}>
        <Car />
      </Suspense>
      {/* 轨道控制器 */}
      <OrbitControls target={[0, 0, 0]} maxPolarAngle={Math.PI / 3} />
      {/* 辅助坐标轴 */}
      <axesHelper args={[10]} />
    </Canvas>
  )
}

export default App
