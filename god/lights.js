import * as THREE from 'three';

export function setupLights(scene) {
  const lightsGroup = new THREE.Group();

  // Soft ambient lighting
  const ambientLight = new THREE.AmbientLight(0xfff5ea, 0.6);
  lightsGroup.add(ambientLight);

  // Key golden directional light (simulating divine sunlight)
  const keyLight = new THREE.DirectionalLight(0xffd700, 2.5);
  keyLight.position.set(5, 8, 5);
  keyLight.castShadow = true;
  lightsGroup.add(keyLight);

  // Blue fill light for depth and contrast
  const fillLight = new THREE.DirectionalLight(0x3355ff, 0.8);
  fillLight.position.set(-5, 3, -2);
  lightsGroup.add(fillLight);

  // Warm glowing point light situated behind the idol center
  const haloLight = new THREE.PointLight(0xffaa00, 3, 10);
  haloLight.position.set(0, 0.5, -0.5);
  lightsGroup.add(haloLight);

  scene.add(lightsGroup);
  return { keyLight, haloLight };
}