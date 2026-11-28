/* eslint-disable react-hooks/immutability -- Three.js transforms and shader uniforms update on each frame. */
'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import Image from 'next/image';
import { gsap } from 'gsap';
import * as THREE from 'three';

type Quality = 'Ultra' | 'High' | 'Balanced' | 'Low';
type Props = { intro: boolean; quality: Quality; motion: boolean; onComplete: () => void; onReady: () => void };

const vertex = `
attribute vec3 aScatter;
uniform float uProgress;
uniform float uTime;
varying float vBrightness;
void main(){
  float p=smoothstep(0.0,1.0,uProgress);
  vec3 pos=mix(aScatter,position,p);
  pos.z+=sin(uTime*1.6+position.x*3.0)*0.055*(1.0-p);
  vec4 mv=modelViewMatrix*vec4(pos,1.0);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(24.0/-mv.z,1.2,5.4);
  vBrightness=0.68+0.32*sin(position.x*7.0+position.y*9.0);
}`;
const fragment = `
uniform float uAlpha;
varying float vBrightness;
void main(){
  float d=length(gl_PointCoord-vec2(0.5));
  float a=smoothstep(0.5,0.08,d)*uAlpha;
  gl_FragColor=vec4(vec3(1.0,0.34,0.07)*vBrightness,a);
}`;

function LogoParticles({ points, progress, intro }: { points: number[][]; progress: React.RefObject<number>; intro: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const { positions, scatter } = useMemo(() => {
    const positions = new Float32Array(points.length * 3);
    const scatter = new Float32Array(points.length * 3);
    points.forEach(([x, y], index) => {
      const seed = Math.sin(index * 92.314) * 43758.5453;
      const value = seed - Math.floor(seed);
      const angle = value * Math.PI * 2 + index * .09;
      const radius = 2.4 + ((index * 23) % 37) / 15;
      positions[index * 3] = x;
      positions[index * 3 + 1] = y;
      positions[index * 3 + 2] = 0;
      scatter[index * 3] = Math.cos(angle) * radius;
      scatter[index * 3 + 1] = Math.sin(angle) * radius * .75;
      scatter[index * 3 + 2] = (value - .5) * 3.2;
    });
    return { positions, scatter };
  }, [points]);
  useFrame(({ clock }) => {
    if (!material.current) return;
    const p = intro ? progress.current : 1;
    material.current.uniforms.uProgress.value = Math.min(1, p * 1.7);
    material.current.uniforms.uAlpha.value = intro ? 1 - THREE.MathUtils.smoothstep(p, .62, .97) : 0;
    material.current.uniforms.uTime.value = clock.elapsedTime;
  });
  return <points frustumCulled={false}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]}/><bufferAttribute attach="attributes-aScatter" args={[scatter, 3]}/></bufferGeometry>
    <shaderMaterial ref={material} vertexShader={vertex} fragmentShader={fragment} uniforms={{ uProgress: { value: 0 }, uAlpha: { value: 1 }, uTime: { value: 0 } }} transparent depthWrite={false} blending={THREE.AdditiveBlending}/>
  </points>;
}

function ribbonGeometry(radius: number, width: number, phase: number, zOffset: number) {
  const segments = 200;
  const across = 10;
  const positions = new Float32Array((segments + 1) * (across + 1) * 3);
  const indices: number[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments * Math.PI * 2;
    const a = t + phase;
    const center = new THREE.Vector3(radius * Math.cos(a), .86 * Math.sin(a) + .13 * Math.sin(2 * a), .43 * Math.sin(2 * a) + zOffset);
    const radial = new THREE.Vector3(Math.cos(a), Math.sin(a), 0);
    const side = radial.multiplyScalar(Math.cos(t + .45)).add(new THREE.Vector3(0, 0, Math.sin(t + .45))).normalize();
    for (let j = 0; j <= across; j++) {
      const v = (j / across - .5) * width;
      const edge = 1 + .07 * Math.sin(t * 3 + phase);
      const index = (i * (across + 1) + j) * 3;
      positions[index] = center.x + side.x * v * edge;
      positions[index + 1] = center.y + side.y * v * edge;
      positions[index + 2] = center.z + side.z * v * edge;
      if (i < segments && j < across) {
        const n = i * (across + 1) + j;
        indices.push(n, n + across + 1, n + 1, n + 1, n + across + 1, n + across + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function Ribbon({ progress, intro, motion }: { progress: React.RefObject<number>; intro: boolean; motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const amber = useRef<THREE.MeshPhysicalMaterial>(null);
  const metal = useRef<THREE.MeshStandardMaterial>(null);
  const amberGeometry = useMemo(() => ribbonGeometry(1.48, .82, 0, .1), []);
  const metalGeometry = useMemo(() => ribbonGeometry(1.23, .67, 1.02, -.38), []);
  const { camera, size } = useThree();
  const cursor = useRef({ x: 0, y: 0 });
  useEffect(() => { const move = (event: PointerEvent) => { cursor.current.x = event.clientX / innerWidth * 2 - 1; cursor.current.y = event.clientY / innerHeight * 2 - 1; }; window.addEventListener('pointermove', move, { passive: true }); return () => window.removeEventListener('pointermove', move); }, []);
  useEffect(() => () => { amberGeometry.dispose(); metalGeometry.dispose(); }, [amberGeometry, metalGeometry]);
  useFrame(({ clock }, delta) => {
    const p = intro ? progress.current : 1;
    const reveal = THREE.MathUtils.smoothstep(p, .54, 1);
    const mobile = size.width < 700;
    if (group.current) {
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, reveal * (mobile ? 1.55 : 2.65), 4, delta);
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, reveal * (mobile ? 1.25 : .1), 4, delta);
      group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, reveal * (mobile ? .58 : 1.02), 4, delta));
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -.38 + (motion ? cursor.current.x * .1 : 0) + (motion ? Math.sin(clock.elapsedTime * .28) * .04 : 0), 2, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, .18 + (motion ? cursor.current.y * -.06 : 0) + (!intro ? Math.min(1, window.scrollY / innerHeight) * .16 : 0), 2, delta);
    }
    if (amber.current) amber.current.opacity = reveal * .88;
    if (metal.current) metal.current.opacity = reveal;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, intro ? 7.1 : mobile ? 8.1 : 8.6, 3, delta);
    camera.lookAt(0, 0, 0);
  });
  return <group ref={group} scale={0}>
    <mesh geometry={metalGeometry}><meshStandardMaterial ref={metal} color="#c8bdb0" metalness={.36} roughness={.31} side={THREE.DoubleSide} transparent opacity={0}/></mesh>
    <mesh geometry={amberGeometry}><meshPhysicalMaterial ref={amber} color="#f9a44c" metalness={0} roughness={.2} transmission={.18} thickness={.35} clearcoat={.6} clearcoatRoughness={.12} side={THREE.DoubleSide} transparent opacity={0} depthWrite={false}/></mesh>
  </group>;
}

