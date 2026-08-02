"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import ThreeGlobe from "three-globe";
import * as THREE from "three";
import React, { Component, ReactNode } from "react";

class ErrorBoundary extends Component<{children: ReactNode, fallback: ReactNode}, {hasError: boolean}> {
  constructor(props: {children: ReactNode, fallback: ReactNode}) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: any) { console.error("WebGL Error:", error); }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// Generate random points for the globe to look like data nodes
const N = 300;
const gData = [...Array(N).keys()].map(() => ({
  lat: (Math.random() - 0.5) * 180,
  lng: (Math.random() - 0.5) * 360,
  size: Math.random() * 0.5 + 0.1,
  color: Math.random() > 0.9 ? "#D92525" : "#0055A4", // Sealing Wax red or UN Cobalt
}));

// Arcs to simulate data transmission or flight paths
const A = 20;
const arcsData = [...Array(A).keys()].map(() => ({
  startLat: (Math.random() - 0.5) * 180,
  startLng: (Math.random() - 0.5) * 360,
  endLat: (Math.random() - 0.5) * 180,
  endLng: (Math.random() - 0.5) * 360,
  color: "#0055A4",
}));

function GlobeInstance() {
  const globeRef = useRef<THREE.Group>(null);
  
  useEffect(() => {
    if (!globeRef.current) return;
    
    // Clear any existing children to prevent duplication on HMR
    while(globeRef.current.children.length > 0){ 
        globeRef.current.remove(globeRef.current.children[0]); 
    }

    const Globe = new ThreeGlobe()
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-water.png')
      // Custom wireframe material
      .globeMaterial(new THREE.MeshPhongMaterial({
        color: "#0A1128", // Dossier Ink
        emissive: "#0A1128",
        emissiveIntensity: 0.1,
        transparent: true,
        opacity: 0.8,
        wireframe: true,
      }))
      .pointsData(gData)
      .pointAltitude('size')
      .pointColor('color')
      .arcsData(arcsData)
      .arcColor('color')
      .arcDashLength(0.4)
      .arcDashGap(4)
      .arcDashInitialGap(() => Math.random() * 5)
      .arcDashAnimateTime(2000);

    globeRef.current.add(Globe);
  }, []);

  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.1; // Slow rotation
    }
  });

  return (
    <group ref={globeRef} scale={[0.8, 0.8, 0.8]} />
  );
}

export function TacticalGlobe() {
  return (
    <div className="w-full h-full relative cursor-crosshair">
      <ErrorBoundary fallback={<div className="w-full h-full flex items-center justify-center text-xs tracking-widest uppercase text-slate-500/50">Globe visual unavailable</div>}>
        <Canvas camera={{ position: [0, 0, 250], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
          <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#0055A4" />
          <GlobeInstance />
          <OrbitControls 
            enablePan={false} 
            enableZoom={false} 
            minPolarAngle={Math.PI / 2.5} 
            maxPolarAngle={Math.PI / 1.5} 
            autoRotate={false}
          />
        </Canvas>
      </ErrorBoundary>
      {/* Decorative Dossier Elements overlaying the globe */}
      <div className="absolute top-4 left-4 font-mono text-[10px] text-black dark:text-white/50 uppercase tracking-widest pointer-events-none">
        [SYS.NAV.ONLINE]
        <br />
        LAT: 21.2514° N
        <br />
        LNG: 81.6296° E
      </div>
      <div className="absolute bottom-4 right-4 font-mono text-[10px] text-black dark:text-white/50 uppercase tracking-widest text-right pointer-events-none flex flex-col items-end">
        <div className="w-16 h-[1px] bg-black dark:bg-white/30 mb-2"></div>
        ACTIVE_TRACKING_MODE
      </div>
      {/* Crosshair Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20">
        <div className="w-12 h-[1px] bg-black dark:bg-white"></div>
        <div className="h-12 w-[1px] bg-black dark:bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      </div>
    </div>
  );
}
