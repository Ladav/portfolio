import { useRef, useMemo, type JSX } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleFieldProps { }

function ParticleField(_props: ParticleFieldProps): JSX.Element {
    const meshRef = useRef<THREE.Points>(null);
    const countX = 250;
    const countZ = 100;
    const separation = 0.3;

    const [positions, colors] = useMemo((): [Float32Array, Float32Array] => {
        const positions = new Float32Array(countX * countZ * 3);
        const colors = new Float32Array(countX * countZ * 3);

        const accentColor = new THREE.Color('#eb4a4c');
        const whiteColor = new THREE.Color('#ffffff');

        let i = 0;
        for (let x = 0; x < countX; x++) {
            for (let z = 0; z < countZ; z++) {
                const px = (x - countX / 2) * separation;
                const pz = (z - countZ / 2) * separation;

                positions[i * 3] = px;
                positions[i * 3 + 1] = 0;
                positions[i * 3 + 2] = pz;

                // Color gradient based on distance from center
                const distance = Math.sqrt(px * px + pz * pz) / 20;
                const t = Math.min(distance, 1);
                const color = whiteColor.clone().lerp(accentColor, t);

                colors[i * 3] = color.r;
                colors[i * 3 + 1] = color.g;
                colors[i * 3 + 2] = color.b;

                i++;
            }
        }

        return [positions, colors];
    }, []);

    useFrame(({ clock }) => {
        if (!meshRef.current) return;

        const time = clock.getElapsedTime();
        const frequency = 0.15;
        const amplitude = 1.5;

        const positionsArray = meshRef.current.geometry.attributes.position.array as Float32Array;

        let i = 0;
        for (let x = 0; x < countX; x++) {
            for (let z = 0; z < countZ; z++) {
                const px = (x - countX / 2) * separation;
                const pz = (z - countZ / 2) * separation;

                const y = Math.sin(px * frequency + time) * amplitude +
                    Math.sin(pz * frequency + time * 0.8) * amplitude * 0.5;

                positionsArray[i * 3 + 1] = y;
                i++;
            }
        }

        meshRef.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    args={[colors, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                vertexColors
                transparent
                opacity={0.8}
                blending={THREE.AdditiveBlending}
                sizeAttenuation
                depthWrite={false}
            />
        </points>
    );
}

export default function ParticleWave(): JSX.Element {
    return (
        <div className="fixed inset-0 -z-10">
            <Canvas
                camera={{ position: [0, 15, 30], fov: 60 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.5} />
                <ParticleField />
            </Canvas>
        </div>
    );
}
