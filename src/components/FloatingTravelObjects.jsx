import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { DoubleSide, MathUtils, Shape, ShapeGeometry } from 'three';

function FloatingObject({
  children,
  position,
  rotation = [0, 0, 0],
  scale = 1,
  amplitude = 0.055,
  speed = 0.7,
  phase = 0,
  animate = true,
}) {
  const group = useRef();
  const [baseX, baseY, baseZ] = position;

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;

    if (!animate) {
      group.current.position.set(baseX, baseY, baseZ);
      group.current.rotation.set(...rotation);
      group.current.scale.setScalar(scale);
      return;
    }

    const time = clock.elapsedTime * speed + phase;
    const entrance = Math.min(1, clock.elapsedTime * 1.15);
    const easedEntrance = 1 - (1 - entrance) ** 3;

    group.current.position.x = MathUtils.damp(
      group.current.position.x,
      baseX + pointer.x * 0.09,
      4,
      delta
    );
    group.current.position.y =
      baseY + Math.sin(time) * amplitude - (1 - easedEntrance) * 0.18;
    group.current.position.z = MathUtils.damp(
      group.current.position.z,
      baseZ + pointer.x * 0.035,
      4,
      delta
    );
    group.current.rotation.x = MathUtils.damp(
      group.current.rotation.x,
      rotation[0] + pointer.y * 0.035 + Math.sin(time * 0.6) * 0.025,
      4,
      delta
    );
    group.current.rotation.y = MathUtils.damp(
      group.current.rotation.y,
      rotation[1] + pointer.x * 0.06 + Math.sin(time * 0.5) * 0.045,
      4,
      delta
    );
    group.current.rotation.z = rotation[2] + Math.sin(time) * 0.035;
    group.current.scale.setScalar(scale * easedEntrance);
  });

  return (
    <group ref={group} position={position} rotation={rotation} scale={0}>
      {children}
    </group>
  );
}

function FloatingPlane() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.012, 0.08, 4, 8]} />
        <meshStandardMaterial
          color="#f4ead8"
          emissive="#d4aa68"
          emissiveIntensity={0.22}
          metalness={0.28}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.15, 0.009, 0.035]} />
        <meshStandardMaterial color="#d7ae70" metalness={0.35} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, -0.05]}>
        <boxGeometry args={[0.06, 0.007, 0.02]} />
        <meshStandardMaterial color="#f4ead8" />
      </mesh>
      <mesh position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.012, 0.035, 8]} />
        <meshStandardMaterial color="#f4ead8" />
      </mesh>
    </group>
  );
}

function FloatingCloud() {
  return (
    <group>
      {[
        { position: [-0.12, 0, 0], scale: [0.2, 0.12, 0.1] },
        { position: [0, 0.08, 0], scale: [0.17, 0.15, 0.11] },
        { position: [0.14, 0.015, 0], scale: [0.18, 0.11, 0.1] },
      ].map((lobe, index) => (
        <mesh key={index} position={lobe.position} scale={lobe.scale}>
          <sphereGeometry args={[1, 18, 14]} />
          <meshStandardMaterial
            color="#dcecf4"
            emissive="#7b9fb3"
            emissiveIntensity={0.08}
            transparent
            opacity={0.7}
            roughness={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

function FloatingSuitcase() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.27, 0.36, 0.13]} />
        <meshStandardMaterial
          color="#bf8157"
          metalness={0.18}
          roughness={0.48}
        />
      </mesh>
      <mesh position={[0, 0, 0.069]}>
        <boxGeometry args={[0.035, 0.36, 0.006]} />
        <meshStandardMaterial color="#e1bb82" metalness={0.35} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.23, 0]}>
        <boxGeometry args={[0.13, 0.07, 0.025]} />
        <meshStandardMaterial color="#d6b17b" metalness={0.35} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[0.075, 0.09, 0.016]} />
        <meshStandardMaterial color="#182c36" metalness={0.2} roughness={0.4} />
      </mesh>
      {[-1, 1].map((side) =>
        [-1, 1].map((front) => (
          <mesh
            key={`${side}-${front}`}
            position={[side * 0.12, -0.19, front * 0.045]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.018, 0.018, 0.025, 12]} />
            <meshStandardMaterial color="#203640" metalness={0.3} roughness={0.4} />
          </mesh>
        ))
      )}
    </group>
  );
}

