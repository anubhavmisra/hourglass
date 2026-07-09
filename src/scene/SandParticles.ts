import * as THREE from 'three';

export class SandParticles {
  readonly points: THREE.Points;
  private velocities: Float32Array;
  private readonly count: number;

  constructor(count = 800) {
    this.count = count;
    const positions = new Float32Array(count * 3);
    this.velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      this.resetParticle(i, positions, true);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xc41e3a,
      size: 0.12,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(geo, mat);
  }

  private resetParticle(i: number, positions: Float32Array, initial = false) {
    const spread = initial ? 0.35 : 0.12;
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = 2.8 + Math.random() * 1.2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.5;
    this.velocities[i * 3] = (Math.random() - 0.5) * 0.002;
    this.velocities[i * 3 + 1] = -0.02 - Math.random() * 0.015;
    this.velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
  }

  update() {
    const positions = this.points.geometry.attributes.position as THREE.BufferAttribute;
    const arr = positions.array as Float32Array;

    for (let i = 0; i < this.count; i++) {
      const x = arr[i * 3];
      let y = arr[i * 3 + 1];
      const z = arr[i * 3 + 2];

      const neckY = 0.2;
      const distFromCenter = Math.abs(x);

      if (y > neckY) {
        arr[i * 3 + 1] = y + this.velocities[i * 3 + 1];
        arr[i * 3] = x + this.velocities[i * 3];
        arr[i * 3 + 2] = z + this.velocities[i * 3 + 2];
      } else if (y > -2.2) {
        const funnel = Math.max(0.02, distFromCenter * 0.08);
        arr[i * 3 + 1] = y + this.velocities[i * 3 + 1] * 1.2;
        arr[i * 3] = x * (1 - funnel);
        arr[i * 3 + 2] = z * (1 - funnel);
      } else {
        this.resetParticle(i, arr);
      }

      if (arr[i * 3 + 1] > 4) {
        this.resetParticle(i, arr);
      }
    }

    positions.needsUpdate = true;
  }
}
