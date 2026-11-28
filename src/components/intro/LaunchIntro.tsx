/* eslint-disable react-hooks/immutability -- Three.js transforms are intentionally updated per frame. */
'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { gsap } from 'gsap';
import * as THREE from 'three';

type Props = { onComplete: () => void; quality: 'Ultra' | 'High' | 'Balanced' | 'Low' };

const clamp = (value: number) => THREE.MathUtils.clamp(value, 0, 1);
const smooth = (value: number) => { const x = clamp(value); return x * x * (3 - 2 * x); };

function Beam({ start, end, radius, color }: { start: [number, number, number]; end: [number, number, number]; radius: number; color: string }) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const direction = b.clone().sub(a);
  const rotation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize());
  return <mesh position={a.add(b).multiplyScalar(.5)} quaternion={rotation}>
    <cylinderGeometry args={[radius, radius, direction.length(), 12]} />
    <meshStandardMaterial color={color} metalness={.62} roughness={.32} />
  </mesh>;
}

function Rocket({ time, onModelReady }: { time: React.RefObject<number>; onModelReady: () => void }) {
  const { scene } = useGLTF('/models/saturn-v.glb');
  useEffect(() => { onModelReady(); }, [onModelReady]);
  const rocket = useRef<THREE.Group>(null);
  const nose = useRef<THREE.Group>(null);
  const flame = useRef<THREE.Group>(null);
  const exhaust = useRef<THREE.Points>(null);
  const plumePositions = useMemo(() => new Float32Array(75 * 3), []);

  useFrame(({ clock }) => {
    const t = time.current;
    const arrival = smooth((t - .38) / .8);
    const launch = smooth((t - 4.03) / 1.7);
    const attach = smooth((t - 2.13) / .88);
    const armArrival = smooth((t - 1.18) / .8);
    if (rocket.current) {
      rocket.current.position.set(-.65, -3.8 + arrival * 3.55 + launch * 7.6, 0);
      rocket.current.rotation.z = Math.sin(clock.elapsedTime * 1.8) * .006 * (1 - launch);
      rocket.current.scale.setScalar(1 + launch * .17);
    }
    if (nose.current) {
      nose.current.position.set(2.05 * (1 - attach) + 4.9 * (1 - armArrival), 1.72 + .22 * (1 - attach), 0);
      nose.current.rotation.z = (1 - attach) * -.26;
    }
    if (flame.current) {
      const ignition = smooth((t - 3.73) / .3);
      flame.current.visible = ignition > .01;
      flame.current.scale.y = ignition * (1.05 + Math.sin(clock.elapsedTime * 22) * .1 + launch * .8);
    }
    if (exhaust.current) {
      const positions = plumePositions;
      for (let i = 0; i < 75; i++) {
        const seed = i * 13.713;
        const age = (clock.elapsedTime * (1.4 + (i % 5) * .13) + seed) % 2.2;
        positions[i * 3] = -.65 + Math.sin(seed * 1.7) * age * .32;
        positions[i * 3 + 1] = -1.95 - age * (1.6 + launch * 2.5);
        positions[i * 3 + 2] = Math.cos(seed) * age * .23;
      }
      exhaust.current.geometry.attributes.position.needsUpdate = true;
      exhaust.current.visible = t > 3.77;
    }
  });

  return <>
    <group ref={rocket} position={[-.65, -3.8, 0]}>
      <group position={[-.035, -2.25, -.25]} scale={.35} rotation={[0, -.32, 0]}><primitive object={scene}/></group>
      <group ref={nose} position={[2.05, 1.94, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.235, .052, 12, 48]}/><meshStandardMaterial color="#db6a38" metalness={.78} roughness={.22}/></mesh>
        <mesh position={[0, .05, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.235, .014, 8, 48]}/><meshStandardMaterial color="#f0d3a8" metalness={.75} roughness={.2}/></mesh>
        {[-1, 1].map(side => <mesh key={side} position={[side * .21, -.04, .05]}><boxGeometry args={[.06, .22, .13]}/><meshStandardMaterial color="#292926" metalness={.68} roughness={.3}/></mesh>)}
      </group>
      <group ref={flame} position={[0, -2.02, 0]} visible={false}>
        <mesh position={[0, -.58, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[.43, 1.5, 24]}/><meshBasicMaterial color="#ff8c29" transparent opacity={.85} depthWrite={false}/></mesh>
        <mesh position={[0, -.38, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[.21, .9, 20]}/><meshBasicMaterial color="#fff4d0" transparent opacity={.95} depthWrite={false}/></mesh>
      </group>
    </group>
    <points ref={exhaust} visible={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[plumePositions, 3]}/></bufferGeometry><pointsMaterial color="#f6a569" size={.055} transparent opacity={.8} sizeAttenuation depthWrite={false}/></points>
  </>;
}

function RobotArm({ time }: { time: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const tool = useRef<THREE.Group>(null);
  const extension = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const t = time.current;
    const enter = smooth((t - 1.18) / .8);
    const retreat = smooth((t - 3.15) / .53);
    const attach = smooth((t - 2.13) / .88);
    if (group.current) group.current.position.x = (1 - enter + retreat) * 4.9;
    const gripX = 1.18 - 2.05 * attach;
    if (tool.current) tool.current.position.set(gripX, -.22 * attach, 0);
    if (extension.current) {
      const start = new THREE.Vector3(1.31, 2.38, -.12);
      const end = new THREE.Vector3(gripX + .28, 2.25 - .22 * attach, -.12);
      const direction = end.clone().sub(start);
      extension.current.position.copy(start.add(end).multiplyScalar(.5));
      extension.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize());
      extension.current.scale.y = direction.length();
    }
  });
  return <group ref={group} position={[4.9, 0, 0]}>
    <mesh position={[3.4, -.73, -.25]}><boxGeometry args={[1.15, 1.2, .9]}/><meshStandardMaterial color="#38312d" metalness={.72} roughness={.3}/></mesh>
    <Beam start={[3.15, -.18, -.12]} end={[2.48, 1.48, -.12]} radius={.22} color="#d75328"/>
    <mesh position={[2.48, 1.48, -.12]}><sphereGeometry args={[.31, 20, 20]}/><meshStandardMaterial color="#f1cbb0" metalness={.72} roughness={.24}/></mesh>
    <Beam start={[2.48, 1.48, -.12]} end={[1.31, 2.38, -.12]} radius={.17} color="#e6d3c3"/>
    <mesh position={[1.31, 2.38, -.12]}><sphereGeometry args={[.23, 20, 20]}/><meshStandardMaterial color="#d75328" metalness={.62} roughness={.3}/></mesh>
    <mesh ref={extension}><cylinderGeometry args={[.11, .11, 1, 12]}/><meshStandardMaterial color="#e6d3c3" metalness={.62} roughness={.3}/></mesh>
    <group ref={tool} position={[0, 0, 0]}>
      <mesh position={[.17, 2.25, -.12]}><boxGeometry args={[.37, .24, .32]}/><meshStandardMaterial color="#282320" metalness={.7} roughness={.26}/></mesh>
      <mesh position={[.04, 1.96, .1]}><boxGeometry args={[.07, .44, .12]}/><meshStandardMaterial color="#e9d2c2" metalness={.62} roughness={.3}/></mesh>
      <mesh position={[.37, 1.96, .1]}><boxGeometry args={[.07, .44, .12]}/><meshStandardMaterial color="#e9d2c2" metalness={.62} roughness={.3}/></mesh>
    </group>
  </group>;
}

