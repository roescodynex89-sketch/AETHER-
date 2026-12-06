"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useScroll } from "motion/react";
import {
  Component,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function subscribeNoop(): () => void {
  return () => {};
}

function getWebGLSupport(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function getServerWebGLSupport(): boolean {
  return false;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Graceful fallback handled via state without crashing page content
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface NodeSeed {
  position: THREE.Vector3;
  color: string;
  size: number;
}

function buildNodes(count: number): NodeSeed[] {
  const result: NodeSeed[] = [];
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = i % 3 === 0 ? 2.75 : i % 2 === 0 ? 2.0 : 1.35;
    result.push({
      position: new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      ),
      color: i % 3 === 0 ? "#63E6D2" : "#8B9DFF",
      size: i % 4 === 0 ? 0.048 : 0.032,
    });
  }
  return result;
}

function SpatialRig({ reducedMotion }: { reducedMotion: boolean }) {
  const { scrollYProgress } = useScroll();
  const { size } = useThree();
  const isMobile = size.width < 768;

  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const currentProgress = useRef(0);
  const idleAngle = useRef(reducedMotion ? 0.2 : 0);

  const nodeCount = isMobile ? 14 : 28;
  const nodes = useMemo(() => buildNodes(nodeCount), [nodeCount]);

  const linesGeometry = useMemo(() => {
    const threshold = isMobile ? 1.55 : 1.95;
    const positions: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].position.distanceTo(nodes[j].position) < threshold) {
          positions.push(
            nodes[i].position.x,
            nodes[i].position.y,
            nodes[i].position.z,
            nodes[j].position.x,
            nodes[j].position.y,
            nodes[j].position.z
          );
        }
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    return geometry;
  }, [nodes, isMobile]);

  useEffect(() => {
    return () => {
      linesGeometry.dispose();
    };
  }, [linesGeometry]);

  useFrame((_state, delta) => {
    if (typeof document !== "undefined" && document.hidden) {
      return;
    }

    const target = reducedMotion ? 0 : scrollYProgress.get();

    if (!reducedMotion) {
      const damping = Math.min(1, delta * 3.8);
      currentProgress.current += (target - currentProgress.current) * damping;
      idleAngle.current += delta * (isMobile ? 0.08 : 0.13);
    } else {
      currentProgress.current = 0;
      idleAngle.current = 0.2;
    }

    const p = currentProgress.current;

    if (rootRef.current) {
      rootRef.current.rotation.x = 0.28 + p * 1.45;
      rootRef.current.rotation.y = idleAngle.current + p * 2.6;
      rootRef.current.rotation.z = p * 0.55;
      rootRef.current.position.x = isMobile ? 0.25 : 1.65 - p * 1.1;
      rootRef.current.position.y = isMobile
        ? 0.45
        : 0.1 + Math.sin(p * Math.PI) * 0.22;
      rootRef.current.position.z = (isMobile ? -1.4 : 0) + p * 1.0;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = 0.95 + p * 0.35;
      ring1Ref.current.rotation.y = 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -0.65 + p * 0.7;
      ring2Ref.current.rotation.y = 0.85;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = 0.35 + p * 1.05;
      ring3Ref.current.rotation.y = -0.75;
    }
  });

  return (
    <group
      ref={rootRef}
      position={[isMobile ? 0.25 : 1.65, isMobile ? 0.45 : 0.1, isMobile ? -1.4 : 0]}
    >
      {/* Metallic Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[0.95, 0.35, 0]}>
        <torusGeometry args={[2.9, 0.012, 16, 96]} />
        <meshBasicMaterial color="#8B9DFF" transparent opacity={0.34} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-0.65, 0.85, 0]}>
        <torusGeometry args={[2.2, 0.012, 16, 84]} />
        <meshBasicMaterial color="#63E6D2" transparent opacity={0.28} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[0.35, -0.75, 0]}>
        <torusGeometry args={[1.55, 0.01, 16, 72]} />
        <meshBasicMaterial color="#F5F7FA" transparent opacity={0.18} />
      </mesh>

      {/* Frosted-Glass Orbital Discs */}
      <mesh position={[-0.9, 0.5, -0.4]} rotation={[0.25, -0.3, 0]}>
        <circleGeometry args={[0.96, 48]} />
        <meshBasicMaterial
          color="#151B27"
          transparent
          opacity={0.45}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[-0.9, 0.5, -0.4]} rotation={[0.25, -0.3, 0]}>
        <ringGeometry args={[0.95, 0.965, 48]} />
        <meshBasicMaterial
          color="#8B9DFF"
          transparent
          opacity={0.28}
          side={THREE.DoubleSide}
        />
      </mesh>

      {!isMobile ? (
        <>
          <mesh position={[1.1, -0.7, 0.6]} rotation={[-0.2, 0.35, 0]}>
            <circleGeometry args={[0.68, 48]} />
            <meshBasicMaterial
              color="#141A33"
              transparent
              opacity={0.42}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[1.1, -0.7, 0.6]} rotation={[-0.2, 0.35, 0]}>
            <ringGeometry args={[0.67, 0.685, 48]} />
            <meshBasicMaterial
              color="#63E6D2"
              transparent
              opacity={0.28}
              side={THREE.DoubleSide}
            />
          </mesh>
        </>
      ) : null}

      {/* Connected Intelligence Nodes */}
      <lineSegments geometry={linesGeometry}>
        <lineBasicMaterial color="#8B9DFF" transparent opacity={0.16} />
      </lineSegments>

      {nodes.map((node, index) => (
        <mesh key={index} position={node.position}>
          <sphereGeometry args={[node.size, 10, 10]} />
          <meshBasicMaterial color={node.color} />
        </mesh>
      ))}
    </group>
  );
}

function StaticAtmosphereBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle at 70% 45%, rgba(20, 26, 51, 0.34) 0%, rgba(8, 10, 16, 0) 58%)",
      }}
    />
  );
}

export function SpatialBackground() {
  const prefersReduced = usePrefersReducedMotion();
  const hasWebGL = useSyncExternalStore(
    subscribeNoop,
    getWebGLSupport,
    getServerWebGLSupport
  );
  const [contextLost, setContextLost] = useState(false);

  return (
    <div
      id="aether-3d-stage"
      data-aether-motion="3d-camera-scroll"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <StaticAtmosphereBackdrop />
      {hasWebGL && !contextLost ? (
        <CanvasErrorBoundary fallback={null}>
          <Canvas
            dpr={[1, 2]}
            frameloop={prefersReduced ? "demand" : "always"}
            camera={{ position: [0, 0, 6.8], fov: 45, near: 0.1, far: 50 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener("webglcontextlost", (event) => {
                event.preventDefault();
                setContextLost(true);
              });
            }}
          >
            <SpatialRig reducedMotion={prefersReduced} />
          </Canvas>
        </CanvasErrorBoundary>
      ) : null}
    </div>
  );
}
