import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Grid, useTexture } from '@react-three/drei';
import { Maximize2, RotateCcw, Layers } from 'lucide-react';
import { Button } from '../ui/Button';
import * as THREE from 'three';

// Floating reference image with proper texture loading
function ReferenceImage() {
    const texture = useTexture('/werkzeugbegleitbuch.png');

    return (
        <mesh position={[4, 0.5, 0]} rotation={[0, -Math.PI / 4, 0]}>
            <planeGeometry args={[2, 2.8]} />
            <meshBasicMaterial
                map={texture}
                side={THREE.DoubleSide}
                toneMapped={false}
            />
        </mesh>
    );
}

// Fallback while loading
function LoadingPlane() {
    return (
        <mesh position={[4, 0.5, 0]} rotation={[0, -Math.PI / 4, 0]}>
            <planeGeometry args={[2, 2.8]} />
            <meshBasicMaterial color="#e2e8f0" />
        </mesh>
    );
}

// Replicated industrial tool from Werkzeugbegleitbuch
function IndustrialTool({ config }) {
    const groupRef = useRef();

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.2;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Base Plate - dark gray */}
            <mesh position={[0, -1.8, 0]}>
                <boxGeometry args={[3.5, 0.15, 2.5]} />
                <meshStandardMaterial color="#3a3a3a" roughness={0.4} metalness={0.6} />
            </mesh>

            {/* Main Body - light gray/beige center section */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[1.8, 3, 1.6]} />
                <meshStandardMaterial color="#c4b5a0" roughness={0.5} metalness={0.3} />
            </mesh>

            {/* Left Red Support Column */}
            <mesh position={[-1.2, 0, 0]}>
                <boxGeometry args={[0.25, 3.2, 1.6]} />
                <meshStandardMaterial color="#8b1a1a" roughness={0.3} metalness={0.5} />
            </mesh>

            {/* Right Red Support Column */}
            <mesh position={[1.2, 0, 0]}>
                <boxGeometry args={[0.25, 3.2, 1.6]} />
                <meshStandardMaterial color="#8b1a1a" roughness={0.3} metalness={0.5} />
            </mesh>

            {/* Back Red Support */}
            <mesh position={[0, 0, -0.8]}>
                <boxGeometry args={[2.7, 3.2, 0.15]} />
                <meshStandardMaterial color="#8b1a1a" roughness={0.3} metalness={0.5} />
            </mesh>

            {/* Top Platform - gray */}
            <mesh position={[0, 1.7, 0]}>
                <boxGeometry args={[2.8, 0.2, 1.8]} />
                <meshStandardMaterial color="#6b7280" roughness={0.4} metalness={0.6} />
            </mesh>

            {/* Top Components - various colored blocks */}
            {/* Purple/magenta component */}
            <mesh position={[-0.6, 2.1, 0.3]}>
                <boxGeometry args={[0.4, 0.6, 0.4]} />
                <meshStandardMaterial color="#a855f7" roughness={0.3} metalness={0.4} />
            </mesh>

            {/* Cyan component */}
            <mesh position={[0.6, 2.1, 0.3]}>
                <boxGeometry args={[0.4, 0.6, 0.4]} />
                <meshStandardMaterial color="#06b6d4" roughness={0.3} metalness={0.4} />
            </mesh>

            {/* Yellow components */}
            <mesh position={[-0.3, 0.5, 0.85]}>
                <sphereGeometry args={[0.12, 16, 16]} />
                <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.7} />
            </mesh>
            <mesh position={[0, 0.5, 0.85]}>
                <sphereGeometry args={[0.12, 16, 16]} />
                <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.7} />
            </mesh>
            <mesh position={[0.3, 0.5, 0.85]}>
                <sphereGeometry args={[0.12, 16, 16]} />
                <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.7} />
            </mesh>

            {/* Front panel details */}
            <mesh position={[0, 0, 0.85]}>
                <boxGeometry args={[1.4, 2.4, 0.1]} />
                <meshStandardMaterial color="#9ca3af" roughness={0.4} metalness={0.5} />
            </mesh>

            {/* Side accent - yellow/green */}
            <mesh position={[0.95, 0, 0.5]}>
                <boxGeometry args={[0.1, 2.8, 0.6]} />
                <meshStandardMaterial color="#84cc16" roughness={0.3} metalness={0.4} />
            </mesh>

            {/* Bottom component - darker section */}
            <mesh position={[0, -1.2, 0]}>
                <boxGeometry args={[1.6, 0.8, 1.4]} />
                <meshStandardMaterial color="#4b5563" roughness={0.5} metalness={0.4} />
            </mesh>
        </group>
    );
}

export function ModelViewer({ product }) {
    return (
        <div className="relative w-full h-full min-h-[400px] bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg border border-slate-200 overflow-hidden">
            <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md border border-slate-200 rounded-md px-3 py-1.5 shadow-sm">
                <span className="text-xs font-mono font-medium text-slate-600">3D MODEL: WERKZEUGPEGLEITBUCH | {product.id}</span>
            </div>

            <div className="absolute bottom-4 right-4 z-10 flex gap-2">
                <Button variant="secondary" size="icon" className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm hover:bg-white">
                    <RotateCcw className="w-4 h-4 text-slate-600" />
                </Button>
                <Button variant="secondary" size="icon" className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm hover:bg-white">
                    <Layers className="w-4 h-4 text-slate-600" />
                </Button>
                <Button variant="secondary" size="icon" className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm hover:bg-white">
                    <Maximize2 className="w-4 h-4 text-slate-600" />
                </Button>
            </div>

            <Canvas shadows>
                <PerspectiveCamera makeDefault position={[5, 3, 5]} fov={50} />
                <OrbitControls
                    enablePan={true}
                    minPolarAngle={0}
                    maxPolarAngle={Math.PI / 1.5}
                    minDistance={3}
                    maxDistance={15}
                />

                <Environment preset="city" />
                <ambientLight intensity={0.6} />
                <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
                <directionalLight position={[-10, 5, -5]} intensity={0.5} />

                <group position={[0, 0, 0]}>
                    <IndustrialTool config={product.modelConfig} />
                    <Suspense fallback={<LoadingPlane />}>
                        <ReferenceImage />
                    </Suspense>
                    <ContactShadows
                        resolution={1024}
                        scale={10}
                        blur={2}
                        opacity={0.6}
                        far={2}
                        color="#1e293b"
                    />
                    <Grid
                        infiniteGrid
                        fadeDistance={30}
                        fadeStrength={5}
                        sectionColor="#94a3b8"
                        cellColor="#cbd5e1"
                        sectionSize={1}
                        cellSize={0.5}
                    />
                </group>
            </Canvas>
        </div>
    );
}
