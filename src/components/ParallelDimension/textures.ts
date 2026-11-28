import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export interface CarnivalTextures {
  roadColor: THREE.CanvasTexture;
  roadBump: THREE.CanvasTexture;
  sidewalkColor: THREE.CanvasTexture;
  grassColor: THREE.CanvasTexture;
  awningPink: THREE.CanvasTexture;
  awningGold: THREE.CanvasTexture;
  woodColor: THREE.CanvasTexture;
}

let cachedTextures: CarnivalTextures | null = null;

export function getCarnivalTextures(): CarnivalTextures {
  if (cachedTextures) return cachedTextures;

  // 1. Cobblestone road (warm rose-sandstone & cream pavers)
  const [roadC, rCtx] = makeCanvas(512, 512);
  const [roadB, rbCtx] = makeCanvas(512, 512);
  rCtx.fillStyle = '#9E8578';
  rCtx.fillRect(0, 0, 512, 512);
  rbCtx.fillStyle = '#222222';
  rbCtx.fillRect(0, 0, 512, 512);

  const rows = 12;
  const cols = 8;
  const cellW = 512 / cols;
  const cellH = 512 / rows;
  const stonePalette = ['#D9C3B4', '#CFB6A6', '#E2CEC0', '#C7AE9E', '#DFC6BA'];

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cellW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cellW + offset + 3;
      const y = r * cellH + 3;
      const w = cellW - 6;
      const h = cellH - 6;
      const shade = stonePalette[(r * 7 + c * 3 + 10) % stonePalette.length];

      rCtx.fillStyle = shade;
      rCtx.beginPath();
      rCtx.roundRect(x, y, w, h, 7);
      rCtx.fill();

      // Subtle highlight edge
      rCtx.strokeStyle = 'rgba(255,252,248,0.22)';
      rCtx.lineWidth = 1.5;
      rCtx.stroke();

      // Bump map stone height
      const bVal = 175 + ((r * 13 + c * 5) % 45);
      rbCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      rbCtx.beginPath();
      rbCtx.roundRect(x, y, w, h, 7);
      rbCtx.fill();
    }
  }

  // 2. Sidewalk tiles (ivory & blush stone)
  const [swC, swCtx] = makeCanvas(256, 256);
  swCtx.fillStyle = '#E8D5D2';
  swCtx.fillRect(0, 0, 256, 256);
  const swTiles = 4;
  const swSize = 256 / swTiles;
  for (let r = 0; r < swTiles; r++) {
    for (let c = 0; c < swTiles; c++) {
      swCtx.fillStyle = (r + c) % 2 === 0 ? '#FFF7F5' : '#F6E8E8';
      swCtx.fillRect(c * swSize + 2, r * swSize + 2, swSize - 4, swSize - 4);
      swCtx.strokeStyle = 'rgba(216,181,138,0.35)';
      swCtx.lineWidth = 1;
      swCtx.strokeRect(c * swSize + 2, r * swSize + 2, swSize - 4, swSize - 4);
    }
  }

  // 3. Botanical meadow grass
  const [grC, gCtx] = makeCanvas(512, 512);
  gCtx.fillStyle = '#739274';
  gCtx.fillRect(0, 0, 512, 512);
  const grassShades = ['#648366', '#82A182', '#6C8C6E', '#90AE8E', '#5D7B5F'];
  for (let i = 0; i < 3200; i++) {
    const gx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const gy = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const x = Math.abs(gx) * 512;
    const y = Math.abs(gy) * 512;
    gCtx.fillStyle = grassShades[i % grassShades.length];
    gCtx.fillRect(x, y, 3, 7);
  }

  // 4. Striped Carnival Awning (Pink & Ivory)
  const [awP, awPCtx] = makeCanvas(256, 256);
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    awPCtx.fillStyle = i % 2 === 0 ? '#E9AAB9' : '#FFFCF8';
    awPCtx.fillRect((256 / stripes) * i, 0, 256 / stripes, 256);
  }
  // Subtle fabric weave
  awPCtx.fillStyle = 'rgba(169,79,105,0.06)';
  for (let y = 0; y < 256; y += 4) {
    awPCtx.fillRect(0, y, 256, 1);
  }

  // 5. Striped Carnival Awning (Champagne Gold & Blush)
  const [awG, awGCtx] = makeCanvas(256, 256);
  for (let i = 0; i < stripes; i++) {
    awGCtx.fillStyle = i % 2 === 0 ? '#D8B58A' : '#FFF5F5';
    awGCtx.fillRect((256 / stripes) * i, 0, 256 / stripes, 256);
  }

  // 6. Satin wood texture
  const [wdC, wdCtx] = makeCanvas(256, 256);
  wdCtx.fillStyle = '#9C735B';
  wdCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    wdCtx.fillStyle = y % 6 === 0 ? 'rgba(72,44,32,0.18)' : 'rgba(255,236,216,0.08)';
    wdCtx.fillRect(0, y, 256, 2);
  }

  cachedTextures = {
    roadColor: finalizeTexture(roadC, 2, 26, true),
    roadBump: finalizeTexture(roadB, 2, 26, false),
    sidewalkColor: finalizeTexture(swC, 2, 48, true),
    grassColor: finalizeTexture(grC, 24, 32, true),
    awningPink: finalizeTexture(awP, 2, 1, true),
    awningGold: finalizeTexture(awG, 2, 1, true),
    woodColor: finalizeTexture(wdC, 2, 2, true),
  };

  return cachedTextures;
}
