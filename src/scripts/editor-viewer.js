import * as THREE from 'three';
import { editorBlocks } from './editor-voxel.js';

export function mountEditor(stage, onContextLoss) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const materials = new Map();
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-17, 17, 17, -17, 1, 150);
  camera.position.set(0, 20, 65);
  camera.lookAt(0, 0, 0);

  const character = new THREE.Group();
  scene.add(character, new THREE.HemisphereLight('#fff3df', '#84716b', 1.7));
  const light = new THREE.DirectionalLight('#fff5eb', 2.1);
  light.position.set(-4, 6, 7);
  scene.add(light);

  for (const { color, x, y, z, width, height, depth } of editorBlocks()) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }));
    const mesh = new THREE.Mesh(geometry, materials.get(color));
    mesh.scale.set(width, height, depth);
    mesh.position.set(x + width / 2 - 10.5, y + height / 2 - 13.6, z + depth / 2);
    character.add(mesh);
  }

  character.rotation.y = -.36;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  stage.append(renderer.domElement);

  function draw() {
    const { clientWidth: width, clientHeight: height } = stage;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio, 1.5);
    renderer.setSize(Math.ceil(width * ratio), Math.ceil(height * ratio), false);
    const aspect = width / height;
    const span = 17 * Math.max(1, 1 / aspect);
    camera.left = -span * aspect;
    camera.right = span * aspect;
    camera.top = span;
    camera.bottom = -span;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  const size = new ResizeObserver(draw);
  function dispose() {
    size.disconnect();
    renderer.domElement.removeEventListener('webglcontextlost', onContextLoss);
    geometry.dispose();
    for (const material of materials.values()) material.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }

  try {
    renderer.domElement.addEventListener('webglcontextlost', onContextLoss);
    size.observe(stage);
    draw();
  } catch (error) {
    dispose();
    throw error;
  }
  return {
    turn(direction) {
      character.rotation.y += direction * Math.PI / 4;
      renderer.render(scene, camera);
    },
    dispose,
  };
}
