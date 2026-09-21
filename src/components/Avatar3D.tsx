import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Html, Lightformer, OrbitControls, useAnimations, useGLTF, useProgress } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import * as THREE from "three";
import type { ProfileRow, WardrobeItemRow } from "@/lib/database.types";

export type Garments = {
  top?: string | null;
  bottom?: string | null;
  shoes?: string | null;
  outer?: string | null;
  accessory?: string | null;
};

export function slotFor(category: string): keyof Garments | null {
  const value = category.toLowerCase();
  if (value.includes("upper") || value.includes("top") || value.includes("shirt")) return "top";
  if (value.includes("bottom") || value.includes("pant") || value.includes("skirt")) return "bottom";
  if (value.includes("foot") || value.includes("shoe")) return "shoes";
  if (value.includes("outer") || value.includes("jacket") || value.includes("coat")) return "outer";
  if (value.includes("access")) return "accessory";
  return null;
}

export function garmentsFrom(items: WardrobeItemRow[]): Garments {
  const garments: Garments = {};
  for (const item of items) {
    const slot = slotFor(item.category);
    if (slot && !garments[slot]) garments[slot] = item.swatch ?? "oklch(0.8 0.02 80)";
  }
  return garments;
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="whitespace-nowrap text-xs font-medium text-muted-foreground">
        Preparing avatar · {Math.round(progress)}%
      </div>
    </Html>
  );
}

function FashionAvatar({ profile, garments }: { profile?: ProfileRow | null; garments: Garments }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF("/models/nivirobe-avatar.glb");
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { actions, names } = useAnimations(animations, group);
  const heightScale = profile?.height_cm ? Math.min(1.08, Math.max(0.92, profile.height_cm / 172)) : 1;

  const normalized = useMemo(() => {
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    clone.scale.setScalar((2.85 * heightScale) / (size.y || 1));
    const scaled = new THREE.Box3().setFromObject(clone);
    const center = scaled.getCenter(new THREE.Vector3());
    clone.position.set(-center.x, -scaled.min.y, -center.z);
    clone.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    return clone;
  }, [clone, heightScale]);

  useEffect(() => {
    const idleName = names.find((name) => name.toLowerCase().includes("idle")) ?? names[0];
    const idle = idleName ? actions[idleName] : undefined;
    idle?.reset().fadeIn(0.35).play();
    return () => {
      idle?.fadeOut(0.2);
    };
  }, [actions, names]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (group.current) group.current.rotation.y += delta * 0.08;
  });

  const accent = garments.outer ?? garments.top;

  return (
    <group ref={group} position={[0, -1.42, 0]}>
      <primitive object={normalized} />
      {accent && (
        <mesh position={[0, 1.66, 0.03]} scale={[0.44, 0.54, 0.27]} castShadow>
          <capsuleGeometry args={[0.38, 0.68, 8, 20]} />
          <meshPhysicalMaterial color={accent} roughness={0.72} clearcoat={0.05} transparent opacity={0.84} />
        </mesh>
      )}
    </group>
  );
}

function AvatarScene({ profile, garments }: { profile?: ProfileRow | null; garments: Garments }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.25, 4.8], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <directionalLight position={[-3, 2, 2]} intensity={1.1} />
      <Environment resolution={128}>
        <Lightformer intensity={2.5} position={[0, 4, 2]} scale={[5, 5, 1]} />
        <Lightformer intensity={1.4} position={[-4, 1, 1]} rotation-y={Math.PI / 2} scale={[5, 2, 1]} />
        <Lightformer intensity={1.1} position={[4, 2, -1]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
      </Environment>
      <mesh rotation-x={-Math.PI / 2} position={[0, -1.42, 0]} receiveShadow>
        <circleGeometry args={[2.1, 64]} />
        <meshStandardMaterial color="oklch(0.92 0.02 80)" roughness={0.86} />
      </mesh>
      <Suspense fallback={<Loader />}>
        <FashionAvatar profile={profile} garments={garments} />
      </Suspense>
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={3.6}
        maxDistance={6.2}
        minPolarAngle={Math.PI / 2.7}
        maxPolarAngle={Math.PI / 1.75}
        target={[0, 0.02, 0]}
      />
    </Canvas>
  );
}

export function Avatar3D({
  profile,
  garments = {},
  className = "",
}: {
  profile?: ProfileRow | null;
  garments?: Garments;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <figure
      className={`relative h-full w-full overflow-hidden ${className}`}
      aria-label="Interactive 3D fashion avatar"
    >
      {mounted ? (
        <AvatarScene profile={profile} garments={garments} />
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-muted-foreground">Preparing 3D view</div>
      )}
      <figcaption className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-card/85 px-3 py-1.5 text-[10px] text-muted-foreground backdrop-blur-md">
        Drag to rotate · Pinch to zoom
      </figcaption>
    </figure>
  );
}

useGLTF.preload("/models/nivirobe-avatar.glb");