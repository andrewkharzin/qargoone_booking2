import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Text, Edges } from '@react-three/drei';
import * as THREE from 'three';

export interface Box3D {
  id: string;
  l?: number;
  w: number;
  h: number;
  d: number;
  x: number;
  y: number;
  z: number;
  color: string;
  label: string;
  weight?: number;
  fragile?: boolean;
  dgr?: boolean;
  stackable?: boolean;
  shape?: 'box' | 'cylinder';
}

export interface ULD {
  id: string;
  name: string;
  type: string;
  maxWeight: number;
  w: number;
  d: number;
  h: number;
  contour: string;
  volume: number;
}

function getUldShape(uld: ULD) {
  const shape = new THREE.Shape();
  const w = uld.w / 100;
  const h = uld.h / 100;

  let contourType = uld.contour;
  let cutWPercent = 0;
  let cutHPercent = 0;

  if (contourType.startsWith('custom-')) {
    const parts = contourType.split('-');
    cutWPercent = Number(parts[1]) / 100;
    cutHPercent = Number(parts[2]) / 100;
    contourType = 'custom';
  }

  if (contourType === 'main-deck' || contourType === 'Q5' || contourType === 'Q6' || contourType === 'Q7' || contourType === 'custom') {
    if (contourType !== 'custom') {
      cutWPercent = contourType === 'Q5' ? 0.10 : contourType === 'Q6' ? 0.15 : contourType === 'Q7' ? 0.20 : 0.15;
      cutHPercent = contourType === 'Q5' ? 0.20 : contourType === 'Q6' ? 0.25 : contourType === 'Q7' ? 0.30 : 0.25;
    }
    const cutW = w * cutWPercent;
    const cutH = h * cutHPercent;

    shape.moveTo(0, 0);
    shape.lineTo(w, 0);
    shape.lineTo(w, h - cutH);
    shape.lineTo(w - cutW, h);
    shape.lineTo(cutW, h);
    shape.lineTo(0, h - cutH);
    shape.lineTo(0, 0);
  } else if (contourType === 'lower-half') {
    const cutW = w * 0.24;
    const cutH = h * 0.35;
    shape.moveTo(cutW, 0);
    shape.lineTo(w, 0);
    shape.lineTo(w, h);
    shape.lineTo(0, h);
    shape.lineTo(0, cutH);
    shape.lineTo(cutW, 0);
  } else if (contourType === 'lower-full' || contourType === 'lower-deck' || contourType === 'F') {
    const cutW = w * 0.11;
    const cutH = h * 0.35;
    shape.moveTo(cutW, 0);
    shape.lineTo(w - cutW, 0);
    shape.lineTo(w, cutH);
    shape.lineTo(w, h);
    shape.lineTo(0, h);
    shape.lineTo(0, cutH);
    shape.lineTo(cutW, 0);
  } else {
    shape.moveTo(0, 0);
    shape.lineTo(w, 0);
    shape.lineTo(w, h);
    shape.lineTo(0, h);
    shape.lineTo(0, 0);
  }

  return shape;
}

function ULDModel({ uld, viewMode }: { uld: ULD, viewMode: 'wireframe' | 'solid' | 'realistic' }) {
  const shape = useMemo(() => getUldShape(uld), [uld]);
  
  const w = uld.w / 100;
  const h = uld.h / 100;
  const d = uld.d / 100;

  if (uld.type === 'Pallet') {
    return (
      <group>
        <mesh position={[0, 0.025, 0]} receiveShadow>
          <boxGeometry args={[w, 0.05, d]} />
          {viewMode === 'wireframe' ? (
            <meshBasicMaterial color="#334155" wireframe />
          ) : viewMode === 'realistic' ? (
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
          ) : (
            <meshStandardMaterial color="#334155" />
          )}
        </mesh>
        <mesh position={[0, h / 2, 0]}>
          <boxGeometry args={[w, h, d]} />
          <meshBasicMaterial color="#94a3b8" wireframe transparent opacity={0.3} />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[-w / 2, 0, -d / 2]}>
      <mesh castShadow receiveShadow>
        <extrudeGeometry args={[shape, { depth: d, bevelEnabled: false }]} />
        {viewMode === 'wireframe' ? (
          <meshBasicMaterial color="#3b82f6" wireframe />
        ) : viewMode === 'realistic' ? (
          <meshStandardMaterial 
            color="#e2e8f0" 
            metalness={0.9} 
            roughness={0.1} 
            transparent 
            opacity={0.4} 
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        ) : (
          <meshStandardMaterial 
            color="#1e40af" 
            metalness={0.4} 
            roughness={0.5} 
            transparent 
            opacity={0.25} 
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        )}
        {viewMode !== 'wireframe' && <Edges color="#3b82f6" threshold={15} />}
      </mesh>
    </group>
  );
}

