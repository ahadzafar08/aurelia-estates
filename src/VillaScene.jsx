
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { MathUtils } from 'three'

function Architecture() {
    const building = useRef()

    useFrame((state) => {
        if (!building.current) return

        building.current.rotation.y = MathUtils.lerp(
            building.current.rotation.y,
            state.pointer.x * 0.18,
            0.04
        )

        building.current.rotation.x = MathUtils.lerp(
            building.current.rotation.x,
            -state.pointer.y * 0.07,
            0.04
        )
    })

    return (
        <Float
            speed={1.2}
            rotationIntensity={0.08}
            floatIntensity={0.18}
        >
            <group ref={building}>

                {/* Ground floor */}
                <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
                    <boxGeometry args={[5.5, 0.25, 3.8]} />
                    <meshStandardMaterial
                        color="#d8d2c5"
                        roughness={0.75}
                    />
                </mesh>

                {/* Ground floor glass */}
                <mesh position={[0, 1.15, 0]}>
                    <boxGeometry args={[4.8, 1.35, 3.2]} />
                    <meshPhysicalMaterial
                        color="#8babb0"
                        metalness={0.15}
                        roughness={0.12}
                        transmission={0.25}
                        transparent
                        opacity={0.85}
                    />
                </mesh>

                {/* Upper floor */}
                <mesh position={[-0.45, 2.45, -0.15]} castShadow receiveShadow>
                    <boxGeometry args={[3.8, 1.6, 2.9]} />
                    <meshStandardMaterial
                        color="#c8c0b2"
                        roughness={0.6}
                    />
                </mesh>

                {/* Upper glass window */}
                <mesh position={[0.3, 2.45, 1.31]}>
                    <boxGeometry args={[2.6, 1.15, 0.025]} />
                    <meshStandardMaterial
                        color="#45636a"
                        metalness={0.5}
                        roughness={0.18}
                    />
                </mesh>

                {/* Roof slab */}
                <mesh position={[-0.45, 3.3, -0.15]} castShadow>
                    <boxGeometry args={[4.15, 0.16, 3.2]} />
                    <meshStandardMaterial color="#b69d7a" />
                </mesh>

                {/* Window frames */}
                {[-1.2, 0, 1.2].map((x) => (
                    <mesh key={x} position={[x, 1.15, 1.62]}>
                        <boxGeometry args={[0.035, 1.3, 0.04]} />
                        <meshStandardMaterial
                            color="#c8a979"
                            metalness={0.6}
                        />
                    </mesh>
                ))}

                {/* Swimming pool */}
                <mesh position={[0, 0.08, 3]}>
                    <boxGeometry args={[5.2, 0.12, 1.4]} />
                    <meshPhysicalMaterial
                        color="#5b9ca5"
                        metalness={0.3}
                        roughness={0.12}
                        transparent
                        opacity={0.85}
                    />
                </mesh>

                {/* Garden trees */}
                {[-3.4, 3.3].map((x) => (
                    <group key={x} position={[x, 0, -0.5]}>
                        <mesh position={[0, 0.8, 0]}>
                            <cylinderGeometry args={[0.09, 0.12, 1.6, 8]} />
                            <meshStandardMaterial color="#72583e" />
                        </mesh>

                        <mesh position={[0, 1.9, 0]}>
                            <sphereGeometry args={[0.75, 16, 16]} />
                            <meshStandardMaterial
                                color="#506b50"
                                roughness={0.9}
                            />
                        </mesh>
                    </group>
                ))}

            </group>
        </Float>
    )
}

export default function VillaScene() {
    return (
        <Canvas
            camera={{ position: [7, 5, 9], fov: 38 }}
            dpr={[1, 1.25]}
            gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance'
            }}
            shadows
        >
            <ambientLight intensity={1.3} />

            <directionalLight
                position={[5, 8, 5]}
                intensity={2.5}
                castShadow
                shadow-mapSize-width={512}
                shadow-mapSize-height={512}
                shadow-camera-near={0.5}
                shadow-camera-far={20}
            />

            <pointLight
                position={[-5, 3, 3]}
                intensity={1.5}
                color="#c8a979"
            />

            <Architecture />

            {/* Ground shadow */}
            <mesh
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, -0.04, 0]}
                receiveShadow
            >
                <planeGeometry args={[200, 200]} />
                <shadowMaterial opacity={0.18} />
            </mesh>

        </Canvas>
    )
}