function Scene({ points, progress, intro, motion }: { points: number[][]; progress: React.RefObject<number>; intro: boolean; motion: boolean }) {
  return <>
    <ambientLight intensity={1.7}/>
    <directionalLight position={[-4, 5, 6]} intensity={3.5} color="#fff2df"/>
    <directionalLight position={[3, -1, 3]} intensity={3.2} color="#f49858"/>
    <pointLight position={[0, 1, -2]} intensity={12} color="#ff8a3b" distance={8}/>
    <LogoParticles points={points} progress={progress} intro={intro}/>
    <Ribbon progress={progress} intro={intro} motion={motion}/>
  </>;
}

export function RibbonExperience({ intro, quality, motion, onComplete, onReady }: Props) {
  const progress = useRef(0);
  const finished = useRef(false);
  const bar = useRef<HTMLDivElement>(null);
  const [points, setPoints] = useState<number[][] | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [identity, setIdentity] = useState(false);
  const [returning] = useState(() => typeof window !== 'undefined' && sessionStorage.getItem('kp-intro-seen') === '1');
  const finish = useCallback(() => { if (finished.current) return; finished.current = true; progress.current = 1; sessionStorage.setItem('kp-intro-seen', '1'); onComplete(); }, [onComplete]);

  useEffect(() => { let active = true; fetch('/design-v4/logo-points.json').then(r => { if (!r.ok) throw new Error('Logo points unavailable'); return r.json(); }).then(data => { if (active) setPoints(data); }).catch(() => { if (active) finish(); }); return () => { active = false; }; }, [finish]);
  useEffect(() => {
    if (!ready) return;
    if (!intro) { progress.current = 1; return; }
    const clock = { value: 0 };
    const tween = gsap.to(clock, { value: 1, duration: returning ? 1.4 : 2.7, ease: 'power2.inOut', onUpdate: () => { progress.current = clock.value; if (bar.current) bar.current.style.transform = `scaleX(${clock.value})`; if (clock.value > .44) setIdentity(true); }, onComplete: finish });
    return () => { tween.kill(); };
  }, [ready, intro, returning, finish]);
  useEffect(() => { const hero = document.getElementById('home'); if (!hero) return; const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting)); observer.observe(hero); return () => observer.disconnect(); }, []);

  return <div className={`ribbon-shell ${intro ? 'ribbon-intro' : 'ribbon-hero'} ${returning ? 'ribbon-returning' : ''} ${identity ? 'ribbon-identity-visible' : ''}`}>
    <Image src="/design-v4/hero.png" alt="" width={512} height={512} priority className="ribbon-poster"/>
    {intro && <Image src="/design-v4/opening.png" alt="" width={512} height={512} priority className="ribbon-opening-poster"/>}
    {points && <div className="ribbon-canvas" aria-hidden="true"><Canvas frameloop={intro || visible ? 'always' : 'never'} camera={{ position: [0, 0, 7.1], fov: 42 }} dpr={quality === 'Low' ? .8 : quality === 'Balanced' ? 1 : quality === 'Ultra' ? 1.45 : 1.2} gl={{ alpha: true, antialias: quality !== 'Low', powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }} onCreated={() => { setReady(true); onReady(); }}><Scene points={points} progress={progress} intro={intro} motion={motion}/></Canvas></div>}
    {intro && <div className="ribbon-intro-ui" role="dialog" aria-modal="true" aria-label="Kavyaan Peswani opening sequence"><div className="ribbon-intro-top"><Image src="/brand/kp-mark-light.svg" alt="" width={34} height={34}/><span>THE ARCHITECTURE OF IDEAS / 001</span></div><div className="ribbon-intro-name"><span>IDEAS TAKE FORM</span><strong>KAVYAAN<br/>PESWANI<span>.</span></strong><p>Building what doesn&apos;t exist yet.</p></div><div className="ribbon-intro-bottom"><span>{ready ? 'SIGNAL → IDENTITY' : 'PREPARING VISUAL'}</span><button type="button" onClick={finish}>SKIP INTRO ↗</button></div><div className="ribbon-intro-progress" ref={bar}/></div>}
  </div>;
}
