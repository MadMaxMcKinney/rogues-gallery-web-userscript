import styles from './styles/index.css?inline';
import lightboxStyles from './lightbox/lightbox.css?inline';
import { initLightbox } from './lightbox';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap';

function onReady(fn: () => void): void {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true });
  } else {
    fn();
  }
}

// At document-start <head> may not exist yet, so attach to <html> right away to avoid a
// flash of the light theme. The parser then puts the site's stylesheets after it, so move
// it to the end once the DOM is ready to make these rules win ties again.
function injectStyles(): void {
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = FONT_URL;

  const style = document.createElement('style');
  style.id = 'rogues-gallery-userscript';
  style.textContent = styles + '\n' + lightboxStyles;

  document.documentElement.append(font, style);
  onReady(() => document.documentElement.append(style));
}

injectStyles();

if (location.pathname.startsWith('/pages/managecomics')) {
  onReady(initLightbox);
}
