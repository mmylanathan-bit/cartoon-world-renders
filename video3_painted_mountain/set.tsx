// Rich painted Cartoon World 3D sets for video3_painted_mountain (ZeroOdds 2D-in-3D style, plum ink #241726):
//   x =   0 : Set 1 — HOOK (layered jagged Andean rock face, organic whitewash brushstrokes, dripping brush, tipped bucket + splatter)
//   x =  24 : Set 2 — ANDES VALLEY (dry highland basin, jagged baking black peak, adobe huts, boulders, harsh golden sun)
//   x = -24 : Set 3 — SCIENCE PANEL (wainscoted conference hall, window w/ peaks, climate chart, desk trim, mugs, lab-coat scientists)
//   x =  48 : Set 4 — ANALOGY (authentic ZeroOdds black-shirt w/ heat squiggles & sweat drop vs white-shirt w/ golden reflection arrows)
//   x = -48 : Set 5a — WORLD BANK PODIUM (crisp readable "$200,000" grant check signTex)
//   x =  72 : Set 5b — STAGGERED CREW PAINTING (huge jagged Andean slope transforming organically bright white + rollers/brushes)
//   x =  96 : Set 6 — PAYOFF (textured half-black / half-white jagged Andean range + crisp "-30°F COOLER ROCK" thermometer sign)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'video3_painted_mountain/voice.wav',
  bed: null,
};

const INK = '#241726';
const FACE = '#fdf9f6';

function ctex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, repeatX = 1, repeatY = 1) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeatX > 1 || repeatY > 1) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
  }
  return t;
}

/** Painted Andean stone/rock texture with strata shading, cracks, and subtle plum ink lines */
function makeRockTex(base: string, light: string, dark: string) {
  return ctex(512, 512, (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    // Broad angular rock facet shading
    for (let i = 0; i < 28; i++) {
      const x = (i * 97) % w, y = (i * 61) % h;
      const pw = 65 + (i % 4) * 35, ph = 55 + (i % 3) * 40;
      g.fillStyle = i % 2 === 0 ? light : dark;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + pw * 0.7, y - 14);
      g.lineTo(x + pw, y + ph * 0.65);
      g.lineTo(x + pw * 0.25, y + ph);
      g.closePath();
      g.fill();
    }
    // Horizontal strata bands
    g.strokeStyle = dark;
    g.lineWidth = 6;
    for (let y = 40; y < h; y += 64) {
      g.beginPath(); g.moveTo(0, y);
      for (let x = 0; x <= w; x += 64) g.lineTo(x, y + ((x * 13 + y) % 18) - 9);
      g.stroke();
    }
    // Crisp plum-ink geological cracks
    g.strokeStyle = 'rgba(36,23,38,0.52)';
    g.lineWidth = 3;
    for (let i = 0; i < 26; i++) {
      let x = (i * 73) % w, y = (i * 113) % h;
      g.beginPath(); g.moveTo(x, y);
      for (let s = 0; s < 4; s++) {
        x += ((i * 29 + s * 37) % 60) - 30;
        y += 18 + ((i * 17 + s * 23) % 34);
        g.lineTo(x, y);
      }
      g.stroke();
    }
  });
}

/** Organic chalky lime whitewash texture with visible brush-stroke ridges */
function makeWhitewashTex() {
  return ctex(512, 512, (g, w, h) => {
    g.fillStyle = '#f2f5fa';
    g.fillRect(0, 0, w, h);
    // Directional wide paintbrush streaks
    for (let i = 0; i < 85; i++) {
      const x = (i * 67) % w, y = (i * 43) % h;
      const len = 70 + (i % 5) * 28;
      g.strokeStyle = i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#dde4ee' : '#e8edf5';
      g.lineWidth = 10 + (i % 4) * 5;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + len * 0.75, y - len * 0.45);
      g.stroke();
    }
    // Subtle dark rock peeking through edges/cracks
    g.strokeStyle = 'rgba(48,54,66,0.22)';
    g.lineWidth = 3;
    for (let i = 0; i < 18; i++) {
      const x = (i * 97) % w, y = (i * 83) % h;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 32, y + 48); g.stroke();
    }
  });
}

/** Rich Andean highland ground: packed dirt, stone pebbles, subtle cracks & grass hints */
function makeHighlandGroundTex() {
  return ctex(512, 512, (g, w, h) => {
    g.fillStyle = '#9e8466';
    g.fillRect(0, 0, w, h);
    // Broad tonal dirt patches
    for (let i = 0; i < 42; i++) {
      g.fillStyle = i % 2 === 0 ? '#8c7256' : '#ae9476';
      g.beginPath();
      g.ellipse((i * 89) % w, (i * 127) % h, 28 + (i % 24), 16 + (i % 16), (i % 5) * 0.4, 0, Math.PI * 2);
      g.fill();
    }
    // Painted cobble pebbles with subtle plum ink outlines
    for (let i = 0; i < 95; i++) {
      const x = (i * 71 + 19) % w, y = (i * 107 + 31) % h;
      const rx = 5 + (i % 9), ry = 4 + (i % 6);
      g.fillStyle = i % 3 === 0 ? '#706a68' : i % 3 === 1 ? '#877f78' : '#b2a696';
      g.beginPath(); g.ellipse(x, y, rx, ry, (i % 7) * 0.5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(36,23,38,0.45)'; g.lineWidth = 1.6; g.stroke();
    }
    // Subtle grass tuft flecks
    for (let i = 0; i < 40; i++) {
      const x = (i * 131 + 7) % w, y = (i * 59 + 11) % h;
      g.strokeStyle = i % 2 === 0 ? '#78723d' : '#968b4a';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(x, y); g.lineTo(x - 4, y - 9);
      g.moveTo(x, y); g.lineTo(x + 2, y - 11);
      g.moveTo(x, y); g.lineTo(x + 7, y - 7);
      g.stroke();
    }
  }, 3, 18);
}

function makeCheckTex() {
  return ctex(1024, 512, (g, w, h) => {
    g.fillStyle = '#f4f8f0';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#2b5f48';
    g.lineWidth = 22;
    g.strokeRect(20, 20, w - 40, h - 40);
    g.strokeStyle = INK;
    g.lineWidth = 6;
    g.strokeRect(42, 42, w - 84, h - 84);
    g.fillStyle = '#2b5f48';
    g.font = '900 66px "Archivo Black", sans-serif';
    g.textAlign = 'center';
    g.fillText('WORLD BANK', w / 2, 145);
    g.fillStyle = '#1e2530';
    g.font = '900 132px "Archivo Black", sans-serif';
    g.fillText('$200,000', w / 2, 315);
    g.fillStyle = '#b2391f';
    g.font = '800 44px "Archivo Black", sans-serif';
    g.fillText('CLIMATE GRANT AWARD', w / 2, 412);
  });
}

function makeThermoTex() {
  return ctex(768, 512, (g, w, h) => {
    g.fillStyle = '#eaf4ff';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = INK;
    g.lineWidth = 22;
    g.strokeRect(18, 18, w - 36, h - 36);
    // Crisp blue thermometer icon on left
    g.fillStyle = '#2f6fc4';
    g.fillRect(92, 95, 44, 210);
    g.beginPath(); g.arc(114, 330, 52, 0, Math.PI * 2); g.fill();
    g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
    // Bold -30°F text
    g.fillStyle = '#124a96';
    g.font = '900 164px "Archivo Black", sans-serif';
    g.textAlign = 'left';
    g.fillText('-30°F', 200, 275);
    g.fillStyle = INK;
    g.font = '800 54px "Archivo Black", sans-serif';
    g.fillText('COOLER ROCK', 205, 365);
  });
}

function makeEaselTex() {
  return ctex(512, 512, (g, w, h) => {
    g.fillStyle = '#c8dff5';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = INK; g.lineWidth = 18; g.strokeRect(10, 10, w - 20, h - 20);
    // Half black, half bright white mountain sketch
    g.fillStyle = '#2c2f36';
    g.beginPath(); g.moveTo(60, 415); g.lineTo(256, 85); g.lineTo(256, 415); g.closePath(); g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath(); g.moveTo(256, 85); g.lineTo(452, 415); g.lineTo(256, 415); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 12;
    g.beginPath(); g.moveTo(60, 415); g.lineTo(256, 85); g.lineTo(452, 415); g.closePath(); g.stroke();
    g.fillStyle = INK;
    g.font = '900 48px "Archivo Black", sans-serif';
    g.textAlign = 'center';
    g.fillText('PAINT WHITE!', w / 2, 476);
  });
}

function makeWindowTex() {
  return ctex(512, 384, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#4f92df'); gr.addColorStop(1, '#cbe3f8');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // Jagged peaks seen outside conference window
    g.fillStyle = '#485060';
    g.beginPath(); g.moveTo(0, h); g.lineTo(110, 140); g.lineTo(220, 260); g.lineTo(350, 95); g.lineTo(w, 220); g.lineTo(w, h); g.closePath(); g.fill();
    // Snow caps
    g.fillStyle = '#f2f6fc';
    g.beginPath(); g.moveTo(110, 140); g.lineTo(80, 195); g.lineTo(145, 190); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(350, 95); g.lineTo(308, 165); g.lineTo(392, 162); g.closePath(); g.fill();
    // Window frame & mullions
    g.strokeStyle = '#5a3a22'; g.lineWidth = 22; g.strokeRect(0, 0, w, h);
    g.lineWidth = 14;
    g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  });
}