function CargoBox({ box, uld, viewMode }: { box: Box3D, uld: ULD, viewMode: 'wireframe' | 'solid' | 'realistic' }) {
  const w = box.w / 100;
  const h = box.h / 100;
  const d = box.d / 100;

  const posX = (box.x + box.w / 2 - uld.w / 2) / 100;
  const posY = (box.y + box.h / 2) / 100;
  const posZ = (box.z + box.d / 2 - uld.d / 2) / 100;

  const icons = [];
  if (box.fragile) icons.push('🍷');
  if (box.dgr) icons.push('⚠️');
  if (!box.stackable) icons.push('⛔');
  const iconStr = icons.join(' ');

  const isCylinder = box.shape === 'cylinder';
  const radius = Math.min(w, d) / 2;

  return (
    <mesh position={[posX, posY, posZ]} castShadow receiveShadow>
      {isCylinder ? (
        <cylinderGeometry args={[radius, radius, h, 32]} />
      ) : (
        <boxGeometry args={[w, h, d]} />
      )}
      <meshStandardMaterial 
        color={box.color} 
        roughness={viewMode === 'realistic' ? 0.2 : 0.6} 
        metalness={viewMode === 'realistic' ? 0.8 : 0.1} 
        wireframe={viewMode === 'wireframe'}
      />
      {!isCylinder && viewMode !== 'wireframe' && <Edges color="black" opacity={0.3} transparent />}
      
      {/* Front Label */}
      <Text 
        position={[0, iconStr ? h * 0.1 : 0, d / 2 + 0.001]} 
        fontSize={Math.min(w, h) * 0.2} 
        color="white" 
        anchorX="center" 
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor="black"
      >
        {box.label}
      </Text>
      {iconStr && (
        <Text 
          position={[0, -h * 0.15, d / 2 + 0.001]} 
          fontSize={Math.min(w, h) * 0.15} 
          color="white" 
          anchorX="center" 
          anchorY="middle"
        >
          {iconStr}
        </Text>
      )}
      
      {/* Top Label */}
      <Text 
        position={[0, h / 2 + 0.001, 0]} 
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={Math.min(w, d) * 0.2} 
        color="white" 
        anchorX="center" 
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor="black"
      >
        {box.label}
      </Text>
    </mesh>
  );
}

export function ThreeDUldVisualizer({ 
  boxes = [], 
  uld,
  viewMode = 'solid'
}: { 
  boxes?: Box3D[], 
  uld: ULD,
  viewMode?: 'wireframe' | 'solid' | 'realistic'
}) {
  return (
    <div className="w-full h-full min-h-[500px] bg-slate-900 rounded-xl overflow-hidden relative">
      <div className="absolute top-4 left-4 text-white/50 text-xs font-mono pointer-events-none z-10">
        <p>Drag to rotate, scroll to zoom</p>
        <p className="mt-2 text-indigo-400">ULD: {uld.name}</p>
        <p>Dim: {uld.w}x{uld.d}x{uld.h} cm</p>
        <p>Contour: {uld.contour}</p>
      </div>

      <Canvas
        camera={{ position: [4, 3, 4], fov: 50 }}
        shadows
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 8, 3]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[0, 4, 0]} intensity={0.5} />

        <OrbitControls 
          enableZoom 
          enablePan 
          maxPolarAngle={Math.PI / 2 - 0.05} 
          makeDefault
        />

        <Grid
          args={[10, 10]}
          cellSize={0.2}
          cellThickness={0.5}
          cellColor="#64748b"
          sectionSize={1}
          sectionThickness={1}
          sectionColor="#94a3b8"
          fadeDistance={20}
          fadeStrength={1}
        />

        <ULDModel uld={uld} viewMode={viewMode} />
        {boxes.map(b => (
          <CargoBox key={b.id} box={b} uld={uld} viewMode={viewMode} />
        ))}
      </Canvas>
    </div>
  );
}
