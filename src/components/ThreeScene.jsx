import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const smoothStep = (value) => value * value * (3 - 2 * value);

const sampleRange = (progress, start, end, from, to) => {
  const amount = smoothStep(THREE.MathUtils.clamp((progress - start) / (end - start), 0, 1));
  return THREE.MathUtils.lerp(from, to, amount);
};

const createConstellation = () => {
  const count = 42;
  const positions = new Float32Array(count * 3);
  const edges = [];
  let seed = 1927;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let index = 0; index < count; index += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 0.72 + random() * 1.48;
    positions[index * 3] = Math.cos(angle) * radius;
    positions[index * 3 + 1] = (random() - 0.5) * 4.6;
    positions[index * 3 + 2] = Math.sin(angle) * radius * 0.75;
  }

  for (let first = 0; first < count; first += 1) {
    for (let second = first + 1; second < count; second += 1) {
      const dx = positions[first * 3] - positions[second * 3];
      const dy = positions[first * 3 + 1] - positions[second * 3 + 1];
      const dz = positions[first * 3 + 2] - positions[second * 3 + 2];
      if (dx * dx + dy * dy + dz * dz < 1.38 * 1.38) {
        edges.push(
          positions[first * 3], positions[first * 3 + 1], positions[first * 3 + 2],
          positions[second * 3], positions[second * 3 + 1], positions[second * 3 + 2],
        );
      }
    }
  }

  return { positions, edges: new Float32Array(edges) };
};

const Constellation = () => {
  const network = useRef(null);
  const prefersReducedMotion = useRef(false);
  const { positions, edges } = useMemo(createConstellation, []);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => { prefersReducedMotion.current = motionPreference.matches; };
    updateMotionPreference();
    motionPreference.addEventListener('change', updateMotionPreference);
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useFrame((state) => {
    if (!network.current || prefersReducedMotion.current) return;
    const time = state.clock.elapsedTime;
    network.current.rotation.y = Math.sin(time * 0.13) * 0.12;
    network.current.rotation.x = Math.sin(time * 0.16) * 0.035;
  });

  return (
    <group ref={network}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.055} color="#a1d9e5" transparent opacity={0.78} sizeAttenuation depthWrite={false} />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[edges, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7ab9c8" transparent opacity={0.22} depthWrite={false} />
      </lineSegments>

      <mesh rotation={[0.32, 0.18, 0]}>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshBasicMaterial color="#a1d9e5" wireframe transparent opacity={0.46} depthWrite={false} />
      </mesh>
      <mesh rotation={[0.9, 0.25, 0.25]}>
        <torusGeometry args={[0.96, 0.012, 8, 88]} />
        <meshBasicMaterial color="#c0edf1" wireframe transparent opacity={0.54} depthWrite={false} />
      </mesh>
      <mesh rotation={[1.15, 0.55, -0.5]}>
        <torusGeometry args={[1.15, 0.008, 5, 88]} />
        <meshBasicMaterial color="#78bac8" wireframe transparent opacity={0.3} depthWrite={false} />
      </mesh>
    </group>
  );
};

const ScrollConstellation = () => {
  const group = useRef(null);
  const scrollProgress = useRef(0);
  const prefersReducedMotion = useRef(false);
  const { viewport } = useThree();

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = scrollable > 0 ? THREE.MathUtils.clamp(window.scrollY / scrollable, 0, 1) : 0;
    };
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => { prefersReducedMotion.current = motionPreference.matches; };

    updateProgress();
    updateMotionPreference();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    motionPreference.addEventListener('change', updateMotionPreference);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      motionPreference.removeEventListener('change', updateMotionPreference);
    };
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;

    const progress = scrollProgress.current;
    const sideShift = Math.min(3.2, viewport.width * 0.34);
    let targetX = sideShift;
    let targetY = 0;
    let targetZ = -1.2;

    if (progress > 0.2 && progress <= 0.45) {
      const amount = smoothStep((progress - 0.2) / 0.25);
      targetX = THREE.MathUtils.lerp(sideShift, -sideShift * 0.94, amount);
      targetY = 0.2 * amount;
      targetZ = THREE.MathUtils.lerp(-1.2, -0.8, amount);
    } else if (progress > 0.45 && progress <= 0.75) {
      const amount = smoothStep((progress - 0.45) / 0.3);
      targetX = THREE.MathUtils.lerp(-sideShift * 0.94, sideShift * 0.94, amount);
      targetY = THREE.MathUtils.lerp(0.2, -0.2, amount);
      targetZ = THREE.MathUtils.lerp(-0.8, 0.5, amount);
    } else if (progress > 0.75) {
      const amount = smoothStep((progress - 0.75) / 0.25);
      targetX = THREE.MathUtils.lerp(sideShift * 0.94, 0, amount);
      targetY = -1.2 * amount;
      targetZ = THREE.MathUtils.lerp(0.5, -1.5, amount);
    }

    const easing = 1 - Math.exp(-4.5 * delta);
    const floatOffset = prefersReducedMotion.current ? 0 : Math.sin(state.clock.elapsedTime * 0.55) * 0.07;
    const responsiveScale = viewport.width < 7 ? 0.74 : 0.92;
    const targetRotationX = prefersReducedMotion.current ? 0 : state.pointer.y * 0.14 + Math.sin(state.clock.elapsedTime * 0.28) * 0.06;
    const targetRotationY = progress * Math.PI * 1.5 + (prefersReducedMotion.current ? 0 : state.pointer.x * 0.2);

    group.current.position.x += (targetX - group.current.position.x) * easing;
    group.current.position.y += (targetY + floatOffset - group.current.position.y) * easing;
    group.current.position.z += (targetZ - group.current.position.z) * easing;
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, responsiveScale, easing));
    group.current.rotation.x += (targetRotationX - group.current.rotation.x) * easing;
    group.current.rotation.y += (targetRotationY - group.current.rotation.y) * easing;
  });

  return (
    <group ref={group} position={[0, 0, -1.2]}>
      <Constellation />
    </group>
  );
};

const ThreeScene = () => (
  <div className="three-scene-container" aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.4]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
      <ScrollConstellation />
    </Canvas>
  </div>
);

export default ThreeScene;
