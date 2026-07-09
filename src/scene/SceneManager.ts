import * as THREE from 'three';
import { HallLayer } from './layers/HallLayer';
import { HourglassLayer } from './layers/HourglassLayer';
import { CrowdLayer } from './layers/CrowdLayer';
import { ParallaxController } from './ParallaxController';
import { PostProcessing } from './PostProcessing';

export class SceneManager {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly renderer: THREE.WebGLRenderer;
  readonly post: PostProcessing;

  readonly backgroundGroup = new THREE.Group();
  readonly midgroundGroup = new THREE.Group();
  readonly foregroundGroup = new THREE.Group();

  private hall: HallLayer;
  private hourglass: HourglassLayer;
  private crowd: CrowdLayer;
  private parallax: ParallaxController;
  private clock = new THREE.Clock();
  private animationId = 0;

  constructor(container: HTMLElement) {
    this.scene.fog = new THREE.FogExp2(0x0a0a0a, 0.018);
    this.scene.background = new THREE.Color(0x050505);

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 200);
    this.camera.position.set(0, 1.5, 14);
    this.camera.lookAt(0, 3, -4);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.85;
    container.appendChild(this.renderer.domElement);

    this.hall = new HallLayer();
    this.hourglass = new HourglassLayer();
    this.crowd = new CrowdLayer();

    this.backgroundGroup.add(this.hall.group);
    this.midgroundGroup.add(this.hourglass.group);
    this.foregroundGroup.add(this.crowd.group);

    this.scene.add(this.backgroundGroup);
    this.scene.add(this.midgroundGroup);
    this.scene.add(this.foregroundGroup);

    this.setupLighting();

    this.parallax = new ParallaxController(
      this.foregroundGroup,
      this.midgroundGroup,
      this.backgroundGroup,
    );

    this.post = new PostProcessing(this.renderer, this.scene, this.camera);
    window.addEventListener('resize', this.onResize);
  }

  private setupLighting() {
    const ambient = new THREE.AmbientLight(0x222222, 0.4);
    this.scene.add(ambient);

    const backLight = new THREE.DirectionalLight(0xffffff, 2.2);
    backLight.position.set(0, 12, -20);
    this.scene.add(backLight);

    const rim = new THREE.DirectionalLight(0xffeedd, 0.3);
    rim.position.set(-10, 5, 10);
    this.scene.add(rim);

    const sandGlow = new THREE.PointLight(0xc41e3a, 1.5, 20);
    sandGlow.position.set(0, 2, 2);
    this.scene.add(sandGlow);
  }

  private onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.post.setSize(w, h);
  };

  start() {
    const tick = () => {
      this.animationId = requestAnimationFrame(tick);
      const elapsed = this.clock.getElapsedTime();

      this.hall.update(elapsed);
      this.hourglass.update();
      this.parallax.update();
      this.post.update(elapsed);
      this.post.render();
    };
    tick();
  }

  dispose() {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.onResize);
    this.parallax.dispose();
    this.renderer.dispose();
  }
}
