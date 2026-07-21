import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

// Interactive Laptop and Floating UI elements group
const LaptopGroup = ({ theme }) => {
  const groupRef = useRef();
  const lidRef = useRef();
  const screenGlowRef = useRef();
  
  // Floating cards refs
  const card1Ref = useRef();
  const card2Ref = useRef();

  // Card internal refs for morphing (Low-fi wireframe -> High-fi mockup)
  const card1CircleRef = useRef();
  const card1CircleMaterialRef = useRef();
  const card1LineRef = useRef();

  // Particle Refs for Figma-to-code connection flow
  const particle1Ref = useRef();
  const particle2Ref = useRef();

  // Scroll tracking position
  const scrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Normalized scroll progress
    const scrollRatio = Math.min(Math.max(scrollY.current / window.innerHeight, 0), 1.0);
    
    // 1. Laptop Base Position & Rotation Shifts
    if (groupRef.current) {
      // Moves left and slightly down to sit nicely under text
      const targetX = -1.6 * scrollRatio;
      const targetY = -0.2 - 0.4 * scrollRatio + Math.sin(t) * 0.05;
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.1;
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.1;

      // Spins more to show side/back visual profile
      const targetRotY = (Math.sin(t * 0.5) * 0.05) + (state.pointer.x * 0.2) + (scrollRatio * Math.PI * 0.4);
      const targetRotX = (Math.cos(t * 0.5) * 0.03) + (-state.pointer.y * 0.1) - (scrollRatio * 0.15);
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.1;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.1;
    }

    // 2. Laptop Lid Closing Animation (only starts after scrollRatio > 0.7, closes flat)
    if (lidRef.current) {
      let targetLidX = -0.2;
      if (scrollRatio > 0.7) {
        const lidFactor = (scrollRatio - 0.7) / 0.3; // scales 0 to 1
        targetLidX = -0.2 - (lidFactor * 1.42); // closed is flat on keyboard
      }
      lidRef.current.rotation.x += (targetLidX - lidRef.current.rotation.x) * 0.15;
    }

    // Dynamic color shifting for the glowing screen display (changes from purple to teal on Snap!)
    if (screenGlowRef.current) {
      const isSnapped = scrollRatio > 0.75;
      screenGlowRef.current.color.set(isSnapped ? '#0d9488' : (theme === 'dark' ? '#120c1f' : '#f1f5f9'));
      screenGlowRef.current.emissive.set(isSnapped ? '#14b8a6' : (theme === 'dark' ? '#8b5cf6' : '#6d28d9'));
      screenGlowRef.current.emissiveIntensity = 1.0 + Math.sin(t * 2) * 0.2 + (isSnapped ? 0.5 : 0);
    }

    // 3. Card 1 (Left Card) Scroll Animation: Floating -> Snapping inside Screen Group
    if (card1Ref.current) {
      const c1StartX = -2.0;
      const c1StartY = 1.2;
      const c1StartZ = 1.0;
      
      const c1EndX = -0.72;
      const c1EndY = 1.0;
      const c1EndZ = 0.025; // Snaps onto screen display face

      const c1TargetX = c1StartX * (1 - scrollRatio) + c1EndX * scrollRatio;
      const c1TargetY = c1StartY * (1 - scrollRatio) + c1EndY * scrollRatio + Math.sin(t * 1.5) * 0.12 * (1 - scrollRatio);
      const c1TargetZ = c1StartZ * (1 - scrollRatio) + c1EndZ * scrollRatio;

      card1Ref.current.position.x += (c1TargetX - card1Ref.current.position.x) * 0.1;
      card1Ref.current.position.y += (c1TargetY - card1Ref.current.position.y) * 0.1;
      card1Ref.current.position.z += (c1TargetZ - card1Ref.current.position.z) * 0.1;

      // Local rotations align flat with screen [0, 0, 0]
      const c1TargetRotX = 0;
      const c1TargetRotY = 0.3 * (1 - scrollRatio);
      const c1TargetRotZ = 0;
      card1Ref.current.rotation.x += (c1TargetRotX - card1Ref.current.rotation.x) * 0.1;
      card1Ref.current.rotation.y += (c1TargetRotY - card1Ref.current.rotation.y) * 0.1;
      card1Ref.current.rotation.z += (c1TargetRotZ - card1Ref.current.rotation.z) * 0.1;
    }

    // 4. Card 2 (Right Card) Scroll Animation: Floating -> Snapping inside Screen Group
    if (card2Ref.current) {
      const c2StartX = 2.0;
      const c2StartY = 0.2;
      const c2StartZ = 1.2;

      const c2EndX = 0.72;
      const c2EndY = 1.0;
      const c2EndZ = 0.025; // Snaps onto screen display face

      const c2TargetX = c2StartX * (1 - scrollRatio) + c2EndX * scrollRatio;
      const c2TargetY = c2StartY * (1 - scrollRatio) + c2EndY * scrollRatio + Math.cos(t * 1.2) * 0.1 * (1 - scrollRatio);
      const c2TargetZ = c2StartZ * (1 - scrollRatio) + c2EndZ * scrollRatio;

      card2Ref.current.position.x += (c2TargetX - card2Ref.current.position.x) * 0.1;
      card2Ref.current.position.y += (c2TargetY - card2Ref.current.position.y) * 0.1;
      card2Ref.current.position.z += (c2TargetZ - card2Ref.current.position.z) * 0.1;

      const c2TargetRotX = 0;
      const c2TargetRotY = -0.3 * (1 - scrollRatio);
      const c2TargetRotZ = 0;
      card2Ref.current.rotation.x += (c2TargetRotX - card2Ref.current.rotation.x) * 0.1;
      card2Ref.current.rotation.y += (c2TargetRotY - card2Ref.current.rotation.y) * 0.1;
      card2Ref.current.rotation.z += (c2TargetRotZ - card2Ref.current.rotation.z) * 0.1;
    }

    // 5. Morphing Internals: Wireframe elements inside Card 1 grow and change colors (Low-fi -> High-fi)
    if (card1CircleRef.current) {
      const targetScale = 1.0 + scrollRatio * 0.4;
      card1CircleRef.current.scale.setScalar(targetScale);
    }
    if (card1CircleMaterialRef.current) {
      if (scrollRatio > 0.5) {
        card1CircleMaterialRef.current.color.set('#f59e0b'); // amber active profile
      } else {
        card1CircleMaterialRef.current.color.set(theme === 'dark' ? '#8b5cf6' : '#6d28d9'); // default primary
      }
    }
    if (card1LineRef.current) {
      card1LineRef.current.scale.x = 1.0 + scrollRatio * 0.7; // extend line width
    }

    // 6. Connective Particle flows: Particles travel from cards into screen bezel
    if (particle1Ref.current && card1Ref.current) {
      const loopFactor = (t * 0.45) % 1.0;
      const startPos = card1Ref.current.position;
      const endPos = { x: 0, y: 1.0, z: 0.02 };
      
      particle1Ref.current.position.x = startPos.x * (1 - loopFactor) + endPos.x * loopFactor;
      particle1Ref.current.position.y = startPos.y * (1 - loopFactor) + endPos.y * loopFactor;
      particle1Ref.current.position.z = startPos.z * (1 - loopFactor) + endPos.z * loopFactor;
      
      particle1Ref.current.scale.setScalar((1 - scrollRatio) * 0.8 * (Math.sin(t * 12) * 0.2 + 0.8));
    }
    if (particle2Ref.current && card2Ref.current) {
      const loopFactor = ((t + 0.5) * 0.45) % 1.0;
      const startPos = card2Ref.current.position;
      const endPos = { x: 0, y: 1.0, z: 0.02 };

      particle2Ref.current.position.x = startPos.x * (1 - loopFactor) + endPos.x * loopFactor;
      particle2Ref.current.position.y = startPos.y * (1 - loopFactor) + endPos.y * loopFactor;
      particle2Ref.current.position.z = startPos.z * (1 - loopFactor) + endPos.z * loopFactor;

      particle2Ref.current.scale.setScalar((1 - scrollRatio) * 0.8 * (Math.cos(t * 12) * 0.2 + 0.8));
    }
  });

  // Theme-aware colors
  const primaryGlow = theme === 'dark' ? '#8b5cf6' : '#6d28d9';
  const secondaryGlow = theme === 'dark' ? '#06b6d4' : '#0891b2';
  const baseColor = theme === 'dark' ? '#2e3039' : '#e2e8f0';
  const keyboardColor = theme === 'dark' ? '#1a1b20' : '#cbd5e1';

  return (
    <group ref={groupRef} position={[0, -0.25, 0]} scale={[1.35, 1.35, 1.35]}>
      {/* LAPTOP BASE */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[3.2, 0.1, 2.2]} />
        <meshStandardMaterial color={baseColor} roughness={0.3} metalness={0.7} />
      </mesh>
      
      {/* Keyboard Area */}
      <mesh position={[0, 0.01, 0.1]}>
        <boxGeometry args={[2.8, 0.02, 1.2]} />
        <meshStandardMaterial color={keyboardColor} roughness={0.8} />
      </mesh>

      {/* Screen Hinge */}
      <mesh position={[0, 0.05, -1.05]}>
        <cylinderGeometry args={[0.08, 0.08, 3.0, 16]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </mesh>

      {/* LAPTOP SCREEN (Lid) - Tilted back slightly */}
      <group ref={lidRef} position={[0, 0.05, -1.05]} rotation={[-0.2, 0, 0]}>
        {/* Outer Lid Back */}
        <mesh position={[0, 1.0, -0.04]}>
          <boxGeometry args={[3.2, 2.0, 0.08]} />
          <meshStandardMaterial color={baseColor} roughness={0.3} metalness={0.7} />
        </mesh>
        
        {/* Inner Screen Bezel */}
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[3.1, 1.9, 0.02]} />
          <meshStandardMaterial color="#0f172a" roughness={0.9} />
        </mesh>

        {/* Glowing Screen Display Panel */}
        <mesh position={[0, 1.0, 0.015]}>
          <planeGeometry args={[2.9, 1.7]} />
          <meshStandardMaterial 
            ref={screenGlowRef}
            color={theme === 'dark' ? '#120c1f' : '#f1f5f9'}
            emissive={primaryGlow}
            emissiveIntensity={1.0}
            roughness={0.1}
          />
        </mesh>

        {/* Glowing Grid overlay on the screen */}
        <gridHelper 
          args={[2.8, 14, primaryGlow, theme === 'dark' ? '#312e81' : '#e0e7ff']} 
          position={[0, 1.0, 0.02]} 
          rotation={[Math.PI / 2, 0, 0]} 
        />

        {/* Dynamic connection flow particles inside screen group */}
        <mesh ref={particle1Ref}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color={primaryGlow} />
        </mesh>
        <mesh ref={particle2Ref}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color={secondaryGlow} />
        </mesh>

        {/* FLOATING DESIGN UI CARD 1 (Left - Wireframe Layout) */}
        <group ref={card1Ref} position={[-2.0, 1.2, 1.0]} rotation={[0, 0.4, 0]}>
          <mesh>
            <planeGeometry args={[1.2, 0.8]} />
            <meshStandardMaterial 
              color={theme === 'dark' ? '#1e1b4b' : '#ffffff'} 
              transparent 
              opacity={0.9} 
              roughness={0.2}
              metalness={0.1}
            />
          </mesh>
          {/* Border outline */}
          <mesh position={[0, 0, 0.01]}>
            <planeGeometry args={[1.22, 0.82]} />
            <meshBasicMaterial color={primaryGlow} wireframe />
          </mesh>
          {/* Simple layout lines inside card */}
          <mesh ref={card1CircleRef} position={[-0.3, 0.2, 0.02]}>
            <circleGeometry args={[0.12, 16]} />
            <meshBasicMaterial ref={card1CircleMaterialRef} color={primaryGlow} />
          </mesh>
          <mesh ref={card1LineRef} position={[0.2, 0.2, 0.02]}>
            <planeGeometry args={[0.6, 0.06]} />
            <meshBasicMaterial color={primaryGlow} />
          </mesh>
          <mesh position={[0, -0.1, 0.02]}>
            <planeGeometry args={[1.0, 0.05]} />
            <meshBasicMaterial color={theme === 'dark' ? '#4338ca' : '#93c5fd'} />
          </mesh>
          <mesh position={[0, -0.22, 0.02]}>
            <planeGeometry args={[1.0, 0.05]} />
            <meshBasicMaterial color={theme === 'dark' ? '#4338ca' : '#93c5fd'} />
          </mesh>
        </group>

        {/* FLOATING DESIGN UI CARD 2 (Right - Analytics Metric Layout) */}
        <group ref={card2Ref} position={[2.0, 0.2, 1.2]} rotation={[0, -0.4, 0]}>
          <mesh>
            <planeGeometry args={[1.0, 0.7]} />
            <meshStandardMaterial 
              color={theme === 'dark' ? '#083344' : '#ffffff'} 
              transparent 
              opacity={0.9}
              roughness={0.2}
            />
          </mesh>
          {/* Border outline */}
          <mesh position={[0, 0, 0.01]}>
            <planeGeometry args={[1.02, 0.72]} />
            <meshBasicMaterial color={secondaryGlow} wireframe />
          </mesh>
          {/* Chart representation lines */}
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[0.8, 0.05]} />
            <meshBasicMaterial color={secondaryGlow} />
          </mesh>
          <mesh position={[-0.2, -0.15, 0.02]}>
            <planeGeometry args={[0.15, 0.2]} />
            <meshBasicMaterial color={secondaryGlow} />
          </mesh>
          <mesh position={[0, -0.1, 0.02]}>
            <planeGeometry args={[0.15, 0.3]} />
            <meshBasicMaterial color={theme === 'dark' ? '#0e7490' : '#67e8f9'} />
          </mesh>
          <mesh position={[0.2, -0.05, 0.02]}>
            <planeGeometry args={[0.15, 0.4]} />
            <meshBasicMaterial color={theme === 'dark' ? '#0e7490' : '#67e8f9'} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

const ThreeScene = ({ theme }) => {
  return (
    <div className="three-canvas-wrapper" style={{ width: '100%', height: '100%', minHeight: '400px' }}>
      <Canvas
        camera={{ position: [0, 1.1, 3.3], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        
        {/* Spotlight casting light onto the laptop */}
        <spotLight 
          position={[2, 6, 3]} 
          angle={0.4} 
          penumbra={0.8} 
          intensity={2.5} 
          color={theme === 'dark' ? '#a78bfa' : '#c7d2fe'} 
        />
        
        {/* Subtle cyan point light for futuristic secondary coloring */}
        <pointLight 
          position={[-3, -1, 2]} 
          intensity={1.5} 
          color={theme === 'dark' ? '#06b6d4' : '#22d3ee'} 
        />

        <LaptopGroup theme={theme} />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          minPolarAngle={Math.PI / 3} 
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>
    </div>
  );
};

export default ThreeScene;
