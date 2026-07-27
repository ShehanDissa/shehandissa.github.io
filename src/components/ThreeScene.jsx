import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

// 3D UI Constellation & Floating Wireframe Node Network
const UIConstellationNetwork = ({ theme, primaryHex, secondaryHex, isWireframe }) => {
  const pointsRef = useRef();
  const linesRef = useRef();
  const shapesGroupRef = useRef();

  const primaryColor = useMemo(() => new THREE.Color(primaryHex), [primaryHex]);
  const secondaryColor = useMemo(() => new THREE.Color(secondaryHex), [secondaryHex]);

  // Generate 3D Constellation Nodes and Dynamic Interconnecting Line Segments
  const { nodePositions, linePositions, lineColors } = useMemo(() => {
    const nodeCount = 42;
    const positions = new Float32Array(nodeCount * 3);
    const linePos = [];
    const lineCols = [];

    // Generate random 3D node points in space
    for (let i = 0; i < nodeCount; i++) {
      const radius = 2.5 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 12.0;

      positions[i * 3] = radius * Math.cos(theta);
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = radius * Math.sin(theta);
    }

    // Connect nodes with line segments if within threshold distance
    const maxDistance = 3.0;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < maxDistance) {
          linePos.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          );

          const col = Math.random() > 0.5 ? primaryColor : secondaryColor;
          lineCols.push(col.r, col.g, col.b, col.r, col.g, col.b);
        }
      }
    }

    return {
      nodePositions: positions,
      linePositions: new Float32Array(linePos),
      lineColors: new Float32Array(lineCols),
    };
  }, [primaryColor, secondaryColor]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.03;
      pointsRef.current.rotation.x = Math.sin(t * 0.02) * 0.04;
    }

    if (linesRef.current) {
      linesRef.current.rotation.y = t * 0.03;
      linesRef.current.rotation.x = Math.sin(t * 0.02) * 0.04;
    }

    if (shapesGroupRef.current) {
      shapesGroupRef.current.rotation.y = -t * 0.02;
    }
  });

  return (
    <group>
      {/* 3D Glowing Constellation Node Points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          color={primaryHex}
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Interconnecting Wireframe Constellation Lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Floating Geometric UI Wireframe Nodes (Cubes, Octahedrons, Torus Rings) */}
      <group ref={shapesGroupRef}>
        {/* Node 1: Floating Wireframe Cube */}
        <mesh position={[2.2, 0.8, -0.5]} rotation={[0.4, 0.6, 0]}>
          <boxGeometry args={[0.7, 0.7, 0.7]} />
          <meshStandardMaterial color={primaryHex} emissive={primaryHex} emissiveIntensity={0.8} wireframe />
        </mesh>

        {/* Node 2: Floating Octahedron */}
        <mesh position={[-2.4, -0.6, 0.4]} rotation={[0.2, -0.5, 0.3]}>
          <octahedronGeometry args={[0.5]} />
          <meshStandardMaterial color={secondaryHex} emissive={secondaryHex} emissiveIntensity={0.8} wireframe />
        </mesh>

        {/* Node 3: Torus Ring */}
        <mesh position={[1.8, -1.8, 0.6]} rotation={[1.2, 0.2, 0]}>
          <torusGeometry args={[0.5, 0.06, 16, 32]} />
          <meshStandardMaterial color={primaryHex} emissive={primaryHex} emissiveIntensity={0.6} wireframe />
        </mesh>

        {/* Node 4: Wireframe UI Glass Panel */}
        <mesh position={[-1.6, 1.8, -0.8]} rotation={[-0.3, 0.4, 0]}>
          <planeGeometry args={[1.0, 0.7]} />
          <meshStandardMaterial color={secondaryHex} transparent opacity={0.3} wireframe />
        </mesh>
      </group>
    </group>
  );
};

// 3D Controller Handling Top-to-Bottom Scroll Flow & Mouse Parallax
const UIConstellationScene = ({ theme, activeColorTheme, isWireframe, isInteractiveMode }) => {
  const groupRef = useRef();
  const scrollY = useRef(0);

  const primaryHex = activeColorTheme?.hex || (theme === 'dark' ? '#8b5cf6' : '#6d28d9');
  const secondaryHex = activeColorTheme?.secondaryHex || (theme === 'dark' ? '#06b6d4' : '#0891b2');

  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const docHeight = document.documentElement.scrollHeight - window.innerHeight || 1;
    const scrollRatio = Math.min(Math.max(scrollY.current / docHeight, 0), 1);

    if (groupRef.current && !isInteractiveMode) {
      // SMOOTH LERP ALONG SCROLL TRAJECTORY (SHIFTED TO SIDE IN HERO TO NEVER OBSCURIE PORTRAIT PHOTO)
      let targetX = 3.2;
      let targetY = 0;
      let targetZ = -1.2;
      let targetRotX = state.pointer.y * 0.15 + Math.sin(t * 0.3) * 0.04;
      let targetRotY = state.pointer.x * 0.2 + (scrollRatio * Math.PI * 1.5);

      if (scrollRatio > 0.2 && scrollRatio <= 0.45) {
        const factor = (scrollRatio - 0.2) / 0.25;
        targetX = 3.2 * (1 - factor) + (-3.0 * factor);
        targetY = 0.2 * factor;
        targetZ = -0.8 * factor;
      } else if (scrollRatio > 0.45 && scrollRatio <= 0.75) {
        const factor = (scrollRatio - 0.45) / 0.3;
        targetX = -3.0 * (1 - factor) + (3.0 * factor);
        targetY = -0.2 * factor;
        targetZ = -0.8 * (1 - factor) + (0.5 * factor);
      } else if (scrollRatio > 0.75) {
        const factor = (scrollRatio - 0.75) / 0.25;
        targetX = 3.0 * (1 - factor) + (0 * factor);
        targetY = -1.2 * factor;
        targetZ = -1.5 * factor;
      }

      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.06;
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.06;
      groupRef.current.position.z += (targetZ - groupRef.current.position.z) * 0.06;

      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.06;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.06;
    }
  });

  return (
    <group ref={groupRef} position={[3.2, 0, -1.2]} scale={[1.1, 1.1, 1.1]}>
      <UIConstellationNetwork
        theme={theme}
        primaryHex={primaryHex}
        secondaryHex={secondaryHex}
        isWireframe={isWireframe}
      />
    </group>
  );
};

const ThreeScene = ({
  theme = 'dark',
  activeColorTheme,
  isWireframe = false,
  isInteractiveMode = false,
}) => {
  const primaryHex = activeColorTheme?.hex || (theme === 'dark' ? '#8b5cf6' : '#6d28d9');
  const secondaryHex = activeColorTheme?.secondaryHex || (theme === 'dark' ? '#06b6d4' : '#0891b2');

  return (
    <div className="three-canvas-wrapper" style={{ width: '100vw', height: '100vh' }}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.95} />

        <directionalLight position={[5, 8, 5]} intensity={2.2} color={primaryHex} />
        <pointLight position={[-5, -4, -2]} intensity={1.8} color={secondaryHex} />

        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.2}>
          <UIConstellationScene
            theme={theme}
            activeColorTheme={activeColorTheme}
            isWireframe={isWireframe}
            isInteractiveMode={isInteractiveMode}
          />
        </Float>

        {isInteractiveMode && (
          <OrbitControls enableZoom={true} enablePan={true} rotateSpeed={0.8} dampingFactor={0.05} />
        )}
      </Canvas>
    </div>
  );
};

export default ThreeScene;
