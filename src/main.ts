import './style.css';
import { SceneManager } from './scene/SceneManager';
import { LoadingScreen } from './ui/LoadingScreen';
import { AudioController } from './ui/AudioController';

async function main() {
  const app = document.getElementById('app');
  if (!app) return;

  const loading = new LoadingScreen();
  const audio = new AudioController();

  const [scene] = await Promise.all([
    Promise.resolve().then(() => {
      const manager = new SceneManager(app);
      manager.start();
      loading.markLoaded();
      return manager;
    }),
    audio.load(),
  ]);

  await loading.waitForEnter();
  void audio.play();
  audio.show();

  window.addEventListener('beforeunload', () => scene.dispose());
}

main();
