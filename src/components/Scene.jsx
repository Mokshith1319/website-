import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ScrollControls, useScroll, RoundedBox, Environment, ContactShadows, PresentationControls, Float } from "@react-three/drei";
import * as THREE from "three";

// Reusable material for the products
const deviceMaterial = new THREE.MeshStandardMaterial({
  color: "#e0e0e0",
  metalness: 0.9,
  roughness: 0.1,
});

const screenMaterial = new THREE.MeshStandardMaterial({
  color: "#111",
  metalness: 0.5,
  roughness: 0.2,
});

// A representation of an iPhone
const IPhone = (props) => {
  return (
    <group {...props}>
      <RoundedBox args={[1, 2, 0.1]} radius={0.1} smoothness={4} material={deviceMaterial}>
        <RoundedBox args={[0.9, 1.9, 0.11]} radius={0.05} smoothness={4} material={screenMaterial} position={[0, 0, 0.01]} />
      </RoundedBox>
    </group>
  );
};

// A representation of an iPad
const IPad = (props) => {
  return (
    <group {...props}>
      <RoundedBox args={[2, 2.8, 0.1]} radius={0.15} smoothness={4} material={deviceMaterial}>
        <RoundedBox args={[1.8, 2.6, 0.11]} radius={0.05} smoothness={4} material={screenMaterial} position={[0, 0, 0.01]} />
      </RoundedBox>
    </group>
  );
};

// A representation of a MacBook
const MacBook = (props) => {
  return (
    <group {...props}>
      {/* Base */}
      <RoundedBox args={[3, 0.1, 2]} radius={0.05} smoothness={4} material={deviceMaterial} position={[0, -0.05, 0]} />
      {/* Screen */}
      <group position={[0, 0, -1]} rotation={[-Math.PI / 8, 0, 0]}>
         <RoundedBox args={[3, 2, 0.05]} radius={0.05} smoothness={4} material={deviceMaterial} position={[0, 1, 0]}>
             <RoundedBox args={[2.8, 1.8, 0.06]} radius={0.02} smoothness={4} material={screenMaterial} position={[0, 0, 0.01]} />
         </RoundedBox>
      </group>
    </group>
  );
};

const ProductShowcase = () => {
  const scroll = useScroll();
  const groupRef = useRef();

  const iphoneRef = useRef();
  const ipadRef = useRef();
  const macbookRef = useRef();

  useFrame((state, delta) => {
    // scroll.offset goes from 0 to 1
    const offset = scroll.offset;

    // Animate overall group
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, offset * 10, 0.1);

    // Animate individual products based on scroll

    // iPhone (Section 0 to 0.33)
    if (iphoneRef.current) {
        iphoneRef.current.rotation.y = THREE.MathUtils.lerp(iphoneRef.current.rotation.y, offset * Math.PI * 2, 0.1);
        iphoneRef.current.rotation.x = THREE.MathUtils.lerp(iphoneRef.current.rotation.x, Math.sin(offset * Math.PI), 0.1);
    }

    // iPad (Section 0.33 to 0.66)
    if (ipadRef.current) {
        ipadRef.current.rotation.y = THREE.MathUtils.lerp(ipadRef.current.rotation.y, (offset - 0.33) * Math.PI * 2, 0.1);
        ipadRef.current.position.x = THREE.MathUtils.lerp(ipadRef.current.position.x, Math.sin((offset - 0.33) * Math.PI) * 2, 0.1);
    }

    // MacBook (Section 0.66 to 1)
    if (macbookRef.current) {
        macbookRef.current.rotation.y = THREE.MathUtils.lerp(macbookRef.current.rotation.y, (offset - 0.66) * Math.PI * 4, 0.1);
        macbookRef.current.position.z = THREE.MathUtils.lerp(macbookRef.current.position.z, Math.sin((offset - 0.66) * Math.PI) * 3, 0.1);
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <IPhone ref={iphoneRef} position={[2, -2, 0]} rotation={[0.2, -0.4, 0]} scale={1.5} />
      </Float>

      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
        <IPad ref={ipadRef} position={[-2, -7, -2]} rotation={[-0.2, 0.4, 0]} scale={1.2} />
      </Float>

      <Float speed={1} rotationIntensity={0.3} floatIntensity={0.5}>
        <MacBook ref={macbookRef} position={[0, -12, 0]} rotation={[0.1, 0, 0]} scale={1.5} />
      </Float>
    </group>
  );
};

const Scene = () => {
  return (
    <div className="w-full h-screen fixed top-0 left-0 -z-10 bg-[#050505]">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={["#050505"]} />
        <ambientLight intensity={1} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
        <pointLight position={[-10, -10, -10]} intensity={1} />

        <Environment preset="city" />

        <PresentationControls global config={{ mass: 2, tension: 500 }} snap={{ mass: 4, tension: 1500 }} rotation={[0, 0, 0]} polar={[-Math.PI / 3, Math.PI / 3]} azimuth={[-Math.PI / 1.4, Math.PI / 2]}>
          <ScrollControls pages={3} damping={0.25}>
            <ProductShowcase />
          </ScrollControls>
        </PresentationControls>

        <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={20} blur={2} far={4} />
      </Canvas>
    </div>
  );
};

export default Scene;