function PalmTree() {
  const leafGeometry = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(0.055, 0.17, 0.015, 0.38);
    shape.quadraticCurveTo(-0.055, 0.19, 0, 0);
    return new ShapeGeometry(shape, 8);
  }, []);

  return (
    <group>
      <mesh position={[0, -0.19, 0]}>
        <cylinderGeometry args={[0.012, 0.024, 0.42, 8]} />
        <meshStandardMaterial color="#a9784c" roughness={0.8} />
      </mesh>
      <group position={[0, 0.015, 0]}>
        {Array.from({ length: 7 }, (_, index) => {
          const angle = -1.05 + index * 0.35;

          return (
            <mesh
              key={index}
              geometry={leafGeometry}
              position={[0, 0, index % 2 === 0 ? 0.012 : -0.012]}
              rotation={[0, 0, angle]}
              scale={0.84 + (index % 3) * 0.08}
            >
              <meshStandardMaterial
                color={index % 2 === 0 ? '#3d8d69' : '#58a879'}
                side={DoubleSide}
                roughness={0.72}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function FloatingLocationPin() {
  return (
    <group>
      <mesh position={[0, -0.055, 0]}>
        <coneGeometry args={[0.07, 0.19, 20]} />
        <meshStandardMaterial
          color="#e0b66f"
          emissive="#9a6429"
          emissiveIntensity={0.16}
          metalness={0.25}
          roughness={0.42}
        />
      </mesh>
      <mesh position={[0, 0.035, 0]}>
        <sphereGeometry args={[0.075, 20, 16]} />
        <meshStandardMaterial color="#f0cf91" metalness={0.2} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.045, 0.064]}>
        <sphereGeometry args={[0.027, 12, 12]} />
        <meshBasicMaterial color="#18303c" />
      </mesh>
    </group>
  );
}

function TropicalAccent() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.09, 0.018, 8, 24]} />
        <meshStandardMaterial color="#82b3a1" metalness={0.25} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.03, 0.02]} scale={[0.035, 0.045, 0.035]}>
        <sphereGeometry args={[1, 12, 10]} />
        <meshStandardMaterial color="#edc989" roughness={0.45} />
      </mesh>
    </group>
  );
}

export default function FloatingTravelObjects({
  animate = true,
  compact = false,
  mobile = false,
}) {
  const positions = useMemo(
    () =>
      mobile
      ? {
          cloud: [-0.78, 1.28, -0.28],
          plane: [0.78, 1.3, -0.18],
          suitcase: [-0.76, -1.24, 0.12],
          palm: [0.76, -1.24, -0.25],
          pin: [-0.82, 0.08, 0.08],
          accent: [0.82, 0.08, -0.45],
        }
      : {
          cloud: [-1.52, 1.08, -0.28],
          plane: [1.47, 1.12, -0.18],
          suitcase: [-1.55, -0.93, 0.12],
          palm: [1.5, -0.85, -0.25],
          pin: [1.68, 0.17, 0.08],
          accent: [-1.48, 0.02, -0.45],
        },
    [mobile]
  );

  return (
    <group>
      <FloatingObject
        position={positions.cloud}
        rotation={[0.16, -0.3, -0.08]}
        scale={mobile ? 0.48 : 0.62}
        phase={0.8}
        animate={animate}
      >
        <FloatingCloud />
      </FloatingObject>
      <FloatingObject
        position={positions.plane}
        rotation={[0.08, 0.2, 0.12]}
        scale={mobile ? 0.46 : 0.55}
        amplitude={0.045}
        phase={1.7}
        animate={animate}
      >
        <FloatingPlane />
      </FloatingObject>
      <FloatingObject
        position={positions.pin}
        rotation={[0.06, -0.2, 0.13]}
        scale={mobile ? 0.44 : 0.55}
        amplitude={0.06}
        phase={1.2}
        animate={animate}
      >
        <FloatingLocationPin />
      </FloatingObject>
      {!compact && (
        <>
          <FloatingObject
            position={positions.suitcase}
            rotation={[0.12, -0.15, 0.1]}
            scale={0.58}
            amplitude={0.04}
            phase={2.2}
            animate={animate}
          >
            <FloatingSuitcase />
          </FloatingObject>
          <FloatingObject
            position={positions.palm}
            rotation={[-0.1, 0.3, -0.08]}
            scale={0.63}
            amplitude={0.045}
            phase={0.3}
            animate={animate}
          >
            <PalmTree />
          </FloatingObject>
          <FloatingObject
            position={positions.accent}
            rotation={[0.18, 0.15, 0.12]}
            scale={0.52}
            amplitude={0.035}
            phase={2.8}
            animate={animate}
          >
            <TropicalAccent />
          </FloatingObject>
        </>
      )}
    </group>
  );
}
