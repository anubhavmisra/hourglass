import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const ColorGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    varying vec2 vUv;

    float grain(vec2 uv, float t) {
      return fract(sin(dot(uv + t, vec2(12.9898, 78.233))) * 43758.5453) * 0.08;
    }

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
      vec3 desat = mix(color.rgb, vec3(gray), 0.72);
      desat.r = max(desat.r, color.r * 0.85);
      vec2 centered = vUv - 0.5;
      float vignette = 1.0 - dot(centered, centered) * 1.6;
      desat *= clamp(vignette, 0.3, 1.0);
      desat += grain(vUv, uTime) - 0.04;
      gl_FragColor = vec4(desat, color.a);
    }
  `,
};

export class PostProcessing {
  readonly composer: EffectComposer;
  private colorPass: ShaderPass;

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    const size = new THREE.Vector2(window.innerWidth, window.innerHeight);
    this.composer = new EffectComposer(renderer);
    this.composer.addPass(new RenderPass(scene, camera));

    const bloom = new UnrealBloomPass(size, 0.55, 0.4, 0.85);
    this.composer.addPass(bloom);

    this.colorPass = new ShaderPass(ColorGradeShader);
    this.composer.addPass(this.colorPass);
  }

  setSize(width: number, height: number) {
    this.composer.setSize(width, height);
  }

  update(elapsed: number) {
    this.colorPass.uniforms.uTime.value = elapsed;
  }

  render() {
    this.composer.render();
  }
}
