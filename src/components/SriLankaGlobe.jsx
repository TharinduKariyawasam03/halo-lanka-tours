import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls, Stars, useTexture } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import {
  AdditiveBlending,
  BackSide,
  DoubleSide,
  Matrix4,
  NoColorSpace,
  Quaternion,
  SRGBColorSpace,
  Vector3,
} from 'three';
import { ArrowRight, MapPin } from 'lucide-react';
import FloatingTravelObjects from './FloatingTravelObjects';
import GlobeStaticFallback from './GlobeStaticFallback';

const DESTINATION = { latitude: 7.8731, longitude: 80.7718 };
const FLIGHT_ORIGINS = [
  { name: 'London', latitude: 51.5072, longitude: -0.1276 },
  { name: 'Dubai', latitude: 25.2048, longitude: 55.2708 },
  { name: 'Singapore', latitude: 1.3521, longitude: 103.8198 },
];
const RENDER_QUALITY = {
  low: {
    tier: 'low',
    arcSegments: 36,
    atmosphereSegments: 32,
    cloudSegments: 36,
    dpr: [0.75, 1],
    earthSegments: 48,
    fps: 30,
    stars: 0,
    antialias: false,
  },
  medium: {
    tier: 'medium',
    arcSegments: 54,
    atmosphereSegments: 48,
    cloudSegments: 56,
    dpr: [0.85, 1.25],
    earthSegments: 72,
    fps: 40,
    stars: 700,
    antialias: false,
  },
  high: {
    tier: 'high',
    arcSegments: 72,
    atmosphereSegments: 64,
    cloudSegments: 72,
    dpr: [1, 1.6],
    earthSegments: 96,
    fps: 50,
    stars: 1500,
    antialias: true,
  },
};

function detectRenderProfile() {
  const isMobile = window.matchMedia('(max-width: 767px)').matches;
  const isTablet = window.matchMedia('(max-width: 1024px)').matches;
  const isLowHardware =
    (navigator.hardwareConcurrency || 8) <= 4 ||
    (navigator.deviceMemory || 8) <= 4;

  return {
    isMobile,
    tier: isMobile || isLowHardware ? 'low' : isTablet ? 'medium' : 'high',
  };
}

function latLonToVector(latitude, longitude, radius = 1) {
  const phi = ((90 - latitude) * Math.PI) / 180;
  const theta = ((longitude + 180) * Math.PI) / 180;

  return new Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createFlightArc(origin, pointCount) {
  const start = latLonToVector(origin.latitude, origin.longitude);
  const end = latLonToVector(DESTINATION.latitude, DESTINATION.longitude);
  const axis = new Vector3().crossVectors(start, end).normalize();
  const angle = start.angleTo(end);

  const getPosition = (progress, target = new Vector3()) =>
    target
      .copy(start)
      .applyAxisAngle(axis, angle * progress)
      .normalize()
      .multiplyScalar(1.012 + Math.sin(Math.PI * progress) * 0.15);

  return {
    name: origin.name,
    getPosition,
    points: Array.from({ length: pointCount }, (_, index) =>
      getPosition(index / (pointCount - 1))
    ),
  };
}

function Atmosphere({ segments }) {
  return (
    <mesh scale={1.075}>
      <sphereGeometry args={[1, segments, segments]} />
      <shaderMaterial
        vertexShader={`
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec3 vNormal;
          void main() {
            float intensity = pow(max(0.0, 0.72 - dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 3.2);
            gl_FragColor = vec4(vec3(0.18, 0.58, 1.0), intensity * 0.85);
          }
        `}
        side={BackSide}
        blending={AdditiveBlending}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function FlightPlane({ route, offset, animate }) {
  const planeRef = useRef();
  const up = useMemo(() => new Vector3(), []);
  const forward = useMemo(() => new Vector3(), []);
  const right = useMemo(() => new Vector3(), []);
  const correctedUp = useMemo(() => new Vector3(), []);
  const position = useMemo(() => new Vector3(), []);
  const previousPosition = useMemo(() => new Vector3(), []);
  const nextPosition = useMemo(() => new Vector3(), []);
  const rotationMatrix = useMemo(() => new Matrix4(), []);
  const planeQuaternion = useMemo(() => new Quaternion(), []);

  useFrame(({ clock }) => {
    if (!animate || !planeRef.current) return;

    const progress = (clock.elapsedTime * 0.045 + offset) % 1;
    route.getPosition(progress, position);
    route.getPosition(Math.max(0, progress - 0.002), previousPosition);
    route.getPosition(Math.min(1, progress + 0.002), nextPosition);

    forward.subVectors(nextPosition, previousPosition).normalize();
    up.copy(position).normalize();
    right.crossVectors(up, forward).normalize();
    correctedUp.crossVectors(forward, right).normalize();
    rotationMatrix.makeBasis(right, correctedUp, forward);

    planeRef.current.position.copy(position);
    planeQuaternion.setFromRotationMatrix(rotationMatrix);
    planeRef.current.quaternion.copy(planeQuaternion);
  });

  return (
    <group ref={planeRef} scale={0.42}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.012, 0.075, 4, 8]} />
        <meshStandardMaterial
          color="#fff4d6"
          emissive="#ffc96b"
          emissiveIntensity={0.55}
        />
      </mesh>
      <mesh position={[0, 0, -0.005]}>
        <boxGeometry args={[0.13, 0.008, 0.032]} />
        <meshStandardMaterial color="#f0c77b" emissive="#c98d39" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, 0, -0.045]}>
        <boxGeometry args={[0.055, 0.006, 0.018]} />
        <meshStandardMaterial color="#fff4d6" />
      </mesh>
      <mesh position={[0, 0, 0.055]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.011, 0.035, 8]} />
        <meshStandardMaterial color="#fff4d6" />
      </mesh>
    </group>
  );
}