function LaunchWorld({ time, onModelReady }: { time: React.RefObject<number>; onModelReady: () => void }) {
  const { camera } = useThree();
  const rings = useRef<THREE.Group>(null);
  useFrame(() => {
    const t = time.current;
    const fly = smooth((t - 4.08) / 1.85);
    camera.position.z = 9.1 - fly * 6.4;
    camera.position.y = fly * 2.8;
    camera.lookAt(-.65, fly * 2.7, 0);
    if (rings.current) rings.current.position.y = -fly * 11;
  });
  return <>
    <color attach="background" args={['#191715']}/>
    <fog attach="fog" args={['#191715', 9, 22]}/>
    <ambientLight intensity={1.5}/>
    <directionalLight position={[-4, 5, 6]} intensity={3.5} color="#fff0da"/>
    <pointLight position={[2.3, 1.6, 2]} intensity={26} color="#ec6329" distance={7}/>
    <pointLight position={[-3, -1.5, 3]} intensity={15} color="#ffb56f" distance={8}/>
    <group ref={rings}>
      {[0, 1, 2, 3].map(index => <group key={index} position={[0, 0, -index * 4]}>
        <mesh position={[0, 0, -2]} rotation={[0, 0, 0]}><torusGeometry args={[4.1, .018, 6, 80]}/><meshBasicMaterial color="#9d6247" transparent opacity={.24}/></mesh>
        <mesh position={[0, -2.5, -2]}><boxGeometry args={[13, .06, .08]}/><meshStandardMaterial color="#a6532d" metalness={.5} roughness={.4}/></mesh>
      </group>)}
      <mesh position={[-.65, -2.42, -.4]}><cylinderGeometry args={[1.35, 1.5, .25, 40]}/><meshStandardMaterial color="#4b362c" metalness={.6} roughness={.38}/></mesh>
    </group>
    <Rocket time={time} onModelReady={onModelReady}/>
    <RobotArm time={time}/>
  </>;
}

