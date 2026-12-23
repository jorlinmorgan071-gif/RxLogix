"use client";

/**
 * RxLogix hero canvas — sculptural safety-signal network.
 * three + @react-three/fiber.
 *
 * PERFORMANCE CONTRACT (the 60fps rewrite):
 * - ONE InstancedMesh for all 46 nodes (single draw call) with per-instance
 *   matrix + color; sphere geometry at 12 segments.
 * - ONE merged LineSegments for the whole lattice (vertex colors split the
 *   signal path from the dim lattice) — was ~80 draw calls.
 * - Lights added imperatively in onCreated (no react overhead per frame).
 * - dpr clamped to [1, 1.5]; antialias off (invisible at hero size);
 *   frameloop "demand" under reduced motion.
 * - No drei <Float>: the group's slow rotation carries the motion.
 */

import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";

/* Deterministic PRNG so the sculpture renders identically on every load. */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const NODE_COUNT = 46;
/* byRadius indices — kept from the original build for visual parity. */
const SIGNAL_PATH = [3, 8, 1, 5, 11, 2] as const;

type Network = {
  nodes: THREE.Vector3[];
  edges: [number, number][];
  pathSet: Set<number>;
  pathEdges: Set<string>;
  pathCurve: THREE.CatmullRomCurve3;
};

function buildNetwork(): Network {
  const rand = mulberry32(20261);
  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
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

  const pathSet = new Set<number>(SIGNAL_PATH);
  const pathEdges = new Set<string>(
    SIGNAL_PATH.slice(0, -1).map((a, i) => {
      const b = SIGNAL_PATH[i + 1];
      return a < b ? `${a}-${b}` : `${b}-${a}`;
    }),
  );
  const pathCurve = new THREE.CatmullRomCurve3(
    SIGNAL_PATH.map((i) => nodes[i]),
    false,
    "catmullrom",
    0.6,
  );

  return { nodes, edges, pathSet, pathEdges, pathCurve };
}

function NetworkScene({ net, reduced }: { net: Network; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const traveler = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const nodesMesh = useRef<THREE.InstancedMesh>(null);
  const lastNode = SIGNAL_PATH[SIGNAL_PATH.length - 1];

  /* Per-instance data — plain color on dim nodes, emissive cyan on the
     signal path (emissive is a uniform; path nodes get a brighter diffuse
     and slightly larger scale via matrix). */
  const instances = useMemo(() => {
    const matrices: THREE.Matrix4[] = [];
    const colors: THREE.Color[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const onPath = net.pathSet.has(i);
      const s = onPath ? 1.9 : 1;
      matrices.push(
        new THREE.Matrix4().compose(
          net.nodes[i],
          new THREE.Quaternion(),
          new THREE.Vector3(s, s, s),
        ),
      );
      colors.push(new THREE.Color(onPath ? "#7dd3fc" : "#3f5474"));
    }
    return { matrices, colors };
  }, [net]);

  /* Sync instance buffers once, after the mesh mounts — imperative, no
     re-render, no per-frame cost. */
  useLayoutEffect(() => {
    const mesh = nodesMesh.current;
    if (!mesh) return;
    for (let i = 0; i < instances.matrices.length; i++) {
      mesh.setMatrixAt(i, instances.matrices[i]);
      mesh.setColorAt(i, instances.colors[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [instances]);

  /* Whole lattice merged into one geometry; the signal path rides in the
     vertex colors at full brightness, dim edges at 45%. */
  const lattice = useMemo(() => {
    const positions: number[] = [];
    const vertexColors: number[] = [];
    const dim = new THREE.Color("#2a3b5c").multiplyScalar(0.45);
    const hot = new THREE.Color("#38bdf8");
    for (const [a, b] of net.edges) {
      const onPath = net.pathEdges.has(`${Math.min(a, b)}-${Math.max(a, b)}`);
      const c = onPath ? hot : dim;
      positions.push(
        net.nodes[a].x, net.nodes[a].y, net.nodes[a].z,
        net.nodes[b].x, net.nodes[b].y, net.nodes[b].z,
      );
      vertexColors.push(c.r, c.g, c.b, c.r, c.g, c.b);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(vertexColors, 3));
    return g;
  }, [net]);

  useFrame((state, delta) => {
    if (reduced) return;
    if (group.current) {
      group.current.rotation.y += delta * 0.07;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
    }
    if (traveler.current && halo.current) {
      const t = (state.clock.elapsedTime * 0.08) % 1;
      const p = net.pathCurve.getPointAt(t);
      traveler.current.position.copy(p);
      halo.current.position.copy(p);
      halo.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.22);
    }
  });

  return (
    <group ref={group} scale={0.94} position={[0, 0.12, 0]}>
      <instancedMesh
        ref={nodesMesh}
        args={[undefined, undefined, NODE_COUNT]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.028, 12, 12]} />
        <meshStandardMaterial roughness={0.35} metalness={0.1} />
      </instancedMesh>

      <lineSegments geometry={lattice}>
        <lineBasicMaterial vertexColors transparent opacity={0.5} />
      </lineSegments>

      {/* Audited terminal node — Verified Teal. */}
      <mesh position={net.nodes[lastNode]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshStandardMaterial
          color="#2dd4bf"
          emissive="#2dd4bf"
          emissiveIntensity={1.8}
          roughness={0.3}
        />
      </mesh>
      <mesh position={net.nodes[lastNode]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshBasicMaterial color="#2dd4bf" transparent opacity={0.14} />
      </mesh>

      {/* Traveler pulse along the signal path. */}
      <mesh ref={traveler}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#bfe9ff" />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

export default function SignalScene({ reduced = false }: { reduced?: boolean }) {
  const net = useMemo(() => buildNetwork(), []);

  return (
    <Canvas
      camera={{ position: [0, 0.16, 4.3], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      aria-hidden="true"
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} color="#dff2ff" />
      <pointLight position={[-4, -2, -3]} intensity={6} color="#38bdf8" distance={9} />
      <NetworkScene net={net} reduced={reduced} />
    </Canvas>
  );
}
