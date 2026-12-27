// Custom 3D world for 03_fake_sun in ZeroOdds flat-toon + dark ink outline style.
// Three non-overlapping stages:
//   x =   0 : Shadowed Italian mountain village square (layered jagged Alpine peaks, warm cottage windows, clean balconies, pines, fountain, golden sunbeam)
//   x = -18 : Dark cozy stone-room hand-mirror analogy stage (wood floor/beams, flashlight clear of character, crisp single spotlight circle)
//   x = +20 : Opposite sunlit snowy peak (giant motorized 8m x 5m steel mirror + crisp snowy Alpine backdrop + cold winter sky)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '03_fake_sun/voice.wav',
  bed: null,
};

function makeCobbleTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#48515f';
  g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 16; r++) {
    for (let col = 0; col < 16; col++) {
      const ox = (r % 2) * 16;
      const shade = 88 + ((r * 19 + col * 37) % 30);
      g.fillStyle = `rgb(${shade}, ${shade + 6}, ${shade + 14})`;
      g.fillRect((col * 32 + ox) % 512 + 2, r * 32 + 2, 28, 28);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(5, 5);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeRockTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#535c6b';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 42; i++) {
    const x = (i * 97) % 512, y = (i * 131) % 512;
    const w = 60 + (i * 23) % 90, h = 28 + (i * 17) % 60;
    const s = 62 + (i * 13) % 38;
    g.fillStyle = `rgb(${s}, ${s + 7}, ${s + 16})`;
    g.fillRect(x, y, w, h);
    g.strokeStyle = 'rgba(30, 34, 44, 0.35)';
    g.lineWidth = 3;
    g.strokeRect(x, y, w, h);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeRoomWallTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#38343a';
  g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 12; r++) {
    const y = r * 43;
    const ox = (r % 2) * 32;
    for (let col = 0; col < 8; col++) {
      const s = 62 + ((r * 29 + col * 17) % 24);
      g.fillStyle = `rgb(${s + 4}, ${s}, ${s + 2})`;
      g.fillRect((col * 64 + ox) % 512 + 2, y + 2, 60, 39);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeWinterSkyTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 512;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#2e5d99');
  grad.addColorStop(0.45, '#689ad0');
  grad.addColorStop(0.8, '#bfd7ec');
  grad.addColorStop(1.0, '#e8eef5');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export const useSetData = () =>
  useMemo(() => {
    const cob = makeCobbleTex();
    const rock = makeRockTex();
    const rwall = makeRoomWallTex();
    const wsky = makeWinterSkyTex();
    return {
      cobble: lookToon(cob ? {map: cob} : {color: '#6b7584'}),
      snow: lookToon({color: '#e9f0f7'}),
      snowShade: lookToon({color: '#b8c8da'}),
      cliff: lookToon(rock ? {map: rock, color: '#6b7585'} : {color: '#525c6b'}),
      cliffDark: lookToon(rock ? {map: rock, color: '#454e5d'} : {color: '#3b4351'}),
      cliffFar: lookToon({color: '#738196'}),
      stone: lookToon({color: '#aba69c'}),
      houseA: lookToon({color: '#cfb08c'}),
      houseB: lookToon({color: '#bc8168'}),
      houseC: lookToon({color: '#93a6b4'}),
      roof: lookToon({color: '#964636'}),
      wood: lookToon({color: '#5e3f2d'}),
      woodFloor: lookToon({color: '#6d4c35'}),
      pine: lookToon({color: '#2c5445'}),
      pineLight: lookToon({color: '#3c6e59'}),
      steel: lookToon({color: '#6e7988'}, 0.9),
      steelDark: lookToon({color: '#2f3640'}, 0.6),
      mirrorWarm: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.55, 0.85)}),
      beam: new THREE.MeshBasicMaterial({color: '#ffd978', transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false}),
      sunPatch: new THREE.MeshBasicMaterial({color: '#ffe89c', transparent: true, opacity: 0.68, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}),
      spotGlow: new THREE.MeshBasicMaterial({color: '#fff1b5', transparent: true, opacity: 0.92, depthWrite: false, fog: false}),
      roomWall: lookToon(rwall ? {map: rwall} : {color: '#3f3a40'}),
      warmWin: new THREE.MeshBasicMaterial({color: new THREE.Color(1.55, 1.18, 0.62)}),
      flashBody: lookToon({color: '#2b2d34'}, 0.7),
      flashGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.85, 1.2)}),
      gold: lookToon({color: '#e0a938'}, 1.1),
      ice: lookToon({color: '#a8cbe8'}, 0.8),
      redLamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.8, 0.5, 0.35)}),
      amberLamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.35, 0.45)}),
      winterSky: new THREE.MeshBasicMaterial(wsky ? {map: wsky, fog: false} : {color: '#7da8d6', fog: false}),
    };
  }, []);

