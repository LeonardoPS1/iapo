import * as THREE from 'three';
import { foldAngleForProgress, scrollProgressForElement } from './editorial-scene-motion.js';

function wrapText(context, text, x, y, maxWidth, lineHeight) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > maxWidth) {
      context.fillText(line, x, y);
      line = word;
      y += lineHeight;
    } else line = next;
  }
  if (line) context.fillText(line, x, y);
}

function createPageTexture({ edition, masthead, date, featureTitle, rankingTitle, side }) {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 960;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D no disponible');

  context.fillStyle = '#edeee7';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = 'rgba(21,23,28,.72)';
  context.lineWidth = 5;
  context.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);
  context.fillStyle = 'rgba(21,23,28,.09)';
  for (let y = 120; y < 440; y += 12) {
    for (let x = 390; x < 660; x += 12) {
      if ((x + y) % 24 === 0) context.fillRect(x, y, 3, 3);
    }
  }

  context.fillStyle = '#15171c';
  context.textAlign = 'left';
  context.font = '700 38px Georgia, serif';
  context.fillText('iapo.cl', 64, 96);
  context.textAlign = 'right';
  context.font = '600 17px monospace';
  context.fillText(`N°${edition} · ${date}`, 654, 88);
  context.textAlign = 'left';
  context.fillStyle = '#0a7260';
  context.font = '700 17px monospace';
  context.fillText(side === 'cover' ? '// IMPRENTA DIGITAL' : '// PORTADA · IA APLICADA', 64, 160);
  context.fillStyle = '#15171c';
  context.font = '700 47px Georgia, serif';
  wrapText(context, side === 'cover' ? masthead : featureTitle, 64, 235, 560, 58);

  context.strokeStyle = '#c4301a';
  context.lineWidth = 5;
  context.setLineDash([12, 9]);
  context.strokeRect(64, 390, 280, 54);
  context.setLineDash([]);
  context.fillStyle = '#c4301a';
  context.font = '700 16px monospace';
  context.fillText(side === 'cover' ? 'EDICIÓN ABIERTA' : 'NOTA DESTACADA', 80, 425);

  context.fillStyle = '#33363b';
  context.font = '400 23px Georgia, serif';
  wrapText(context, side === 'cover' ? rankingTitle : masthead, 64, 510, 550, 34);
  context.fillStyle = 'rgba(21,23,28,.42)';
  context.fillRect(64, 670, 500, 2);
  context.fillRect(64, 704, 550, 2);
  context.fillRect(64, 738, 430, 2);
  context.fillStyle = '#0a7260';
  context.font = '700 14px monospace';
  context.fillText('VIÑA DEL MAR · CHILE', 64, 840);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  return texture;
}

export function mountEditorialScene({ host, edition, masthead, date, featureTitle, rankingTitle, onUnavailable }) {
  const width = Math.max(host.clientWidth, 1);
  const height = Math.max(host.clientHeight, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 80);
  const fitCamera = () => {
    camera.position.set(0, 0.1, Math.max(8.4, 10.2 / camera.aspect));
  };
  fitCamera();

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.className = 'editorial-scene-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x7e7667, 2.1));
  const keyLight = new THREE.DirectionalLight(0xfff2d8, 2.1);
  keyLight.position.set(-4, 6, 9);
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0x86b9a8, 0.65);
  fillLight.position.set(5, -4, 4);
  scene.add(fillLight);

  const paperMaterial = (side) => new THREE.MeshStandardMaterial({
    map: createPageTexture({ edition, masthead, date, featureTitle, rankingTitle, side }),
    roughness: 0.94,
    metalness: 0,
    side: THREE.DoubleSide,
  });
  const pageWidth = 2.55;
  const pageHeight = 3.55;
  const geometry = new THREE.PlaneGeometry(pageWidth, pageHeight);
  const book = new THREE.Group();
  book.position.y = 0.1;
  scene.add(book);

  const cover = new THREE.Mesh(geometry, paperMaterial('cover'));
  cover.position.x = -pageWidth / 2;
  cover.position.z = 0.03;
  book.add(cover);

  const hinge = new THREE.Group();
  book.add(hinge);
  const page = new THREE.Mesh(geometry, paperMaterial('inside'));
  page.position.x = pageWidth / 2;
  hinge.add(page);

  const crease = new THREE.Mesh(
    new THREE.PlaneGeometry(0.035, pageHeight * 0.96),
    new THREE.MeshBasicMaterial({ color: 0x15171c, transparent: true, opacity: 0.16, depthWrite: false }),
  );
  crease.position.set(0, 0, 0.055);
  book.add(crease);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1, 48),
    new THREE.MeshBasicMaterial({ color: 0x15171c, transparent: true, opacity: 0.14, depthWrite: false }),
  );
  shadow.scale.set(3.5, 0.46, 1);
  shadow.position.set(0.15, -pageHeight / 2 - 0.18, -0.3);
  book.add(shadow);

  let disposed = false;
  let resizeObserver;
  const media = window.matchMedia('(pointer: fine)');
  const draw = () => { if (!disposed) renderer.render(scene, camera); };
  const updateFold = () => {
    const progress = scrollProgressForElement(host.getBoundingClientRect(), window.innerHeight);
    hinge.rotation.y = -foldAngleForProgress(progress);
    book.rotation.x = -0.055;
    draw();
  };
  const onPointerMove = (event) => {
    if (!media.matches || event.pointerType === 'touch') return;
    const bounds = host.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1));
    book.rotation.y = x * 0.07;
    book.rotation.x = -0.055 + y * -0.04;
    draw();
  };
  const resetPointer = () => { book.rotation.y = 0; book.rotation.x = -0.055; draw(); };
  const onContextLost = (event) => {
    event.preventDefault();
    onUnavailable('Se perdió el contexto gráfico. La edición sigue disponible en su versión impresa.');
    cleanup();
  };
  const resize = () => {
    const nextWidth = Math.max(host.clientWidth, 1);
    const nextHeight = Math.max(host.clientHeight, 1);
    camera.aspect = nextWidth / nextHeight;
    fitCamera();
    camera.updateProjectionMatrix();
    renderer.setSize(nextWidth, nextHeight, false);
    updateFold();
  };
  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    window.removeEventListener('scroll', updateFold);
    window.removeEventListener('resize', resize);
    host.removeEventListener('pointermove', onPointerMove);
    host.removeEventListener('pointerleave', resetPointer);
    renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
    resizeObserver?.disconnect();
    geometry.dispose();
    for (const child of [cover, page]) {
      child.material.map?.dispose();
      child.material.dispose();
    }
    crease.geometry.dispose();
    crease.material.dispose();
    shadow.geometry.dispose();
    shadow.material.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };

  renderer.domElement.addEventListener('webglcontextlost', onContextLost, { once: true });
  window.addEventListener('scroll', updateFold, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  host.addEventListener('pointermove', onPointerMove, { passive: true });
  host.addEventListener('pointerleave', resetPointer);
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
  }
  updateFold();
  return cleanup;
}
