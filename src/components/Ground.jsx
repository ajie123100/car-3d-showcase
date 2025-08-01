import React from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

const Ground = () => {
  const [
    diffuse,
    roughness,
  ] = useTexture([
    '/textures/square_floor_diff_4k.jpg',
    '/textures/square_floor_rough_4k.jpg',
  ])

  // 设置贴图的UV重复
  const textureProps = {
    repeat: [102, 102],
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping
  }

  Object.assign(diffuse, textureProps)
  Object.assign(roughness, textureProps)

  return (
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial
        map={diffuse}
        roughnessMap={roughness}
        normalScale={[1, 1]}
        roughness={0.6}
        metalness={0.1}
      />
    </mesh>
  )
}

export default Ground
