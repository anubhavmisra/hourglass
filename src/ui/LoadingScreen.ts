export class LoadingScreen {
  readonly element: HTMLDivElement;
  private resolved = false;
  private resolveReady!: () => void;
  readonly ready: Promise<void>;

  constructor() {
    this.ready = new Promise((resolve) => {
      this.resolveReady = resolve;
    });

    this.element = document.createElement('div');
    this.element.id = 'loading-screen';
    this.element.innerHTML = `
      <h1>Hourglass</h1>
      <p>Click to enter</p>
      <div id="loading-bar"><span></span></div>
    `;
    document.body.appendChild(this.element);
  }

  markLoaded() {
    if (!this.resolved) {
      this.resolved = true;
      this.resolveReady();
    }
  }

  waitForEnter(): Promise<void> {
    return new Promise((resolve) => {
      this.element.addEventListener(
        'click',
        () => {
          this.element.classList.add('hidden');
          setTimeout(() => {
            this.element.remove();
            resolve();
          }, 200);
        },
        { once: true },
      );
    });
  }
}
