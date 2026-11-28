/* eslint-disable react-hooks/immutability -- Three.js object transforms are animated each frame. */
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, RoundedBox } from '@react-three/drei';
import { gsap } from 'gsap';
import * as THREE from 'three';

type Quality = 'Ultra' | 'High' | 'Balanced' | 'Low';
type Props = { intro: boolean; quality: Quality; motion: boolean; onComplete: () => void; onReady: () => void };

const ease = (value: number) => { const t = THREE.MathUtils.clamp(value, 0, 1); return t * t * (3 - 2 * t); };
const titanium = { color: '#9c9b91', metalness: .74, roughness: .28 } as const;
const darkMetal = { color: '#292b29', metalness: .77, roughness: .3 } as const;
const ceramic = { color: '#eee9df', metalness: .12, roughness: .4 } as const;

function Screw({ x, y }: { x: number; y: number }) {
  return <group position={[x, y, .59]}>
    <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.058, .058, .022, 16]}/><meshStandardMaterial {...titanium}/></mesh>
    <mesh position={[0, 0, .014]}><boxGeometry args={[.055, .008, .005]}/><meshStandardMaterial color="#4b4b46" metalness={.4} roughness={.5}/></mesh>
  </group>;
}

function Sculpture({ progress, intro, motion, quality }: { progress: React.RefObject<number>; intro: boolean; motion: boolean; quality: Quality }) {
  const group = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const signal = useRef<THREE.Mesh>(null);
  const { camera, size } = useThree();
  const cursor = useRef({ x: 0, y: 0 });
  const isSmall = size.width < 700;
  const pins = useMemo(() => Array.from({ length: 9 }, (_, index) => index), []);

  useEffect(() => {
    if (!motion) return;
    const move = (event: PointerEvent) => { cursor.current.x = event.clientX / window.innerWidth * 2 - 1; cursor.current.y = event.clientY / window.innerHeight * 2 - 1; };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [motion]);

  useFrame(({ clock }, delta) => {
    const p = intro ? ease(progress.current) : 1;
    const settle = ease((p - .24) / .56);
    const mobile = size.width < 700;
    const targetX = mobile ? .68 : 2.45;
    const scrollShift = intro ? 0 : Math.min(1, window.scrollY / Math.max(1, window.innerHeight)) * .42;
    const targetY = (mobile ? 1.2 : .06) + scrollShift;
    const targetScale = mobile ? .43 : size.width < 1050 ? .81 : .98;
    if (group.current) {
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX * settle, 3.8, delta);
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY * settle, 3.8, delta);
      group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, THREE.MathUtils.lerp(1.12, targetScale, settle), 3.7, delta));
      const drift = !intro && motion ? Math.sin(clock.elapsedTime * .42) * .037 : 0;
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, (1 - p) * -.22 + settle * (mobile ? -.18 : -.33) + (motion ? cursor.current.x * .075 : 0) + drift, 2.5, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, (motion && !intro ? cursor.current.y * -.035 + scrollShift * .12 : 0), 2.5, delta);
    }
    if (left.current) { left.current.position.x = -1.13 - (1 - ease((p - .08) / .52)) * .73; left.current.rotation.y = -(1 - p) * .38; }
    if (right.current) { right.current.position.x = 1.13 + (1 - ease((p - .22) / .52)) * .73; right.current.rotation.y = (1 - p) * .38; }
    if (core.current) core.current.position.z = .14 - (1 - ease((p - .14) / .62)) * .48;
    if (signal.current) signal.current.scale.y = .08 + .92 * ease((p - .4) / .42);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, THREE.MathUtils.lerp(5.1, mobile ? 8.2 : 8.8, settle), 3.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, THREE.MathUtils.lerp(.3, 0, settle), 3.5, delta);
    camera.lookAt(0, 0, 0);
  });

  return <>
    <ambientLight intensity={1.15}/>
    <directionalLight position={[-4, 6, 7]} intensity={3.8} color="#fff0dc" castShadow shadow-mapSize={[quality === 'Low' ? 512 : 1024, quality === 'Low' ? 512 : 1024]} shadow-bias={-.0002}/>
    <directionalLight position={[5, 2, -3]} intensity={3.5} color="#efaa78"/>
    <pointLight position={[0, .5, 3]} intensity={12} distance={6} color="#f18343"/>
    <group ref={group} position={[0, 0, 0]}>
      <RoundedBox args={[3.12, .18, 1.24]} radius={.055} smoothness={4} position={[0, -2.08, 0]} receiveShadow><meshStandardMaterial {...darkMetal}/></RoundedBox>
      <RoundedBox args={[2.94, .035, 1.09]} radius={.012} smoothness={3} position={[0, -1.975, 0]} receiveShadow><meshStandardMaterial color="#c5b7a1" metalness={.63} roughness={.38}/></RoundedBox>
      <mesh position={[0, -2.1, .635]}><boxGeometry args={[1.21, .025, .012]}/><meshStandardMaterial color="#dc6c39" metalness={.57} roughness={.3} emissive="#64240b" emissiveIntensity={.25}/></mesh>

      <group position={[0, .02, -.32]}>
        <RoundedBox args={[2.5, 3.58, .2]} radius={.085} smoothness={4} castShadow><meshStandardMaterial {...darkMetal}/></RoundedBox>
        <RoundedBox args={[2.16, 3.28, .25]} radius={.055} smoothness={4}><meshStandardMaterial color="#b4aea1" metalness={.68} roughness={.32}/></RoundedBox>
        <RoundedBox args={[1.97, 3.13, .27]} radius={.045} smoothness={4}><meshStandardMaterial color="#333430" metalness={.65} roughness={.36}/></RoundedBox>
      </group>

      <group ref={core} position={[0, 0, .14]}>
        <RoundedBox args={[1.56, 2.66, .33]} radius={.12} smoothness={5} castShadow><meshStandardMaterial {...ceramic}/></RoundedBox>
        <RoundedBox args={[1.31, 2.4, .065]} radius={.075} smoothness={4} position={[0, 0, .19]}><meshStandardMaterial {...darkMetal}/></RoundedBox>
        <RoundedBox args={[1.16, 2.23, .035]} radius={.055} smoothness={4} position={[0, 0, .23]}><meshPhysicalMaterial color="#5c6564" metalness={.18} roughness={.1} transparent opacity={.38} transmission={quality === 'Low' ? 0 : .18} thickness={.16} clearcoat={.7}/></RoundedBox>
        <mesh position={[0, 0, .27]} ref={signal}><boxGeometry args={[.092, 1.16, .025]}/><meshStandardMaterial color="#ed6b35" metalness={.38} roughness={.26} emissive="#b84418" emissiveIntensity={1.3}/></mesh>
        <mesh position={[0, 1.0, .28]}><boxGeometry args={[.68, .018, .02]}/><meshStandardMaterial color="#c5c4b9" metalness={.65} roughness={.3}/></mesh>
        <mesh position={[0, -.99, .28]}><boxGeometry args={[.68, .018, .02]}/><meshStandardMaterial color="#c5c4b9" metalness={.65} roughness={.3}/></mesh>
        <Screw x={-.59} y={-1.09}/><Screw x={.59} y={-1.09}/><Screw x={-.59} y={1.09}/><Screw x={.59} y={1.09}/>
        <mesh position={[0, 1.38, .05]}><boxGeometry args={[.55, .05, .31]}/><meshStandardMaterial color="#b8ad98" metalness={.62} roughness={.3}/></mesh>
      </group>

      {([-1, 1] as const).map(side => <group key={side} ref={side < 0 ? left : right} position={[side * 1.13, 0, .16]}>
        <RoundedBox args={[.21, 3.62, .28]} radius={.07} smoothness={4} castShadow><meshStandardMaterial {...titanium}/></RoundedBox>
        <RoundedBox args={[.075, 3.14, .29]} radius={.025} smoothness={3} position={[side * .13, 0, -.1]}><meshStandardMaterial {...darkMetal}/></RoundedBox>
        {pins.map(index => <group key={index} position={[side * .18, -1.38 + index * .345, .11]}>
          <RoundedBox args={[.28 + (index % 3) * .055, .055, .28]} radius={.015} smoothness={3} castShadow><meshStandardMaterial {...titanium}/></RoundedBox>
          <mesh position={[side * .2, 0, .03]}><boxGeometry args={[.055, .018, .16]}/><meshStandardMaterial color={index === 4 ? '#e17039' : '#4d4f4a'} metalness={.65} roughness={.35}/></mesh>
        </group>)}
      </group>)}
      <RoundedBox args={[2.8, .13, .37]} radius={.04} smoothness={4} position={[0, 1.86, .04]} castShadow><meshStandardMaterial {...titanium}/></RoundedBox>
      <RoundedBox args={[2.8, .14, .37]} radius={.04} smoothness={4} position={[0, -1.82, .04]} castShadow><meshStandardMaterial {...titanium}/></RoundedBox>
      <mesh position={[0, 1.99, .08]}><boxGeometry args={[.52, .055, .27]}/><meshStandardMaterial color="#e46e36" metalness={.55} roughness={.3}/></mesh>
      <mesh position={[0, -1.92, .1]}><boxGeometry args={[.65, .03, .32]}/><meshStandardMaterial color="#e8ded0" metalness={.35} roughness={.42}/></mesh>
    </group>
    {quality !== 'Low' && !isSmall && <ContactShadows position={[0, -2.21, 0]} opacity={.35} scale={9} blur={2.7} far={4} resolution={quality === 'Ultra' ? 512 : 256} frames={1}/>}
  </>;
}

