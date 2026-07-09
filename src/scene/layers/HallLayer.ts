import * as THREE from 'three';

export class HallLayer {
  readonly group = new THREE.Group();
  private dust: THREE.Points;

  constructor() {
    this.buildArchitecture();
    this.dust = this.buildDust();
    this.group.add(this.dust);
  }

  private buildArchitecture() {
    const floorGeo = new THREE.PlaneGeometry(80, 60);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.95,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -4;
    this.group.add(floor);

    const ceiling = floor.clone();
    ceiling.position.y = 22;
    ceiling.rotation.x = Math.PI / 2;
    this.group.add(ceiling);

    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      roughness: 0.9,
      metalness: 0.1,
    });

    const pillarPositions = [
      [-18, 0, -8],
      [-10, 0, -8],
      [10, 0, -8],
      [18, 0, -8],
      [-14, 0, 6],
      [14, 0, 6],
    ];

    for (const [x, y, z] of pillarPositions) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 26, 2.2), pillarMat);
      pillar.position.set(x, y + 9, z);
      this.group.add(pillar);
    }

    const balconyMat = new THREE.MeshStandardMaterial({
      color: 0x141414,
      roughness: 0.85,
    });
    const balcony = new THREE.Mesh(new THREE.BoxGeometry(50, 0.4, 4), balconyMat);
    balcony.position.set(0, 8, -12);
    this.group.add(balcony);

    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(70, 28),
      new THREE.MeshStandardMaterial({ color: 0x0d0d0d, roughness: 1 }),
    );
    backWall.position.set(0, 10, -18);
    this.group.add(backWall);

    const windowMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 2.5,
      transparent: true,
      opacity: 0.85,
    });

    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 7; col++) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 6), windowMat);
        win.position.set(-16.5 + col * 5.5, 12 + row * 7, -17.8);
        this.group.add(win);

        const frame = new THREE.Mesh(
          new THREE.BoxGeometry(5.8, 6.3, 0.15),
          new THREE.MeshStandardMaterial({ color: 0x222222 }),
        );
        frame.position.copy(win.position);
        frame.position.z += 0.1;
        this.group.add(frame);
      }
    }

    const sideWallMat = new THREE.MeshStandardMaterial({ color: 0x0f0f0f, roughness: 1 });
    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(40, 28), sideWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-35, 10, 0);
    this.group.add(leftWall);

    const rightWall = leftWall.clone();
    rightWall.position.x = 35;
    rightWall.rotation.y = -Math.PI / 2;
    this.group.add(rightWall);
  }

  private buildDust() {
    const count = 400;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = Math.random() * 20 + 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xaaaaaa,
      size: 0.08,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    return new THREE.Points(geo, mat);
  }

  update(elapsed: number) {
    const positions = this.dust.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < positions.count; i++) {
      let y = positions.getY(i);
      y += Math.sin(elapsed * 0.3 + i) * 0.002;
      positions.setY(i, y);
    }
    positions.needsUpdate = true;
  }
}
