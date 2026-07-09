import * as THREE from 'three';

export class CrowdLayer {
  readonly group = new THREE.Group();
  private readonly count = 120;

  constructor() {
    const geo = new THREE.CapsuleGeometry(0.2, 0.75, 4, 8);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x080808,
      roughness: 0.95,
      metalness: 0,
    });

    const mesh = new THREE.InstancedMesh(geo, mat, this.count);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < this.count; i++) {
      const row = Math.floor(i / 20);
      const col = i % 20;
      const x = (col - 9.5) * 0.55 + (Math.random() - 0.5) * 0.2;
      const z = 8 + row * 0.45 + (Math.random() - 0.5) * 0.15;
      const height = 0.85 + (Math.random() - 0.5) * 0.15;

      dummy.position.set(x, -3.2, z);
      dummy.scale.set(1, height, 1);
      dummy.rotation.y = Math.PI + (Math.random() - 0.5) * 0.15;
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
    this.group.add(mesh);
  }
}
