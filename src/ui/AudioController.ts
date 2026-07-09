export class AudioController {
  private audio: HTMLAudioElement | null = null;
  private muted = false;
  readonly button: HTMLButtonElement;

  constructor() {
    this.button = document.createElement('button');
    this.button.id = 'mute-btn';
    this.button.textContent = '♪';
    this.button.title = 'Toggle sound';
    document.body.appendChild(this.button);

    this.button.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleMute();
    });
  }

  async load(src = '/audio/ambient.mp3') {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = 'auto';

    try {
      await new Promise<void>((resolve, reject) => {
        audio.addEventListener('canplaythrough', () => resolve(), { once: true });
        audio.addEventListener('error', () => reject(), { once: true });
        audio.load();
      });
      this.audio = audio;
    } catch {
      this.audio = null;
    }
  }

  async play() {
    if (!this.audio) return;
    try {
      await this.audio.play();
    } catch {
      // Autoplay blocked or missing file — silent fallback
    }
  }

  show() {
    this.button.classList.add('visible');
  }

  private toggleMute() {
    this.muted = !this.muted;
    if (this.audio) {
      this.audio.muted = this.muted;
    }
    this.button.textContent = this.muted ? '∅' : '♪';
  }
}