type Mats = ReturnType<typeof useSetData>;
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Pine: React.FC<{d: Mats; p: [number, number, number]; s?: number}> = ({d, p, s = 1}) => (
  <group position={p} scale={s}>
    <mesh material={d.wood} position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.14, 0.2, 1.1, 8]} /></mesh>
    <mesh material={d.pine} position={[0, 1.5, 0]} castShadow><coneGeometry args={[0.92, 1.7, 9]} /></mesh>
    <mesh material={d.pineLight} position={[0, 2.35, 0]} castShadow><coneGeometry args={[0.72, 1.5, 9]} /></mesh>
    <mesh material={d.snow} position={[0, 2.95, 0]}><coneGeometry args={[0.36, 0.65, 9]} /></mesh>
  </group>
);

const House: React.FC<{d: Mats; p: [number, number, number]; w: number; h: number; dep: number; wallMat: THREE.Material; ry?: number}> = ({d, p, w, h, dep, wallMat, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh material={wallMat} position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, dep]} /></mesh>
    {/* Sloped terracotta roof + snow cap */}
    <mesh material={d.roof} position={[0, h + 0.58, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[Math.max(w, dep) * 0.78, 1.35, 4]} /></mesh>
    <mesh material={d.snow} position={[0, h + 0.96, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[Math.max(w, dep) * 0.48, 0.64, 4]} /></mesh>
    {/* Warm glowing shuttered windows (offset cleanly off wall face) */}
    {[-w * 0.26, w * 0.26].map((wx, i) => (
      <group key={i}>
        <mesh material={d.wood} position={[wx, h * 0.64, dep / 2 + 0.03]}><boxGeometry args={[0.64, 0.84, 0.06]} /></mesh>
        <mesh material={d.warmWin} position={[wx, h * 0.64, dep / 2 + 0.068]}><boxGeometry args={[0.48, 0.66, 0.02]} /></mesh>
        {/* Crossbar mullions */}
        <mesh material={d.wood} position={[wx, h * 0.64, dep / 2 + 0.085]}><boxGeometry args={[0.5, 0.05, 0.02]} /></mesh>
        <mesh material={d.wood} position={[wx, h * 0.64, dep / 2 + 0.085]}><boxGeometry args={[0.05, 0.68, 0.02]} /></mesh>
      </group>
    ))}
    {/* Ground door */}
    <mesh material={d.wood} position={[0, 0.78, dep / 2 + 0.04]}><boxGeometry args={[0.72, 1.56, 0.06]} /></mesh>
    {/* Slim clean balcony mounted flush on the building wall (never sticking into pine trees) */}
    <mesh material={d.wood} position={[0, h * 0.42, dep / 2 + 0.20]} castShadow><boxGeometry args={[w * 0.56, 0.09, 0.34]} /></mesh>
    <mesh material={d.wood} position={[0, h * 0.42 + 0.32, dep / 2 + 0.34]}><boxGeometry args={[w * 0.56, 0.07, 0.05]} /></mesh>
    {[-w * 0.24, 0, w * 0.24].map((bx, i) => (
      <mesh key={i} material={d.wood} position={[bx, h * 0.42 + 0.16, dep / 2 + 0.34]}><boxGeometry args={[0.05, 0.32, 0.05]} /></mesh>
    ))}
  </group>
);

export const SetBefore: React.FC<P> = ({d, st}) => {
  const beamOn = st.beam > 0.01;
  const tilt = st.mirrorTilt ?? 0;
  return (
    <>
      {/* ===== LOCATION A: SHADOWED ITALIAN MOUNTAIN SQUARE (x = 0, z = 0) ===== */}
      <group position={[0, 0, 0]}>
        {/* Winter sky backdrop far behind the mountain ridges */}
        <mesh material={d.winterSky} position={[0, 12, -26]}><planeGeometry args={[60, 32]} /></mesh>

        {/* Frozen cobblestone square + snow perimeter */}
        <mesh material={d.cobble} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -1]} receiveShadow><planeGeometry args={[18, 22]} /></mesh>
        <mesh material={d.snow} position={[-6.8, 0.08, 0]} receiveShadow><boxGeometry args={[4.4, 0.16, 18]} /></mesh>
        <mesh material={d.snow} position={[6.8, 0.08, 0]} receiveShadow><boxGeometry args={[4.4, 0.16, 18]} /></mesh>
        <mesh material={d.snow} position={[0, 0.09, -8.5]} receiveShadow><boxGeometry args={[18, 0.18, 3.6]} /></mesh>

        {/* Stone village fountain (center-back) with frozen ice disc */}
        <group position={[0, 0, -4.6]}>
          <mesh material={d.stone} position={[0, 0.35, 0]} castShadow receiveShadow><cylinderGeometry args={[1.35, 1.48, 0.7, 12]} /></mesh>
          <mesh material={d.ice} position={[0, 0.68, 0]}><cylinderGeometry args={[1.18, 1.18, 0.08, 12]} /></mesh>
          <mesh material={d.stone} position={[0, 1.05, 0]} castShadow><cylinderGeometry args={[0.24, 0.34, 1.2, 10]} /></mesh>
        </group>

        {/* Italian stone houses & clean balconies framing left & right */}
        <House d={d} p={[-5.35, 0, -2.5]} w={3.6} h={4.8} dep={3.2} wallMat={d.houseA} ry={Math.PI / 2} />
        <House d={d} p={[-5.45, 0, -6.5]} w={3.4} h={5.5} dep={3.2} wallMat={d.houseB} ry={Math.PI / 2} />
        <House d={d} p={[5.35, 0, -2.5]} w={3.6} h={4.6} dep={3.2} wallMat={d.houseC} ry={-Math.PI / 2} />
        <House d={d} p={[5.45, 0, -6.5]} w={3.4} h={5.8} dep={3.2} wallMat={d.houseA} ry={-Math.PI / 2} />

        {/* Layered jagged Alpine mountain peaks & snow-capped ridges behind the square */}
        <group>
          {/* Mid-layer craggy rock peaks */}
          <mesh material={d.cliff} position={[-6.8, 6.2, -13.2]} rotation={[0, 0.3, 0]} castShadow><coneGeometry args={[5.8, 14, 6]} /></mesh>
          <mesh material={d.snow} position={[-6.8, 11.2, -13.2]} rotation={[0, 0.3, 0]}><coneGeometry args={[2.1, 4.4, 6]} /></mesh>

          <mesh material={d.cliffDark} position={[-1.8, 7.6, -15.2]} rotation={[0, -0.2, 0]} castShadow><coneGeometry args={[6.4, 17, 7]} /></mesh>
          <mesh material={d.snow} position={[-1.8, 13.7, -15.2]} rotation={[0, -0.2, 0]}><coneGeometry args={[2.3, 5.2, 7]} /></mesh>

          <mesh material={d.cliff} position={[3.6, 8.2, -16.0]} rotation={[0, 0.45, 0]} castShadow><coneGeometry args={[6.8, 18.2, 6]} /></mesh>
          <mesh material={d.snow} position={[3.6, 14.8, -16.0]} rotation={[0, 0.45, 0]}><coneGeometry args={[2.4, 5.6, 6]} /></mesh>

          <mesh material={d.cliffDark} position={[8.6, 6.0, -13.6]} rotation={[0, -0.35, 0]} castShadow><coneGeometry args={[5.5, 13.5, 6]} /></mesh>
          <mesh material={d.snow} position={[8.6, 10.9, -13.6]} rotation={[0, -0.35, 0]}><coneGeometry args={[1.9, 4.0, 6]} /></mesh>

          {/* Distant ridge silhouette */}
          <mesh material={d.cliffFar} position={[0.4, 9.8, -21.5]} rotation={[0, 0.15, 0]}><coneGeometry args={[9.5, 22, 7]} /></mesh>
          <mesh material={d.snowShade} position={[0.4, 17.5, -21.5]} rotation={[0, 0.15, 0]}><coneGeometry args={[3.4, 7.0, 7]} /></mesh>
        </group>

        {/* Pines positioned cleanly AWAY from all building walls & balconies */}
        <Pine d={d} p={[-3.1, 0, 3.65]} s={0.96} />
        <Pine d={d} p={[3.15, 0, 3.7]} s={0.94} />
        <Pine d={d} p={[-2.9, 0, -8.35]} s={1.12} />
        <Pine d={d} p={[3.0, 0, -8.25]} s={1.08} />

        {/* Giant control switch box on a wooden post (visible in flip_switch) */}
        {st.showSwitch && (
          <group position={[0.78, 0, 0.85]}>
            <mesh material={d.wood} position={[0, 0.55, 0]} castShadow><boxGeometry args={[0.16, 1.1, 0.16]} /></mesh>
            <mesh material={d.steelDark} position={[0, 1.18, 0]} castShadow><boxGeometry args={[0.42, 0.52, 0.24]} /></mesh>
            <mesh material={beamOn ? d.amberLamp : d.redLamp} position={[0, 1.32, 0.13]}><sphereGeometry args={[0.055, 10, 8]} /></mesh>
            <mesh material={d.gold} position={[0, 1.1, 0.18]} rotation={[beamOn ? -0.6 : 0.6, 0, 0]}><boxGeometry args={[0.08, 0.28, 0.08]} /></mesh>
          </group>
        )}

        {/* Golden volumetric sunbeam slamming down onto the frozen cobblestones! */}
        {beamOn && (
          <group>
            <mesh material={d.sunPatch} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0.45]} scale={[st.beam * 2.8, st.beam * 2.4, 1]}>
              <circleGeometry args={[1, 28]} />
            </mesh>
            <mesh material={d.beam} position={[2.8, 7.2, 0.1]} rotation={[0, 0, 0.37]}>
              <cylinderGeometry args={[1.1, 2.75 * st.beam, 16.5, 24, 1, true]} />
            </mesh>
          </group>
        )}
      </group>

      {/* ===== LOCATION B: COZY DARK STONE ROOM — HAND-MIRROR ANALOGY (x = -18, z = 0) ===== */}
      <group position={[-18, 0, 0]}>
        {/* Warm wooden floor + dark stone/brick room wall + timber beams */}
        <mesh material={d.woodFloor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[11, 10]} /></mesh>
        <mesh material={d.roomWall} position={[0, 3.0, -2.2]} receiveShadow><boxGeometry args={[11, 6.2, 0.4]} /></mesh>
        <mesh material={d.wood} position={[0, 0.18, -1.96]}><boxGeometry args={[11, 0.36, 0.12]} /></mesh>
        <mesh material={d.wood} position={[-3.2, 3.0, -1.92]}><boxGeometry args={[0.32, 6.2, 0.18]} /></mesh>
        <mesh material={d.wood} position={[3.2, 3.0, -1.92]}><boxGeometry args={[0.32, 6.2, 0.18]} /></mesh>
        <mesh material={d.wood} position={[0, 4.4, -1.92]}><boxGeometry args={[11, 0.28, 0.22]} /></mesh>

        {/* ONE clean crisp bounced spotlight circle on the dark stone wall */}
        <mesh material={d.spotGlow} position={[1.15 + Math.sin(tilt) * 0.45, 1.85 + Math.cos(tilt) * 0.12, -1.95]}>
          <circleGeometry args={[0.62, 32]} />
        </mesh>

        {/* Pedestal + tilting round brass hand mirror */}
        <group position={[0.1, 0, 0.35]}>
          <mesh material={d.wood} position={[0, 0.52, 0]} castShadow><cylinderGeometry args={[0.15, 0.22, 1.04, 10]} /></mesh>
          <group position={[0, 1.28, 0]} rotation={[0.12, tilt * 0.45 - 0.32, 0]}>
            <mesh material={d.gold} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.50, 0.50, 0.08, 28]} /></mesh>
            <mesh material={d.mirrorWarm} position={[0, 0, 0.05]}><circleGeometry args={[0.43, 28]} /></mesh>
          </group>
        </group>

        {/* Flashlight positioned higher & in front — beam aims cleanly at mirror, NEVER crossing character face/hat */}
        <group position={[0.92, 1.92, 1.45]} rotation={[0.38, -0.62, 0]}>
          <mesh material={d.flashBody} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.08, 0.07, 0.46, 12]} /></mesh>
          <mesh material={d.flashGlow} position={[0, 0, -0.24]} rotation={[0, Math.PI, 0]}><circleGeometry args={[0.075, 16]} /></mesh>
        </group>
        {/* Incoming beam (flashlight -> mirror) */}
        <mesh material={d.beam} position={[0.50, 1.58, 0.90]} rotation={[0.78, -0.58, 0.38]}>
          <cylinderGeometry args={[0.06, 0.20, 1.25, 14, 1, true]} />
        </mesh>
        {/* Outgoing bounced beam (mirror -> single crisp wall spotlight) */}
        <mesh material={d.beam} position={[0.64 + Math.sin(tilt) * 0.22, 1.56, -0.80]} rotation={[Math.PI / 2 + 0.22, 0, -0.44 - tilt * 0.16]}>
          <cylinderGeometry args={[0.24, 0.56, 2.45, 16, 1, true]} />
        </mesh>
      </group>

      {/* ===== LOCATION C: GIANT MOTORIZED 8m x 5m STEEL MIRROR ON OPPOSITE PEAK (x = 20, z = 0) ===== */}
      <group position={[20, 0, 0]}>
        {/* Cold crisp winter sky backdrop */}
        <mesh material={d.winterSky} position={[0, 11, -19]}><planeGeometry args={[52, 30]} /></mesh>

        {/* Snowy Alpine peaks behind the sunlit mountain slope */}
        <mesh material={d.cliffFar} position={[-6.5, 4.8, -12.5]} rotation={[0, 0.25, 0]}><coneGeometry args={[6.2, 14, 6]} /></mesh>
        <mesh material={d.snow} position={[-6.5, 9.6, -12.5]} rotation={[0, 0.25, 0]}><coneGeometry args={[2.5, 5.2, 6]} /></mesh>
        <mesh material={d.cliff} position={[5.8, 5.5, -13.5]} rotation={[0, -0.3, 0]}><coneGeometry args={[6.8, 15.5, 7]} /></mesh>
        <mesh material={d.snow} position={[5.8, 10.9, -13.5]} rotation={[0, -0.3, 0]}><coneGeometry args={[2.7, 5.8, 7]} /></mesh>
        <mesh material={d.cliffFar} position={[-0.2, 6.2, -16.2]} rotation={[0, 0.1, 0]}><coneGeometry args={[8.5, 18, 7]} /></mesh>
        <mesh material={d.snow} position={[-0.2, 12.2, -16.2]} rotation={[0, 0.1, 0]}><coneGeometry args={[3.6, 7.2, 7]} /></mesh>

        {/* Snowy sunlit peak */}
        <mesh material={d.snow} position={[0, -1.6, 0]} rotation={[0, 0.2, 0]} receiveShadow><cylinderGeometry args={[6.8, 12.0, 3.2, 9]} /></mesh>
        <Pine d={d} p={[-3.6, -0.05, 1.5]} s={0.95} />
        <Pine d={d} p={[3.9, -0.05, 1.8]} s={1.05} />
        {/* Concrete plinth + motorized steel truss legs */}
        <mesh material={d.stone} position={[0, 0.32, -0.6]} castShadow receiveShadow><boxGeometry args={[4.4, 0.64, 2.2]} /></mesh>
        {[-1.55, 1.55].map((lx) => (
          <mesh key={lx} material={d.steelDark} position={[lx, 1.55, -0.6]} castShadow><boxGeometry args={[0.32, 2.4, 0.38]} /></mesh>
        ))}
        {/* Tracking motor box */}
        <mesh material={d.steel} position={[0, 1.18, -0.6]} castShadow><boxGeometry args={[1.25, 0.72, 0.92]} /></mesh>
        <mesh material={d.amberLamp} position={[0.4, 1.31, -0.12]}><sphereGeometry args={[0.08, 10, 8]} /></mesh>
        {/* Giant motorized steel mirror frame */}
        <group position={[0, 3.05, -0.6]} rotation={[-0.20 + Math.sin(tilt) * 0.12, -0.22 + tilt * 0.24, 0]}>
          <mesh material={d.steelDark} castShadow><boxGeometry args={[4.8, 3.05, 0.22]} /></mesh>
          <mesh material={d.steel} position={[0, 0, 0.06]}><boxGeometry args={[4.5, 2.75, 0.16]} /></mesh>
          <mesh material={d.mirrorWarm} position={[0, 0, 0.16]}><planeGeometry args={[4.25, 2.52]} /></mesh>
          {[-1.4, 0, 1.4].map((mx) => (
            <mesh key={mx} material={d.steelDark} position={[mx, 0, 0.18]}><boxGeometry args={[0.07, 2.56, 0.04]} /></mesh>
          ))}
          <mesh material={d.steelDark} position={[0, 0, 0.18]}><boxGeometry args={[4.28, 0.07, 0.04]} /></mesh>
          {/* Giant golden reflected beam shooting toward the village */}
          <mesh material={d.beam} position={[0, -0.2, 4.2]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.35, 0.85, 8.2, 20, 1, true]} />
          </mesh>
        </group>
      </group>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
