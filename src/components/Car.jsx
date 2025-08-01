import React, { useEffect } from 'react'
import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'

const Car = () => {
  const gltf = useLoader(GLTFLoader, '/su7/source/su7.gltf')

  useEffect(() => {
    if (gltf.scene) {
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true
          child.receiveShadow = true
        }
      })
    }
  }, [gltf])

  return (
    <primitive 
      object={gltf.scene} 
      position={[0, 0, 0]} 
      rotation={[0, Math.PI / 4, 0]} 
      scale={[1, 1, 1]}
    />
  )
}

export default Car
