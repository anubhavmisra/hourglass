import * as THREE from 'three';
import { SandParticles } from '../SandParticles';

export class HourglassLayer {
  readonly group = new THREE.Group();
  readonly sand: SandParticles;
  private pile: THREE.Mesh;
  private pileScale = 0.3;

  constructor() {
    this.buildFrame();
    this.buildGlass();
    this.sand = new SandParticles();
    this.group.add(this.sand.points);

    const pileGeo = new THREE.ConeGeometry(1.4, 1.8, 32);
    const pileMat = new THREE.MeshStandardMaterial({
      color: 0x8b0000,
      emissive: 0x4a0000,
      emissiveIntensity: 0.4,
      roughness: 0.9,
    });
    this.pile = new THREE.Mesh(pileGeo, pileMat);
    this.pile.position.y = -2.5;
    this.pile.scale.set(this.pileScale, 0.1, this.pileScale);
    this.group.add(this.pile);

    const upperSandGeo = new THREE.SphereGeometry(1.3, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const upperSand = new THREE.Mesh(
      upperSandGeo,
      new THREE.MeshStandardMaterial({
        color: 0x9b1020,
        emissive: 0x5a0810,
        emissiveIntensity: 0.3,
        roughness: 0.95,
      }),
    );
    upperSand.position.y = 1.8;
    upperSand.scale.y = 0.7;
    this.group.add(upperSand);

    this.group.position.y = 2;
    this.group.scale.setScalar(2.2);
  }

  private buildFrame() {
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      roughness: 0.7,
      metalness: 0.3,
    });

    const topRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.12, 8, 48), frameMat);
    topRing.rotation.x = Math.PI / 2;
    topRing.position.y = 3.2;
    this.group.add(topRing);

    const bottomRing = topRing.clone();
    bottomRing.position.y = -3.2;
    this.group.add(bottomRing);

    for (const x of [-1.35, 1.35]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 6.2, 8), frameMat);
      pillar.position.set(x, 0, 0);
      this.group.add(pillar);
    }
  }

  private buildGlass() {
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      roughness: 0.05,
      metalness: 0,
      transmission: 0.6,
      thickness: 0.5,
    });

    const upperBulb = new THREE.Mesh(new THREE.SphereGeometry(1.35, 32, 24), glassMat);
    upperBulb.position.y = 1.6;
    upperBulb.scale.set(1, 1.3, 1);
    this.group.add(upperBulb);

    const lowerBulb = upperBulb.clone();
    lowerBulb.position.y = -1.6;
    lowerBulb.scale.set(1, 1.3, 1);
    this.group.add(lowerBulb);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 16), glassMat);
    this.group.add(neck);
  }

  update() {
    this.sand.update();
    this.pileScale = Math.min(1.4, this.pileScale + 0.00008);
    this.pile.scale.set(this.pileScale, this.pileScale * 0.6 + 0.05, this.pileScale);
  }
}