export function SignatureExperience({ intro, quality, motion, onComplete, onReady }: Props) {
  const progress = useRef(0);
  const completed = useRef(false);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [visible, setVisible] = useState(true);
  const progressBar = useRef<HTMLDivElement>(null);
  const [returning] = useState(() => typeof window !== 'undefined' && sessionStorage.getItem('kp-intro-seen') === '1');
  const finish = useMemo(() => () => { if (completed.current) return; completed.current = true; progress.current = 1; sessionStorage.setItem('kp-intro-seen', '1'); onComplete(); }, [onComplete]);

  useEffect(() => {
    if (!ready) return;
    if (!intro) { progress.current = 1; return; }
    const clock = { value: 0 };
    const tween = gsap.to(clock, { value: 1, duration: returning ? 1.45 : 2.75, ease: 'power2.inOut', onUpdate: () => { progress.current = clock.value; if (progressBar.current) progressBar.current.style.transform = `scaleX(${clock.value})`; if (clock.value > .48) setRevealed(true); }, onComplete: finish });
    return () => { tween.kill(); };
  }, [ready, intro, returning, finish]);

  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return <div className={`signature-shell ${intro ? 'signature-intro' : 'signature-hero'} ${returning ? 'signature-returning' : ''} ${revealed ? 'signature-revealed' : ''}`}>
    <div className="signature-canvas" aria-hidden="true"><Canvas frameloop={intro || visible ? 'always' : 'never'} camera={{ position: [0, .3, 5.1], fov: 38 }} dpr={quality === 'Low' ? .8 : quality === 'Balanced' ? 1 : quality === 'Ultra' ? 1.5 : 1.25} shadows={quality !== 'Low'} gl={{ antialias: quality !== 'Low', alpha: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }} onCreated={() => { setReady(true); onReady(); }}><Sculpture progress={progress} intro={intro} motion={motion} quality={quality}/></Canvas></div>
    {intro && <div className="signature-intro-ui" role="dialog" aria-modal="true" aria-label="The Architecture of Ideas opening sequence">
      <div className="signature-intro-top"><span>KP — STUDIO / 001</span><span>THE ARCHITECTURE OF IDEAS</span></div>
      <div className="signature-intro-identity"><span>ENGINEERED FROM CURIOSITY</span><strong>KAVYAAN<br/>PESWANI<span>.</span></strong><p>Building what doesn&apos;t exist yet.</p></div>
      <div className="signature-intro-bottom"><span>{ready ? 'FORM FOLLOWS IMAGINATION' : 'PREPARING THE EXPERIENCE'}</span><button type="button" onClick={finish}>SKIP INTRO ↗</button></div>
      <div ref={progressBar} className="signature-intro-progress"/>
    </div>}
  </div>;
}
