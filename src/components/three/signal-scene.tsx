"use client";

/**
 * RxLogix hero canvas — sculptural safety-signal network.
 * three + @react-three/fiber + @react-three/drei. A quiet molecular node
 * lattice with one validated signal path in Precision Cyan and a traveler
 * pulse; Verified Teal marks audited nodes. Deliberately restrained — this
 * is a clinical instrument, not a screensaver.
 */

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";

/* Deterministic PRNG so the sculpture renders identically on every load. */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Network = {
  nodes: THREE.Vector3[];
  edges: [number, number][];
  path: number[];
  pathCurve: THREE.CatmullRomCurve3;
};

function buildNetwork(): Network {
  const rand = mulberry32(20261);
  const NODE_COUNT = 46;

  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    // Points on a fuzzy spherical shell for a sculptural cluster.
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const r = 1.15 + rand() * 0.85;
    nodes.push(
      new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta) * 0.78,
        r * Math.cos(phi),
      ),
    );
  }

  // Connect each node to its two nearest neighbours (deduped).
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    const dists = nodes
      .map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter(({ j }) => j !== i)
      .sort((x, y) => x.d - y.d)
      .slice(0, 2);
    for (const { j } of dists) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([i, j]);
      }
    }
  });

  // Signal path: walk the 6 nodes furthest from center along a smooth arc.
  const byRadius = nodes
    .map((_, i) => i)
    .sort((a, b) => nodes[b].length() - nodes[a].length());
  const path = [byRadius[3], byRadius[8], byRadius[1], byRadius[5], byRadius[11], byRadius[2]];
  const pathCurve = new THREE.CatmullRomCurve3(
    path.map((i) => nodes[i]),
    false,
    "catmullrom",
    0.6,
  );

  return { nodes, edges, path, pathCurve };
}

function NetworkGeometry({ reduced }: { reduced: boolean }) {
  const net = useMemo(() => buildNetwork(), []);
  const group = useRef<THREE.Group>(null);
  const traveler = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reduced) return;
    if (group.current) {
      group.current.rotation.y += delta * 0.07;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
    }
    if (traveler.current || halo.current) {
      const t = (state.clock.elapsedTime * 0.08) % 1;
      const p = net.pathCurve.getPointAt(t);
      traveler.current?.position.copy(p);
      if (halo.current) {
        halo.current.position.copy(p);
        const s = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.22;
        halo.current.scale.setScalar(s);
      }
    }
  });

  const pathSet = new Set(net.path);
  const pathEdges = new Set(
    net.path
      .slice(0, -1)
      .map((a, i) => {
        const b = net.path[i + 1];
        return a < b ? `${a}-${b}` : `${b}-${a}`;
      }),
  );

  return (
    <group ref={group} scale={0.94} position={[0, 0.12, 0]}>
      {net.nodes.map((p, i) => {
        const onPath = pathSet.has(i);
        return (
          <mesh key={`n${i}`} position={p}>
            <sphereGeometry args={[onPath ? 0.052 : 0.028, 20, 20]} />
            <meshStandardMaterial
              color={onPath ? "#38bdf8" : "#3f5474"}
              emissive={onPath ? "#38bdf8" : "#1b2942"}
              emissiveIntensity={onPath ? 1.5 : 0.4}
              roughness={0.35}
              metalness={0.1}
            />
          </mesh>
        );
      })}

      {net.edges.map(([a, b], i) => {
        const onPath = pathEdges.has(`${Math.min(a, b)}-${Math.max(a, b)}`);
        return (
          <Line
            key={`e${i}`}
            points={[net.nodes[a], net.nodes[b]]}
            color={onPath ? "#38bdf8" : "#2a3b5c"}
            lineWidth={onPath ? 1.4 : 0.7}
            transparent
            opacity={onPath ? 0.85 : 0.32}
          />
        );
      })}

      {/* Audited terminal node — Verified Teal. */}
      <mesh position={net.nodes[net.path[net.path.length - 1]]}>
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshStandardMaterial
          color="#2dd4bf"
          emissive="#2dd4bf"
          emissiveIntensity={1.8}
          roughness={0.3}
        />
      </mesh>
      <mesh position={net.nodes[net.path[net.path.length - 1]]}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshBasicMaterial color="#2dd4bf" transparent opacity={0.14} />
      </mesh>

      {/* Traveler pulse along the signal path. */}
      <mesh ref={traveler}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#bfe9ff" />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

export default function SignalScene({ reduced = false }: { reduced?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0.16, 4.3], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      aria-hidden="true"
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} color="#dff2ff" />
      <pointLight position={[-4, -2, -3]} intensity={6} color="#38bdf8" distance={9} />
      <Float speed={reduced ? 0 : 1.1} rotationIntensity={reduced ? 0 : 0.25} floatIntensity={reduced ? 0 : 0.6}>
        <NetworkGeometry reduced={reduced} />
      </Float>
    </Canvas>
  );
}
