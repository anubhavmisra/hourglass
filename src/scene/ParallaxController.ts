import * as THREE from 'three';

const FOREGROUND_FACTOR = 1.0;
const MIDGROUND_FACTOR = 0.4;
const BACKGROUND_FACTOR = 0.15;
const MAX_OFFSET = 1.8;

export class ParallaxController {
  private pointer = new THREE.Vector2(0, 0);
  private gyro = new THREE.Vector2(0, 0);
  private useGyro = false;
  private readonly foreground: THREE.Group;
  private readonly midground: THREE.Group;
  private readonly background: THREE.Group;
  private baseForeground = new THREE.Vector3();
  private baseMidground = new THREE.Vector3();
  private baseBackground = new THREE.Vector3();

  constructor(
    foreground: THREE.Group,
    midground: THREE.Group,
    background: THREE.Group,
  ) {
    this.foreground = foreground;
    this.midground = midground;
    this.background = background;

    this.baseForeground.copy(foreground.position);
    this.baseMidground.copy(midground.position);
    this.baseBackground.copy(background.position);

    window.addEventListener('pointermove', this.onPointerMove);
    this.setupGyro();
  }

  private onPointerMove = (e: PointerEvent) => {
    this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  };

  private setupGyro() {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (!isMobile || !window.DeviceOrientationEvent) return;

    const requestPermission = (
      DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }
    ).requestPermission;

    const attach = () => {
      window.addEventListener('deviceorientation', this.onOrientation);
      this.useGyro = true;
    };

    if (typeof requestPermission === 'function') {
      const onTap = () => {
        requestPermission()
          .then((state) => {
            if (state === 'granted') attach();
          })
          .catch(() => undefined);
        window.removeEventListener('click', onTap);
      };
      window.addEventListener('click', onTap);
    } else {
      attach();
    }
  }

  private onOrientation = (e: DeviceOrientationEvent) => {
    if (e.gamma == null || e.beta == null) return;
    this.gyro.x = THREE.MathUtils.clamp(e.gamma / 45, -1, 1);
    this.gyro.y = THREE.MathUtils.clamp((e.beta - 45) / 45, -1, 1);
  };

  update() {
    const source = this.useGyro ? this.gyro : this.pointer;

    this.foreground.position.x = this.baseForeground.x + source.x * MAX_OFFSET * FOREGROUND_FACTOR;
    this.foreground.position.y = this.baseForeground.y + source.y * MAX_OFFSET * 0.3 * FOREGROUND_FACTOR;

    this.midground.position.x = this.baseMidground.x + source.x * MAX_OFFSET * MIDGROUND_FACTOR;
    this.midground.position.y = this.baseMidground.y + source.y * MAX_OFFSET * 0.3 * MIDGROUND_FACTOR;

    this.background.position.x = this.baseBackground.x + source.x * MAX_OFFSET * BACKGROUND_FACTOR;
    this.background.position.y = this.baseBackground.y + source.y * MAX_OFFSET * 0.3 * BACKGROUND_FACTOR;
  }

  dispose() {
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('deviceorientation', this.onOrientation);
  }
}