function makeChartTex() {
  return ctex(384, 384, (g, w, h) => {
    g.fillStyle = '#f6efe0'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#5a3a22'; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18);
    g.fillStyle = INK; g.font = '800 32px "Archivo Black", sans-serif'; g.textAlign = 'center';
    g.fillText('GLACIER LOSS', w / 2, 62);
    // Stylized globe/grid
    g.fillStyle = '#5998c5'; g.beginPath(); g.arc(192, 185, 85, 0, Math.PI * 2); g.fill();
    g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
    g.fillStyle = '#7da868';
    g.beginPath(); g.arc(170, 165, 32, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(215, 215, 24, 38, 0.3, 0, Math.PI * 2); g.fill();
    // Downward temp/ice bar chart
    g.fillStyle = '#c8432a'; g.fillRect(88, 305, 208, 22);
    g.fillStyle = '#2f6fc4'; g.fillRect(88, 305, 76, 22);
  });
}

function makeSkyTex() {
  return ctex(64, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, '#2e72c8');
    gr.addColorStop(0.42, '#69a9e8');
    gr.addColorStop(0.82, '#c8e0f6');
    gr.addColorStop(1.0, '#f0e7d8');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  });
}

/** Authentic ZeroOdds Canvas2D character sprite (plum ink #241726, near-white #fdf9f6 bean head, stick limbs) */
function makeZeroOddsCharTex(opts: {
  coat: string;
  shirt: string;
  tie?: string;
  hair: 'bald' | 'brown' | 'short';
  glasses?: boolean;
  expr: 'laugh' | 'grin' | 'pained';
  pointLeft?: boolean;
  clipboard?: boolean;
  labCoat?: boolean;
  sweatDrop?: boolean;
  heatSquiggles?: boolean;
}) {
  return ctex(512, 768, (g, w, h) => {
    const cx = w / 2;
    g.lineCap = 'round';
    g.lineJoin = 'round';

    // Legs (dark stick legs + ball shoes)
    g.strokeStyle = INK; g.lineWidth = 18;
    g.beginPath();
    g.moveTo(cx - 46, 565); g.lineTo(cx - 52, 705);
    g.moveTo(cx + 46, 565); g.lineTo(cx + 52, 705);
    g.stroke();
    g.fillStyle = '#2d2326';
    g.beginPath(); g.ellipse(cx - 64, 712, 34, 18, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(cx + 64, 712, 34, 18, 0, 0, Math.PI * 2); g.fill();

    // Arms behind/side of torso
    g.strokeStyle = INK; g.lineWidth = 18;
    g.beginPath();
    if (opts.pointLeft) {
      g.moveTo(cx - 98, 395); g.lineTo(cx - 210, 355);
      g.moveTo(cx + 98, 395); g.lineTo(cx + 150, 495);
    } else if (opts.expr === 'pained') {
      g.moveTo(cx - 98, 395); g.lineTo(cx - 172, 315);
      g.moveTo(cx + 98, 395); g.lineTo(cx + 172, 315);
    } else if (opts.expr === 'laugh') {
      g.moveTo(cx - 98, 395); g.lineTo(cx - 160, 465);
      g.moveTo(cx + 98, 395); g.lineTo(cx + 165, 455);
    } else {
      g.moveTo(cx - 98, 395); g.lineTo(cx - 160, 505);
      g.moveTo(cx + 98, 395); g.lineTo(cx + 160, 505);
    }
    g.stroke();

    // Ball hands
    g.fillStyle = INK;
    if (opts.pointLeft) {
      g.beginPath(); g.arc(cx - 215, 353, 20, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 152, 498, 19, 0, Math.PI * 2); g.fill();
    } else if (opts.expr === 'pained') {
      g.beginPath(); g.arc(cx - 175, 312, 19, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 175, 312, 19, 0, Math.PI * 2); g.fill();
    } else if (opts.expr === 'laugh') {
      g.beginPath(); g.arc(cx - 162, 468, 19, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 167, 458, 19, 0, Math.PI * 2); g.fill();
    } else {
      g.beginPath(); g.arc(cx - 162, 508, 19, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 162, 508, 19, 0, Math.PI * 2); g.fill();
    }

    // Clipboard prop for scientist
    if (opts.clipboard) {
      g.save();
      g.translate(cx + 148, 488);
      g.rotate(0.22);
      g.fillStyle = '#a07246'; g.strokeStyle = INK; g.lineWidth = 8;
      g.fillRect(-38, -50, 76, 102); g.strokeRect(-38, -50, 76, 102);
      g.fillStyle = '#f8f8f5'; g.fillRect(-28, -36, 56, 78);
      g.restore();
    }

    // Torso / Shirt / Lab coat (sack silhouette with heavy plum ink)
    g.fillStyle = opts.coat;
    g.strokeStyle = INK;
    g.lineWidth = 14;
    g.beginPath();
    g.roundRect(cx - 110, 345, 220, 238, [68, 68, 42, 42]);
    g.fill();
    g.stroke();

    if (opts.labCoat) {
      // Inner shirt V + lapel + pocket pen
      g.fillStyle = opts.shirt;
      g.beginPath();
      g.moveTo(cx - 38, 348); g.lineTo(cx + 38, 348); g.lineTo(cx, 485); g.closePath();
      g.fill();
      g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
      if (opts.tie) {
        g.fillStyle = opts.tie;
        g.beginPath();
        g.moveTo(cx - 12, 372); g.lineTo(cx + 12, 372); g.lineTo(cx + 16, 455); g.lineTo(cx, 476); g.lineTo(cx - 16, 455); g.closePath();
        g.fill(); g.stroke();
      }
      // Coat center seam & pocket
      g.beginPath(); g.moveTo(cx, 485); g.lineTo(cx, 580); g.stroke();
      g.fillStyle = '#d8e0e8';
      g.fillRect(cx + 34, 446, 48, 38); g.strokeRect(cx + 34, 446, 48, 38);
      g.fillStyle = '#c8432a'; g.fillRect(cx + 46, 425, 10, 24);
      g.fillStyle = '#2f6fc4'; g.fillRect(cx + 62, 428, 10, 21);
    } else {
      // Clean collared shirt neck trim
      g.fillStyle = opts.shirt === '#1e2028' ? '#2c303c' : '#e6ebf2';
      g.beginPath();
      g.moveTo(cx - 42, 348); g.lineTo(cx, 386); g.lineTo(cx + 42, 348);
      g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
    }

    // Wavy red/orange heat absorption squiggles onto black shirt chest
    if (opts.heatSquiggles) {
      for (const sx of [cx - 56, cx, cx + 56]) {
        g.strokeStyle = '#ff5a1f';
        g.lineWidth = 11;
        g.beginPath();
        g.moveTo(sx, 28);
        g.quadraticCurveTo(sx + 22, 72, sx, 118);
        g.quadraticCurveTo(sx - 22, 164, sx, 206);
        g.stroke();
        // Shorter lower heat arrow hitting chest
        g.strokeStyle = '#ff8a1f';
        g.lineWidth = 10;
        g.beginPath();
        g.moveTo(sx + 10, 392);
        g.quadraticCurveTo(sx - 12, 430, sx + 8, 468);
        g.stroke();
        // Little downward arrow tip
        g.fillStyle = '#ff5a1f';
        g.beginPath();
        g.moveTo(sx + 8, 482); g.lineTo(sx - 8, 456); g.lineTo(sx + 24, 456); g.closePath();
        g.fill();
      }
    }

    // Bean head (near-white #fdf9f6, heavy plum ink outline)
    g.fillStyle = FACE;
    g.strokeStyle = INK;
    g.lineWidth = 15;
    g.beginPath();
    g.ellipse(cx, 212, 148, 138, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Hair styles (NO fedoras!)
    if (opts.hair === 'bald') {
      // Grey side tufts for bald professor
      g.fillStyle = '#b4b8c2'; g.strokeStyle = INK; g.lineWidth = 10;
      g.beginPath(); g.ellipse(cx - 140, 198, 26, 48, -0.15, 0, Math.PI * 2); g.fill(); g.stroke();
      g.beginPath(); g.ellipse(cx + 140, 198, 26, 48, 0.15, 0, Math.PI * 2); g.fill(); g.stroke();
    } else if (opts.hair === 'brown') {
      // Swept professor hair
      g.fillStyle = '#5a3a24'; g.strokeStyle = INK; g.lineWidth = 11;
      g.beginPath();
      g.moveTo(cx - 142, 178);
      g.quadraticCurveTo(cx - 110, 56, cx + 10, 62);
      g.quadraticCurveTo(cx + 135, 68, cx + 142, 176);
      g.quadraticCurveTo(cx + 45, 118, cx - 35, 134);
      g.quadraticCurveTo(cx - 95, 142, cx - 142, 178);
      g.closePath();
      g.fill(); g.stroke();
    } else {
      // Clean short hair cap for analogy characters
      g.fillStyle = '#3a2b24'; g.strokeStyle = INK; g.lineWidth = 10;
      g.beginPath();
      g.arc(cx, 185, 142, Math.PI * 1.04, Math.PI * 1.96);
      g.quadraticCurveTo(cx + 45, 112, cx - 55, 126);
      g.closePath();
      g.fill(); g.stroke();
    }

    // Eyes & eyebrows
    g.strokeStyle = INK; g.fillStyle = INK;
    if (opts.expr === 'laugh') {
      // Happy squeezed laughing eyes + raised brows
      g.lineWidth = 11;
      g.beginPath(); g.arc(cx - 52, 208, 24, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
      g.beginPath(); g.arc(cx + 52, 208, 24, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
      g.lineWidth = 12;
      g.beginPath(); g.moveTo(cx - 82, 152); g.lineTo(cx - 26, 166); g.stroke();
      g.beginPath(); g.moveTo(cx + 82, 152); g.lineTo(cx + 26, 166); g.stroke();
      // Big open laughing mouth w/ white teeth & red tongue
      g.fillStyle = '#5c1824'; g.strokeStyle = INK; g.lineWidth = 10;
      g.beginPath(); g.arc(cx, 256, 56, 0, Math.PI); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#ffffff'; g.fillRect(cx - 46, 256, 92, 18);
      g.fillStyle = '#e0606b'; g.beginPath(); g.ellipse(cx, 294, 28, 14, 0, 0, Math.PI * 2); g.fill();
    } else if (opts.expr === 'pained') {
      // Tight grimacing eyes + angled worried brows
      g.lineWidth = 12;
      g.beginPath();
      g.moveTo(cx - 72, 194); g.lineTo(cx - 32, 208); g.lineTo(cx - 72, 222);
      g.moveTo(cx + 72, 194); g.lineTo(cx + 32, 208); g.lineTo(cx + 72, 222);
      g.stroke();
      g.beginPath(); g.moveTo(cx - 82, 166); g.lineTo(cx - 26, 152); g.stroke();
      g.beginPath(); g.moveTo(cx + 82, 166); g.lineTo(cx + 26, 152); g.stroke();
      // Grimacing wavy mouth
      g.lineWidth = 12;
      g.beginPath();
      g.moveTo(cx - 52, 274);
      g.quadraticCurveTo(cx - 22, 252, cx, 274);
      g.quadraticCurveTo(cx + 22, 294, cx + 52, 268);
      g.stroke();
    } else {
      // Wide cool grin eyes + big smile
      g.fillStyle = '#ffffff'; g.lineWidth = 9;
      g.beginPath(); g.arc(cx - 50, 205, 22, 0, Math.PI * 2); g.fill(); g.stroke();
      g.beginPath(); g.arc(cx + 50, 205, 22, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = INK;
      g.beginPath(); g.arc(cx - 48, 205, 9, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 48, 205, 9, 0, Math.PI * 2); g.fill();
      g.lineWidth = 11;
      g.beginPath(); g.moveTo(cx - 78, 164); g.lineTo(cx - 28, 156); g.stroke();
      g.beginPath(); g.moveTo(cx + 78, 164); g.lineTo(cx + 28, 156); g.stroke();
      g.fillStyle = '#ffffff'; g.lineWidth = 10;
      g.beginPath(); g.arc(cx, 254, 48, 0.08 * Math.PI, 0.92 * Math.PI); g.closePath(); g.fill(); g.stroke();
    }

    // Round glasses for scientists
    if (opts.glasses) {
      g.strokeStyle = INK; g.lineWidth = 9;
      g.beginPath(); g.arc(cx - 50, 206, 36, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(cx + 50, 206, 36, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(cx - 14, 206); g.lineTo(cx + 14, 206); g.stroke();
    }

    // Single clean forehead sweat drop (NOT two blue dots on the sides!)
    if (opts.sweatDrop) {
      g.fillStyle = '#4ec4ff'; g.strokeStyle = INK; g.lineWidth = 7;
      g.beginPath();
      g.moveTo(cx + 68, 118);
      g.quadraticCurveTo(cx + 96, 160, cx + 68, 174);
      g.quadraticCurveTo(cx + 40, 160, cx + 68, 118);
      g.closePath();
      g.fill(); g.stroke();
    }
  });
}

function makeParkGrassTex() {
  return ctex(512, 512, (g, w, h) => {
    g.fillStyle = '#6da847';
    g.fillRect(0, 0, w, h);
    // Warm sunlit patches
    for (let i = 0; i < 38; i++) {
      g.fillStyle = i % 2 === 0 ? '#7ab850' : '#5e963c';
      g.beginPath();
      g.ellipse((i * 83) % w, (i * 119) % h, 36 + (i % 26), 20 + (i % 14), (i % 5) * 0.35, 0, Math.PI * 2);
      g.fill();
    }
    // Painted grass blade tufts
    for (let i = 0; i < 120; i++) {
      const x = (i * 67 + 13) % w, y = (i * 101 + 29) % h;
      g.strokeStyle = i % 2 === 0 ? '#4d7f30' : '#8fd05b';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(x, y); g.lineTo(x - 5, y - 12);
      g.moveTo(x, y); g.lineTo(x + 1, y - 15);
      g.moveTo(x, y); g.lineTo(x + 7, y - 11);
      g.stroke();
    }
    // Tiny sunlit clover/pebble accents
    for (let i = 0; i < 24; i++) {
      g.fillStyle = i % 3 === 0 ? '#fff5c8' : '#e6d8a8';
      g.beginPath();
      g.arc((i * 137 + 23) % w, (i * 89 + 41) % h, 3.5, 0, Math.PI * 2);
      g.fill();
    }
  }, 4, 16);
}

export const useSetData = () =>
  useMemo(() => {
    const rockDarkTex = makeRockTex('#3a3e48', '#4d5360', '#24272f');
    const rockMidTex = makeRockTex('#4d525e', '#626876', '#323640');
    const rockFarTex = makeRockTex('#5f6778', '#747d91', '#454c5a');
    const whitewashTex = makeWhitewashTex();
    const groundTex = makeHighlandGroundTex();
    const grassTex = makeParkGrassTex();
    const check = makeCheckTex();
    const thermo = makeThermoTex();
    const easel = makeEaselTex();
    const winTex = makeWindowTex();
    const chartTex = makeChartTex();
    const sky = makeSkyTex();

    const sci1Tex = makeZeroOddsCharTex({coat: '#f4f6f9', shirt: '#3b6a94', tie: '#c8432a', hair: 'bald', glasses: true, expr: 'laugh', pointLeft: true, labCoat: true});
    const sci2Tex = makeZeroOddsCharTex({coat: '#8b93a0', shirt: '#f4f4ef', tie: '#2b5f48', hair: 'brown', glasses: true, expr: 'grin', clipboard: true, labCoat: true});
    const blackGuyTex = makeZeroOddsCharTex({coat: '#1e2028', shirt: '#1e2028', hair: 'short', expr: 'pained', sweatDrop: true, heatSquiggles: true});
    const whiteGuyTex = makeZeroOddsCharTex({coat: '#f8fafc', shirt: '#f8fafc', hair: 'short', expr: 'grin'});

    const spriteMat = (t: THREE.CanvasTexture | null) =>
      new THREE.MeshBasicMaterial({map: t ?? undefined, transparent: true, alphaTest: 0.45, side: THREE.DoubleSide});

    return {
      rockDark: lookToon(rockDarkTex ? {map: rockDarkTex} : {color: '#3a3e48'}),
      rockMid: lookToon(rockMidTex ? {map: rockMidTex} : {color: '#4d525e'}),
      rockFar: lookToon(rockFarTex ? {map: rockFarTex} : {color: '#5f6778'}),
      whitewash: lookToon(whitewashTex ? {map: whitewashTex} : {color: '#f2f5fa'}),
      whitePaint: lookToon({color: '#f7f9fc'}),
      ground: lookToon(groundTex ? {map: groundTex} : {color: '#9e8466'}),
      parkGrass: lookToon(grassTex ? {map: grassTex} : {color: '#6da847'}),
      contactShadow: new THREE.MeshBasicMaterial({color: '#233b18', transparent: true, opacity: 0.36}),
      carpetRed: lookToon({color: '#b02828'}),
      carpetGold: lookToon({color: '#e8b838'}),
      stageStone: lookToon({color: '#c2bab0'}),
      stageStoneDark: lookToon({color: '#8f877c'}),
      grassTuft: lookToon({color: '#887e42'}),
      adobe: lookToon({color: '#d9c4a3'}),
      roof: lookToon({color: '#b55635'}),
      cloud: new THREE.MeshBasicMaterial({color: '#f6f9fe'}),
      roomWall: lookToon({color: '#dfd2be'}),
      wainscot: lookToon({color: '#6e4c32'}),
      roomFloor: lookToon({color: '#8f6744'}),
      wood: lookToon({color: '#6b472e'}),
      woodLight: lookToon({color: '#a87444'}),
      mug: lookToon({color: '#f2f0ea'}),
      steel: lookToon({color: '#7c8694'}, 0.9),
      sunGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.75, 0.9)}),
      arrowGold: new THREE.MeshBasicMaterial({color: '#ffbe28'}),
      sky: new THREE.MeshBasicMaterial(sky ? {map: sky, fog: false} : {color: '#6ea8e5', fog: false}),
      checkMat: lookToon(check ? {map: check} : {color: '#f4f8f0'}),
      thermoMat: lookToon(thermo ? {map: thermo} : {color: '#eaf4ff'}),
      easelMat: lookToon(easel ? {map: easel} : {color: '#c8dff5'}),
      winMat: new THREE.MeshBasicMaterial(winTex ? {map: winTex} : {color: '#7cb5ec'}),
      chartMat: lookToon(chartTex ? {map: chartTex} : {color: '#f6efe0'}),
      sci1Mat: spriteMat(sci1Tex),
      sci2Mat: spriteMat(sci2Tex),
      blackGuyMat: spriteMat(blackGuyTex),
      whiteGuyMat: spriteMat(whiteGuyTex),
      bucketMetal: lookToon({color: '#adb6c4'}, 0.8),
      greenAccent: lookToon({color: '#2e6b54'}),
      stageFloor: lookToon({color: '#dde4ee'}),
    };
  }, []);

type Mats = ReturnType<typeof useSetData>;
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

/** Irregular jagged rocky peak cluster (NEVER a plain smooth 4-sided pyramid!) */
const RockyPeak: React.FC<{d: Mats; p: [number, number, number]; s?: number; mat?: THREE.Material; rotY?: number}> = ({d, p, s = 1, mat, rotY = 0}) => {
  const m = mat ?? d.rockDark;
  return (
    <group position={p} rotation={[0, rotY, 0]} scale={[s, s, s]}>
      {/* Main craggy stepped summit */}
      <mesh material={m} position={[0, 3.1, 0]} scale={[1.35, 1.85, 0.85]} castShadow receiveShadow><dodecahedronGeometry args={[2.1, 0]} /></mesh>
      {/* Side buttress ridges */}
      <mesh material={m} position={[-2.1, 2.0, 0.45]} rotation={[0.1, 0.4, 0.25]} scale={[1.15, 1.4, 0.8]} castShadow><dodecahedronGeometry args={[1.65, 0]} /></mesh>
      <mesh material={m} position={[2.25, 1.8, 0.35]} rotation={[-0.08, -0.35, -0.22]} scale={[1.2, 1.32, 0.82]} castShadow><dodecahedronGeometry args={[1.7, 0]} /></mesh>
      {/* Lower rocky ledges */}
      <mesh material={m} position={[-0.85, 1.15, 1.1]} rotation={[0.15, 0.2, 0.1]} scale={[1.45, 0.9, 0.85]}><dodecahedronGeometry args={[1.35, 0]} /></mesh>
      <mesh material={m} position={[1.15, 1.0, 1.05]} rotation={[-0.1, -0.25, -0.15]} scale={[1.4, 0.82, 0.85]}><dodecahedronGeometry args={[1.3, 0]} /></mesh>
      {/* Sharp jagged summit crag */}
      <mesh material={m} position={[0.15, 5.7, -0.1]} rotation={[0.06, 0.3, -0.08]} scale={[0.95, 1.35, 0.72]}><dodecahedronGeometry args={[1.15, 0]} /></mesh>
    </group>
  );
};

/** Organic overlapping whitewash painted rock slabs hugging a jagged slope */
const WhitewashCluster: React.FC<{d: Mats; p: [number, number, number]; s?: number}> = ({d, p, s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    <mesh material={d.whitewash} position={[0, 1.8, 0]} rotation={[0.1, 0.2, -0.12]} scale={[1.35, 1.45, 0.42]}><dodecahedronGeometry args={[1.25, 0]} /></mesh>
    <mesh material={d.whitewash} position={[-1.05, 1.1, 0.12]} rotation={[-0.12, 0.35, 0.18]} scale={[1.15, 0.95, 0.38]}><dodecahedronGeometry args={[1.05, 0]} /></mesh>
    <mesh material={d.whitewash} position={[1.1, 1.35, 0.08]} rotation={[0.08, -0.28, -0.16]} scale={[1.1, 1.05, 0.38]}><dodecahedronGeometry args={[1.0, 0]} /></mesh>
    <mesh material={d.whitewash} position={[0.25, 3.05, -0.08]} rotation={[0.15, 0.1, 0.08]} scale={[0.95, 1.05, 0.36]}><dodecahedronGeometry args={[0.9, 0]} /></mesh>
    <mesh material={d.whitewash} position={[-0.55, 2.45, 0.05]} rotation={[-0.08, -0.2, 0.22]} scale={[0.85, 0.9, 0.35]}><dodecahedronGeometry args={[0.82, 0]} /></mesh>
  </group>
);

const Cloud: React.FC<{d: Mats; p: [number, number, number]; s?: number}> = ({d, p, s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    <mesh material={d.cloud} position={[0, 0, 0]} scale={[1.4, 0.72, 0.6]}><sphereGeometry args={[0.95, 14, 10]} /></mesh>
    <mesh material={d.cloud} position={[-0.95, -0.12, 0]} scale={[1.0, 0.6, 0.55]}><sphereGeometry args={[0.75, 12, 10]} /></mesh>
    <mesh material={d.cloud} position={[0.98, -0.1, 0]} scale={[1.05, 0.62, 0.55]}><sphereGeometry args={[0.78, 12, 10]} /></mesh>
    <mesh material={d.cloud} position={[0.25, 0.42, 0]} scale={[0.9, 0.65, 0.5]}><sphereGeometry args={[0.72, 12, 10]} /></mesh>
  </group>
);

const Boulder: React.FC<{d: Mats; p: [number, number, number]; s?: number}> = ({d, p, s = 1}) => (
  <mesh material={d.rockMid} position={p} scale={[1.25 * s, 0.72 * s, 0.95 * s]} rotation={[0.2, s * 1.1, 0.1]} castShadow receiveShadow>
    <dodecahedronGeometry args={[0.45, 0]} />
  </mesh>
);

const GrassTuft: React.FC<{d: Mats; p: [number, number, number]; s?: number}> = ({d, p, s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    <mesh material={d.grassTuft} position={[0, 0.14, 0]} rotation={[0, 0, 0.25]}><coneGeometry args={[0.045, 0.3, 5]} /></mesh>
    <mesh material={d.grassTuft} position={[0.06, 0.12, 0.03]} rotation={[0.1, 0, -0.22]}><coneGeometry args={[0.04, 0.26, 5]} /></mesh>
    <mesh material={d.grassTuft} position={[-0.06, 0.11, -0.02]} rotation={[-0.1, 0, 0.38]}><coneGeometry args={[0.04, 0.24, 5]} /></mesh>
  </group>
);

const FencePost: React.FC<{d: Mats; p: [number, number, number]}> = ({d, p}) => (
  <group position={p}>
    <mesh material={d.wood} position={[0, 0.42, 0]} castShadow><boxGeometry args={[0.11, 0.84, 0.11]} /></mesh>
    <mesh material={d.wood} position={[0.95, 0.42, 0]} castShadow><boxGeometry args={[0.11, 0.84, 0.11]} /></mesh>
    <mesh material={d.woodLight} position={[0.475, 0.58, 0]}><boxGeometry args={[1.05, 0.07, 0.06]} /></mesh>
    <mesh material={d.woodLight} position={[0.475, 0.34, 0]}><boxGeometry args={[1.05, 0.07, 0.06]} /></mesh>
  </group>
);

const AdobeHut: React.FC<{d: Mats; p: [number, number, number]; s?: number}> = ({d, p, s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    <mesh material={d.adobe} position={[0, 0.55, 0]} castShadow><boxGeometry args={[1.45, 1.1, 1.1]} /></mesh>
    <mesh material={d.roof} position={[0, 1.28, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[1.18, 0.58, 4]} /></mesh>
    <mesh material={d.wood} position={[0, 0.35, 0.56]}><boxGeometry args={[0.32, 0.68, 0.05]} /></mesh>
  </group>
);

const PaintBucket: React.FC<{d: Mats; p: [number, number, number]; r?: [number, number, number]; splatter?: boolean}> = ({d, p, r = [0, 0, 0], splatter}) => (
  <group position={p}>
    <group rotation={r}>
      <mesh material={d.bucketMetal} position={[0, 0.19, 0]} castShadow><cylinderGeometry args={[0.19, 0.15, 0.38, 14]} /></mesh>
      <mesh material={d.whitePaint} position={[0, 0.385, 0]}><cylinderGeometry args={[0.175, 0.175, 0.02, 14]} /></mesh>
    </group>
    {splatter && (
      <>
        <mesh material={d.whitePaint} rotation={[-Math.PI / 2, 0, 0]} position={[0.36, 0.015, 0.1]} scale={[1.4, 0.85, 1]}><circleGeometry args={[0.26, 12]} /></mesh>
        <mesh material={d.whitePaint} rotation={[-Math.PI / 2, 0, 0]} position={[0.62, 0.015, -0.05]}><circleGeometry args={[0.09, 8]} /></mesh>
        <mesh material={d.whitePaint} rotation={[-Math.PI / 2, 0, 0]} position={[0.22, 0.015, 0.34]}><circleGeometry args={[0.07, 8]} /></mesh>
      </>
    )}
  </group>
);

const Brush: React.FC<{d: Mats; p: [number, number, number]; r?: [number, number, number]; s?: number}> = ({d, p, r = [0, 0, -0.45], s = 1}) => (
  <group position={p} rotation={r} scale={[s, s, s]}>
    <mesh material={d.woodLight} position={[0, 0.34, 0]}><cylinderGeometry args={[0.028, 0.024, 0.68, 8]} /></mesh>
    <mesh material={d.steel} position={[0, 0.7, 0]}><boxGeometry args={[0.24, 0.08, 0.06]} /></mesh>
    <mesh material={d.whitePaint} position={[0, 0.82, 0]}><boxGeometry args={[0.28, 0.19, 0.07]} /></mesh>
    {/* Fresh paint drip */}
    <mesh material={d.whitePaint} position={[0.08, 0.64, 0.04]}><sphereGeometry args={[0.042, 8, 8]} /></mesh>
  </group>
);

const BounceArrow: React.FC<{d: Mats; p: [number, number, number]; r: [number, number, number]}> = ({d, p, r}) => (
  <group position={p} rotation={r}>
    <mesh material={d.arrowGold} position={[0, 0.42, 0]}><boxGeometry args={[0.11, 0.84, 0.11]} /></mesh>
    <mesh material={d.arrowGold} position={[0, 0.96, 0]}><coneGeometry args={[0.24, 0.38, 8]} /></mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({d, f, st}) => {
  const paintK = st.paintK ?? 0.55;
  return (
    <>
      {/* ===== SET 1: HOOK — LAYERED ANDEAN RANGE, ORGANIC WHITEWASH, DRIPPING BRUSH & SPLATTER (x = 0) ===== */}
      <group position={[0, 0, 0]}>
        <mesh material={d.sky} position={[0, 11, -18]}><planeGeometry args={[52, 32]} /></mesh>
        <Cloud d={d} p={[-5.2, 7.6, -13]} s={1.15} />
        <Cloud d={d} p={[4.8, 8.2, -14]} s={1.3} />
        <mesh material={d.ground} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 52]} receiveShadow><planeGeometry args={[24, 140]} /></mesh>

        {/* Multi-layered jagged Andean range */}
        <RockyPeak d={d} p={[-4.8, 0, -9.8]} s={1.25} mat={d.rockFar} rotY={0.35} />
        <RockyPeak d={d} p={[5.0, 0, -10.5]} s={1.15} mat={d.rockFar} rotY={-0.4} />
        <RockyPeak d={d} p={[-0.8, 0, -5.8]} s={1.18} mat={d.rockDark} rotY={0.1} />
        <RockyPeak d={d} p={[3.4, 0, -6.6]} s={0.95} mat={d.rockMid} rotY={-0.25} />

        {/* Fresh organic whitewash painted across the rocky slope face */}
        <WhitewashCluster d={d} p={[0.35, 0.0, -3.65]} s={1.05} />
        {/* Close painting rock ledge right beside Eduardo */}
        <mesh material={d.rockDark} position={[0.78, 0.72, -0.35]} rotation={[0.1, -0.35, 0.08]} scale={[1.15, 0.95, 0.65]} castShadow><dodecahedronGeometry args={[0.92, 0]} /></mesh>
        <mesh material={d.whitewash} position={[0.58, 0.85, 0.14]} rotation={[0.05, -0.25, 0.12]} scale={[0.95, 0.72, 0.25]}><dodecahedronGeometry args={[0.62, 0]} /></mesh>

        {/* Highland foreground dressing: boulders, grass tufts, fence, distant adobe hut */}
        <Boulder d={d} p={[-1.65, 0.18, 0.45]} s={1.15} />
        <Boulder d={d} p={[1.75, 0.15, 0.55]} s={0.95} />
        <Boulder d={d} p={[-2.2, 0.22, -1.6]} s={1.4} />
        <GrassTuft d={d} p={[-1.25, 0, 0.85]} s={1.1} />
        <GrassTuft d={d} p={[1.38, 0, 1.05]} s={0.95} />
        <GrassTuft d={d} p={[-0.75, 0, 1.55]} s={0.85} />
        <FencePost d={d} p={[-3.4, 0, -1.8]} />
        <AdobeHut d={d} p={[3.8, 0, -3.2]} s={0.75} />

        {/* Tipped open white paint bucket w/ ground splatter + dripping wide brush */}
        <PaintBucket d={d} p={[0.48, 0, 0.78]} r={[0, 0, -0.32]} splatter />
        <Brush d={d} p={[0.28, 0.62, 0.42]} r={[0, 0, -0.58 + Math.sin(f * 0.28) * 0.22]} s={1.08} />
      </group>

      {/* ===== SET 2: WIDE ANDEAN VALLEY — DRY HIGHLAND BASIN, BAKING SUN (x = 24) ===== */}
      <group position={[24, 0, 0]}>
        <mesh material={d.sky} position={[0, 12, -20]}><planeGeometry args={[56, 34]} /></mesh>
        <Cloud d={d} p={[-6.5, 9.2, -15]} s={1.25} />
        <Cloud d={d} p={[6.2, 8.8, -16]} s={1.1} />
        <mesh material={d.ground} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 52]} receiveShadow><planeGeometry args={[24, 140]} /></mesh>
        <mesh material={d.sunGlow} position={[3.8, 9.8, -14.5]}><circleGeometry args={[1.65, 28]} /></mesh>
        <RockyPeak d={d} p={[-5.6, 0, -11.5]} s={1.35} mat={d.rockFar} rotY={0.25} />
        <RockyPeak d={d} p={[5.8, 0, -11.2]} s={1.28} mat={d.rockFar} rotY={-0.3} />
        <RockyPeak d={d} p={[0, 0, -9.2]} s={1.55} mat={d.rockDark} rotY={0.05} />
        <AdobeHut d={d} p={[-3.2, 0, -3.5]} s={0.9} />
        <AdobeHut d={d} p={[3.5, 0, -4.1]} s={0.78} />
        <Boulder d={d} p={[-1.8, 0.2, 0.4]} s={1.1} />
        <Boulder d={d} p={[1.9, 0.16, 0.3]} s={0.9} />
        <GrassTuft d={d} p={[-1.1, 0, 0.9]} s={1.0} />
        <GrassTuft d={d} p={[1.2, 0, 1.1]} s={1.15} />
      </group>

      {/* ===== SET 3: SCIENCE PANEL — WAINSCOTED CONFERENCE HALL, WINDOW, CHART, LAB-COAT SCIENTISTS (x = -24) ===== */}
      <group position={[-24, 0, 0]}>
        <mesh material={d.roomFloor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 12]} receiveShadow><planeGeometry args={[22, 42]} /></mesh>
        {/* Back wall + wood wainscoting + trim rail */}
        <mesh material={d.roomWall} position={[0, 6.2, -3.2]} receiveShadow><boxGeometry args={[22, 12.4, 0.3]} /></mesh>
        <mesh material={d.wainscot} position={[0, 0.65, -3.02]}><boxGeometry args={[18, 1.3, 0.12]} /></mesh>
        <mesh material={d.woodLight} position={[0, 1.32, -2.96]}><boxGeometry args={[18, 0.1, 0.16]} /></mesh>
        {/* Window showing Andean peaks outside */}
        <mesh material={d.winMat} position={[1.55, 2.75, -3.0]}><planeGeometry args={[2.2, 1.65]} /></mesh>
        {/* Framed globe / climate loss chart */}
        <mesh material={d.chartMat} position={[-2.45, 2.75, -3.0]}><planeGeometry args={[1.45, 1.45]} /></mesh>

        {/* Conference desk with trim, recessed panel, papers, clipboards, and coffee mugs */}
        <mesh material={d.wood} position={[0.75, 0.44, 0.1]} castShadow receiveShadow><boxGeometry args={[2.9, 0.88, 1.05]} /></mesh>
        <mesh material={d.wainscot} position={[0.75, 0.42, 0.64]}><boxGeometry args={[2.45, 0.54, 0.05]} /></mesh>
        <mesh material={d.woodLight} position={[0.75, 0.9, 0.1]}><boxGeometry args={[3.06, 0.09, 1.18]} /></mesh>
        {/* Papers & coffee mugs on desk */}
        <mesh material={d.whitePaint} position={[0.05, 0.955, 0.25]} rotation={[-Math.PI / 2, 0, 0.16]}><planeGeometry args={[0.34, 0.44]} /></mesh>
        <mesh material={d.whitePaint} position={[1.25, 0.955, 0.22]} rotation={[-Math.PI / 2, 0, -0.18]}><planeGeometry args={[0.34, 0.44]} /></mesh>
        <mesh material={d.mug} position={[0.58, 1.02, 0.34]}><cylinderGeometry args={[0.075, 0.068, 0.15, 12]} /></mesh>
        <mesh material={d.mug} position={[1.78, 1.02, 0.32]}><cylinderGeometry args={[0.075, 0.068, 0.15, 12]} /></mesh>

        {/* Paint bucket & egg carton beside Eduardo */}
        <PaintBucket d={d} p={[-1.42, 0, 0.52]} />
        <mesh material={d.adobe} position={[-1.88, 0.12, 0.6]} castShadow><boxGeometry args={[0.38, 0.22, 0.24]} /></mesh>

        {/* Easel positioned higher and to the RIGHT of Eduardo so his hat NEVER covers "PAINT WHITE!" */}
        <group position={[-0.78, 0, -1.55]}>
          <mesh material={d.wood} position={[-0.4, 1.1, 0]} rotation={[0, 0, -0.1]}><boxGeometry args={[0.07, 2.25, 0.07]} /></mesh>
          <mesh material={d.wood} position={[0.4, 1.1, 0]} rotation={[0, 0, 0.1]}><boxGeometry args={[0.07, 2.25, 0.07]} /></mesh>
          <mesh material={d.easelMat} position={[0, 2.15, 0.06]} castShadow><boxGeometry args={[1.24, 1.24, 0.08]} /></mesh>
        </group>

        {/* Authentic ZeroOdds Lab-Coat Scientists (NO fedoras!) behind conference desk */}
        <mesh material={d.sci1Mat} position={[0.18, 1.06, -0.68]}><planeGeometry args={[1.38, 2.08]} /></mesh>
        <mesh material={d.sci2Mat} position={[1.32, 1.06, -0.68]}><planeGeometry args={[1.38, 2.08]} /></mesh>
      </group>

      {/* ===== SET 4: ANALOGY — SUNLIT PARK GRASS, CONTACT SHADOWS, BLACK-SHIRT VS WHITE-SHIRT (x = 48) ===== */}
      <group position={[48, 0, 0]}>
        <mesh material={d.sky} position={[0, 10, -14]}><planeGeometry args={[52, 32]} /></mesh>
        <Cloud d={d} p={[-4.5, 6.2, -10]} s={1.0} />
        <Cloud d={d} p={[4.8, 5.8, -11]} s={1.1} />
        {/* Warm sunlit park grass extending far past camera bottom — ZERO white void & ZERO bleed! */}
        <mesh material={d.parkGrass} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 36]} receiveShadow><planeGeometry args={[24, 100]} /></mesh>
        {/* Subtle grass tufts framing the analogy characters */}
        <GrassTuft d={d} p={[-2.15, 0, 0.95]} s={1.05} />
        <GrassTuft d={d} p={[2.25, 0, 1.05]} s={1.1} />
        {/* Clear dark contact shadows directly under both characters' feet */}
        <mesh material={d.contactShadow} rotation={[-Math.PI / 2, 0, 0]} position={[-1.12, 0.02, 0.45]} scale={[1.35, 0.55, 1]}><circleGeometry args={[0.45, 20]} /></mesh>
        <mesh material={d.contactShadow} rotation={[-Math.PI / 2, 0, 0]} position={[1.12, 0.02, 0.45]} scale={[1.35, 0.55, 1]}><circleGeometry args={[0.45, 20]} /></mesh>
        {/* Bright golden sun overhead */}
        <mesh material={d.sunGlow} position={[0, 4.95, -4.5]}><circleGeometry args={[1.15, 28]} /></mesh>
        {/* Left: authentic ZeroOdds Black-Shirt character w/ pained face, heat squiggles & single forehead sweat drop */}
        <mesh material={d.blackGuyMat} position={[-1.12, 1.08, 0.45]}><planeGeometry args={[1.55, 2.32]} /></mesh>
        {/* Right: authentic ZeroOdds White-Shirt character w/ cool grin + 3 clean golden upward reflection arrows */}
        <mesh material={d.whiteGuyMat} position={[1.12, 1.08, 0.45]}><planeGeometry args={[1.55, 2.32]} /></mesh>
        <BounceArrow d={d} p={[1.92, 1.25, 0.45]} r={[0, 0, -0.78]} />
        <BounceArrow d={d} p={[1.78, 2.05, 0.45]} r={[0, 0, -0.52]} />
        <BounceArrow d={d} p={[0.38, 2.05, 0.45]} r={[0, 0, 0.52]} />
      </group>

      {/* ===== SET 5a: WORLD BANK $200,000 GRANT CHECK PODIUM + RED CARPET & STONE STAGE (x = -48) ===== */}
      <group position={[-48, 0, 0]}>
        <mesh material={d.sky} position={[0, 10, -14]}><planeGeometry args={[48, 30]} /></mesh>
        <Cloud d={d} p={[-4.2, 6.8, -11]} s={1.0} />
        {/* Deep stone floor extending far past camera bottom */}
        <mesh material={d.stageStone} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 36]} receiveShadow><planeGeometry args={[24, 100]} /></mesh>
        {/* Stone stage trim border */}
        <mesh material={d.stageStoneDark} position={[0, 0.04, 0.15]} receiveShadow><boxGeometry args={[6.2, 0.08, 3.2]} /></mesh>
        {/* Plush red carpet runner w/ gold edge trim */}
        <mesh material={d.carpetGold} position={[0, 0.085, 0.45]} receiveShadow><boxGeometry args={[5.4, 0.02, 2.55]} /></mesh>
        <mesh material={d.carpetRed} position={[0, 0.098, 0.45]} receiveShadow><boxGeometry args={[5.1, 0.02, 2.28]} /></mesh>
        {/* Small podium & crisp readable $200,000 grant check */}
        <mesh material={d.greenAccent} position={[0, 0.54, -0.52]} castShadow><boxGeometry args={[1.65, 0.92, 0.85]} /></mesh>
        <mesh material={d.woodLight} position={[0, 1.02, -0.52]}><boxGeometry args={[1.82, 0.08, 0.98]} /></mesh>
        <mesh material={d.checkMat} position={[0, 1.82, -0.15]} castShadow><boxGeometry args={[2.9, 1.45, 0.09]} /></mesh>
      </group>

      {/* ===== SET 5b: STAGGERED CREW ACTUALLY PAINTING LAYERED ANDEAN MOUNTAIN (x = 72) ===== */}
      <group position={[72, 0, 0]}>
        <mesh material={d.sky} position={[0, 11, -18]}><planeGeometry args={[52, 32]} /></mesh>
        <Cloud d={d} p={[-5.4, 7.8, -13]} s={1.2} />
        <Cloud d={d} p={[5.0, 8.2, -14]} s={1.1} />
        <mesh material={d.ground} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 52]} receiveShadow><planeGeometry args={[24, 140]} /></mesh>

        {/* Multi-layered jagged Andean range */}
        <RockyPeak d={d} p={[-5.0, 0, -10.2]} s={1.3} mat={d.rockFar} rotY={0.22} />
        <RockyPeak d={d} p={[5.2, 0, -10.5]} s={1.2} mat={d.rockFar} rotY={-0.3} />
        <RockyPeak d={d} p={[-1.0, 0, -5.8]} s={1.25} mat={d.rockDark} rotY={0.12} />
        <RockyPeak d={d} p={[3.3, 0, -6.2]} s={1.08} mat={d.rockMid} rotY={-0.2} />

        {/* Huge organic whitewash swath expanding across the rock slope */}
        <WhitewashCluster d={d} p={[0.35, 0.0, -3.5]} s={0.95 + paintK * 0.42} />

        {/* Highland details */}
        <Boulder d={d} p={[-2.75, 0.2, 0.45]} s={1.2} />
        <Boulder d={d} p={[2.8, 0.18, 0.35]} s={1.15} />
        <GrassTuft d={d} p={[-2.1, 0, 1.15]} s={1.1} />
        <GrassTuft d={d} p={[2.25, 0, 1.1]} s={1.0} />
        <FencePost d={d} p={[-4.0, 0, -1.5]} />
        <AdobeHut d={d} p={[4.4, 0, -3.8]} s={0.72} />

        {/* Paint buckets & active brushes/rollers reaching toward the rocks for staggered crew */}
        <PaintBucket d={d} p={[-1.75, 0, 0.72]} splatter />
        <PaintBucket d={d} p={[-0.75, 0, 0.25]} />
        <PaintBucket d={d} p={[0.85, 0, 0.25]} />
        <PaintBucket d={d} p={[1.75, 0, 0.72]} splatter />
        <Brush d={d} p={[-1.42, 0.62, 0.25]} r={[0.18, 0, -0.35 + Math.sin(f * 0.25) * 0.2]} />
        <Brush d={d} p={[-0.48, 0.68, -0.32]} r={[0.2, 0, -0.25 + Math.sin(f * 0.22 + 1) * 0.18]} />
        <Brush d={d} p={[0.42, 0.72, -0.6]} r={[0.22, 0, -0.3 + Math.sin(f * 0.28 + 2) * 0.18]} />
        <Brush d={d} p={[1.38, 0.66, -0.25]} r={[0.18, 0, -0.28 + Math.sin(f * 0.24 + 3) * 0.18]} />
        <Brush d={d} p={[2.22, 0.62, 0.26]} r={[0.16, 0, -0.32 + Math.sin(f * 0.26 + 4) * 0.2]} />
      </group>

      {/* ===== SET 6: PAYOFF — LAYERED HALF-BLACK / HALF-WHITE ANDEAN RANGE + "-30°F" THERMOMETER SIGN (x = 96) ===== */}
      <group position={[96, 0, 0]}>
        <mesh material={d.sky} position={[0, 11, -18]}><planeGeometry args={[52, 32]} /></mesh>
        <Cloud d={d} p={[-4.8, 7.8, -13]} s={1.2} />
        <Cloud d={d} p={[4.9, 8.1, -14]} s={1.15} />
        <mesh material={d.ground} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 52]} receiveShadow><planeGeometry args={[24, 140]} /></mesh>

        {/* Left half: bare dark jagged Andean peaks */}
        <RockyPeak d={d} p={[-4.2, 0, -8.5]} s={1.15} mat={d.rockFar} rotY={0.3} />
        <RockyPeak d={d} p={[-1.95, 0, -5.8]} s={1.22} mat={d.rockDark} rotY={0.12} />
        {/* Right half: gleaming organically whitewashed jagged Andean peaks */}
        <RockyPeak d={d} p={[4.4, 0, -8.5]} s={1.15} mat={d.whitewash} rotY={-0.3} />
        <RockyPeak d={d} p={[1.85, 0, -5.6]} s={1.22} mat={d.whitewash} rotY={-0.12} />

        {/* Highland foreground dressing */}
        <Boulder d={d} p={[-2.1, 0.2, 0.45]} s={1.15} />
        <Boulder d={d} p={[2.8, 0.18, 0.55]} s={1.05} />
        <GrassTuft d={d} p={[-1.4, 0, 1.15]} s={1.1} />
        <GrassTuft d={d} p={[2.1, 0, 1.15]} s={1.0} />
        <FencePost d={d} p={[-3.6, 0, -1.5]} />
        <AdobeHut d={d} p={[-3.8, 0, -3.5]} s={0.7} />

        {/* Bold crisp "-30°F COOLER ROCK" thermometer sign */}
        <group position={[1.42, 2.35, -1.35]}>
          <mesh material={d.wood} position={[0, -1.15, 0]}><boxGeometry args={[0.16, 2.3, 0.16]} /></mesh>
          <mesh material={d.thermoMat} position={[0, 0.2, 0.1]} castShadow><boxGeometry args={[2.55, 1.7, 0.1]} /></mesh>
        </group>
      </group>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