export function LaunchIntro({ onComplete, quality }: Props) {
  const time = useRef(0);
  const done = useRef(false);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState(0);
  const [departing, setDeparting] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const modelReady = useRef(false);
  const canvasReady = useRef(false);
  const markModelReady = useMemo(() => () => { modelReady.current = true; if (canvasReady.current) setReady(true); }, []);
  const finish = () => { if (done.current) return; done.current = true; onComplete(); };

  useEffect(() => {
    if (!ready) return;
    const clock = { t: 0 };
    const animation = gsap.to(clock, {
      t: 6.2, duration: 6.2, ease: 'none',
      onUpdate: () => {
        time.current = clock.t;
        if (progress.current) progress.current.style.transform = `scaleX(${Math.max(.03, clock.t / 6.2)})`;
        const next = clock.t < 1.18 ? 0 : clock.t < 3.13 ? 1 : clock.t < 4.03 ? 2 : 3;
        setPhase(previous => previous === next ? previous : next);
        if (clock.t > 5.62) setDeparting(true);
      },
      onComplete: finish,
    });
    return () => { animation.kill(); };
  // onComplete remains stable for the lifetime of this short overlay.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  return <div className={`launch-intro ${departing ? 'launch-departing' : ''}`} role="dialog" aria-modal="true" aria-label="Portfolio opening sequence">
    <div className="launch-canvas" aria-hidden="true"><Canvas camera={{ position: [0, 0, 9.1], fov: 46 }} dpr={quality === 'Low' ? .85 : quality === 'Balanced' ? 1.1 : 1.35} gl={{ alpha: false, antialias: quality !== 'Low', powerPreference: 'high-performance' }} onCreated={() => { canvasReady.current = true; if (modelReady.current) setReady(true); }} onError={finish}><Suspense fallback={null}><LaunchWorld time={time} onModelReady={markModelReady}/></Suspense></Canvas></div>
    <div className="launch-grain" aria-hidden="true"/>
    <div className="launch-top"><span>KP / PROJECT 001</span><span>THE MAKING OF WHAT&apos;S NEXT</span></div>
    <div className="launch-bottom"><div><span className="launch-phase">{!ready ? 'PREPARING LAUNCH' : phase === 0 ? '01 / ARRIVAL' : phase === 1 ? '02 / ASSEMBLY' : phase === 2 ? '03 / SYSTEMS READY' : '04 / LIFTOFF'}</span><span className="launch-caption">{phase < 2 ? 'Every idea starts with a missing piece.' : phase === 2 ? 'The last piece changes everything.' : 'Building what doesn’t exist yet.'}</span></div><button type="button" className="launch-skip" onClick={finish}>SKIP INTRO <span aria-hidden="true">↗</span></button></div>
    <div ref={progress} className="launch-progress" aria-hidden="true"/>
    <div className="launch-flash" aria-hidden="true"/>
  </div>;
}