function LocationMarker({ onClick, isOpen, animate }) {
  const pulseRef = useRef();
  const pulseMaterialRef = useRef();
  const position = useMemo(
    () => latLonToVector(DESTINATION.latitude, DESTINATION.longitude, 1.018),
    []
  );
  const orientation = useMemo(
    () =>
      new Quaternion().setFromUnitVectors(
        new Vector3(0, 0, 1),
        position.clone().normalize()
      ),
    [position]
  );

  useFrame(({ clock }) => {
    if (!animate || !pulseRef.current || !pulseMaterialRef.current) return;

    const pulse = (Math.sin(clock.elapsedTime * 3.2) + 1) / 2;
    pulseRef.current.scale.setScalar(1 + pulse * 1.25);
    pulseMaterialRef.current.opacity = 0.72 - pulse * 0.5;
  });

  const handleMarkerClick = (event) => {
    event.stopPropagation();
    onClick();
  };

  return (
    <group position={position} quaternion={orientation}>
      <mesh ref={pulseRef} position={[0, 0, 0.006]}>
        <ringGeometry args={[0.04, 0.052, 40]} />
        <meshBasicMaterial
          ref={pulseMaterialRef}
          color="#ffd47a"
          side={DoubleSide}
          transparent
          depthWrite={false}
        />
      </mesh>
      <mesh
        position={[0, 0, 0.025]}
        onClick={handleMarkerClick}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = '';
        }}
      >
        <sphereGeometry args={[0.032, 24, 24]} />
        <meshBasicMaterial color="#ffe0a0" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshBasicMaterial color="#ffc65b" transparent opacity={0.12} />
      </mesh>
      <pointLight position={[0, 0, 0.08]} color="#ffca68" intensity={1.4} distance={0.45} />

      <Html position={[0, 0, 0.105]} center occlude zIndexRange={[80, 0]}>
        <div className="globe-marker-overlay">
          <button
            type="button"
            className="globe-marker-button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={handleMarkerClick}
            aria-label={isOpen ? 'Close Sri Lanka information' : 'Show Sri Lanka information'}
            aria-expanded={isOpen}
          >
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </button>
          {isOpen && (
            <div
              className="globe-location-card"
              role="dialog"
              aria-label="Sri Lanka"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
            >
            <span className="globe-location-eyebrow">Indian Ocean</span>
            <strong>Welcome to Sri Lanka</strong>
            <span>Explore the Pearl of the Indian Ocean</span>
            <a href="#destinations">
              Explore Destinations
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

function EarthAssembly({
  isInfoOpen,
  setIsInfoOpen,
  quality,
  animate,
  earthScale,
}) {
  const earthRef = useRef();
  const cloudsRef = useRef();
  const texturePaths =
    quality.tier === 'low'
      ? [
          '/images/earth-daymap-mobile.jpg',
          '/images/earth-clouds-mobile.jpg',
        ]
      : ['/images/earth-daymap.jpg', '/images/earth-clouds.jpg'];
  const configureTextures = useCallback((textures) => {
    const [dayMap, cloudMap] = textures;
    dayMap.colorSpace = SRGBColorSpace;
    cloudMap.colorSpace = NoColorSpace;
  }, []);
  const [dayMap, cloudMap] = useTexture(texturePaths, configureTextures);
  const routes = useMemo(
    () =>
      FLIGHT_ORIGINS.map((origin) =>
        createFlightArc(origin, quality.arcSegments)
      ),
    [quality.arcSegments]
  );

  useEffect(() => {
    if (!earthRef.current || !animate || quality.tier === 'low') {
      return undefined;
    }

    const entrance = gsap.fromTo(
      earthRef.current.scale,
      { x: earthScale * 0.8, y: earthScale * 0.8, z: earthScale * 0.8 },
      {
        x: earthScale,
        y: earthScale,
        z: earthScale,
        duration: 1.4,
        ease: 'power3.out',
      }
    );

    return () => entrance.kill();
  }, [animate, earthScale, quality.tier]);

  useFrame((_, delta) => {
    if (!animate) return;
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * (quality.tier === 'low' ? 0.014 : 0.025);
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * (quality.tier === 'low' ? 0.003 : 0.006);
    }
  });

  return (
    <group ref={earthRef} rotation={[0, Math.PI, 0]} scale={earthScale}>
      <mesh>
        <sphereGeometry args={[1, quality.earthSegments, quality.earthSegments]} />
        <meshStandardMaterial map={dayMap} roughness={0.88} metalness={0.02} />
      </mesh>

      <mesh ref={cloudsRef} scale={1.012}>
        <sphereGeometry args={[1, quality.cloudSegments, quality.cloudSegments]} />
        <meshStandardMaterial
          alphaMap={cloudMap}
          color="#ffffff"
          transparent
          opacity={quality.tier === 'low' ? 0.28 : 0.4}
          depthWrite={false}
        />
      </mesh>

      <Atmosphere segments={quality.atmosphereSegments} />

      {routes.map((route, index) => (
        <React.Fragment key={route.name}>
          <Line
            points={route.points}
            color="#80cfff"
            lineWidth={1.15}
            transparent
            opacity={0.55}
          />
          <FlightPlane
            route={route}
            offset={index / routes.length}
            animate={animate}
          />
        </React.Fragment>
      ))}

      <LocationMarker
        isOpen={isInfoOpen}
        onClick={() => setIsInfoOpen((open) => !open)}
        animate={animate}
      />
    </group>
  );
}

function FrameScheduler({ active, fps }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!active) return undefined;

    invalidate();
    const timer = window.setInterval(invalidate, 1000 / fps);
    return () => window.clearInterval(timer);
  }, [active, fps, invalidate]);

  return null;
}

class GlobeRenderBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Interactive globe unavailable; showing the static globe.', error);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export default function SriLankaGlobe({ isVisible = true }) {
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [profile, setProfile] = useState(detectRenderProfile);
  const reduceMotion = useReducedMotion();
  const quality = RENDER_QUALITY[profile.tier];
  const animate = !reduceMotion && isVisible;
  const earthScale = profile.isMobile ? 1 : 1.17;
  const handlePointerMissed = useCallback(() => setIsInfoOpen(false), []);

  useEffect(() => {
    const updateProfile = () => {
      const nextProfile = detectRenderProfile();
      setProfile((currentProfile) =>
        currentProfile.tier === nextProfile.tier &&
        currentProfile.isMobile === nextProfile.isMobile
          ? currentProfile
          : nextProfile
      );
    };

    window.addEventListener('resize', updateProfile);
    return () => window.removeEventListener('resize', updateProfile);
  }, []);

  return (
    <GlobeRenderBoundary fallback={<GlobeStaticFallback unavailable />}>
      <Canvas
        aria-label="Interactive 3D globe showing flight routes to Sri Lanka"
        camera={{
          position: [0, 0, profile.isMobile ? 4.8 : 4.65],
          fov: profile.isMobile ? 43 : 40,
        }}
        dpr={quality.dpr}
        frameloop={isVisible ? 'demand' : 'never'}
        gl={{
          alpha: true,
          antialias: quality.antialias,
          powerPreference:
            profile.tier === 'low' ? 'low-power' : 'high-performance',
        }}
        fallback={<GlobeStaticFallback unavailable />}
        onPointerMissed={handlePointerMissed}
      >
        <FrameScheduler active={animate} fps={quality.fps} />
        <ambientLight intensity={0.78} />
        <directionalLight position={[4, 3, 5]} intensity={2.2} />
        <pointLight position={[-4, -2, -3]} color="#226caa" intensity={1.2} />
        {quality.stars > 0 && (
          <Stars
            radius={36}
            depth={22}
            count={quality.stars}
            factor={2.1}
            saturation={0.15}
            fade
            speed={reduceMotion ? 0 : profile.tier === 'medium' ? 0.2 : 0.35}
          />
        )}

        <Suspense
          fallback={
            <mesh>
              <sphereGeometry args={[earthScale, 24, 24]} />
              <meshStandardMaterial color="#176b94" roughness={0.68} />
            </mesh>
          }
        >
          <EarthAssembly
            isInfoOpen={isInfoOpen}
            setIsInfoOpen={setIsInfoOpen}
            quality={quality}
            animate={animate}
            earthScale={earthScale}
          />
        </Suspense>

        <FloatingTravelObjects
          animate={animate}
          compact={profile.tier === 'low'}
          mobile={profile.isMobile}
        />

        <OrbitControls
          enableDamping={!reduceMotion}
          enablePan={false}
          enableZoom
          maxDistance={6.4}
          minDistance={3.25}
          rotateSpeed={0.55}
          zoomSpeed={0.75}
          dampingFactor={0.08}
        />
      </Canvas>
    </GlobeRenderBoundary>
  );
}
