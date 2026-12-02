import { allCovers, captionFor, isCover } from './covers';

interface Lightbox {
  root: HTMLDivElement;
  img: HTMLImageElement;
  caption: HTMLElement;
  close: HTMLButtonElement;
  prev: HTMLButtonElement;
  next: HTMLButtonElement;
}

let lb: Lightbox | null = null;
let items: HTMLImageElement[] = [];
let index = 0;
let returnFocus: HTMLElement | null = null;

function build(): Lightbox {
  const root = document.createElement('div');
  root.className = 'rg-lb';
  root.hidden = true;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Cover image');
  root.innerHTML = `
    <figure><img alt=""><figcaption></figcaption></figure>
    <button class="rg-close" type="button" aria-label="Close">✕</button>
    <button class="rg-prev" type="button" aria-label="Previous cover">‹</button>
    <button class="rg-next" type="button" aria-label="Next cover">›</button>`;

  const parts: Lightbox = {
    root,
    img: root.querySelector('img')!,
    caption: root.querySelector('figcaption')!,
    close: root.querySelector('.rg-close')!,
    prev: root.querySelector('.rg-prev')!,
    next: root.querySelector('.rg-next')!,
  };

  root.addEventListener('click', (e) => {
    if (e.target === parts.prev) return show(index - 1);
    if (e.target === parts.next) return show(index + 1);
    close();
  });

  document.body.appendChild(root);
  return parts;
}

function show(i: number): void {
  if (!lb) return;
  index = (i + items.length) % items.length;
  const source = items[index];
  const { title, sub } = captionFor(source);

  lb.img.src = source.currentSrc || source.src;
  lb.img.alt = title || 'Comic cover';
  lb.caption.replaceChildren(title);
  if (sub) {
    const small = document.createElement('small');
    small.textContent = sub;
    lb.caption.append(small);
  }
  lb.prev.hidden = lb.next.hidden = items.length < 2;
}

function open(img: HTMLImageElement): void {
  lb ??= build();
  items = allCovers();
  returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  show(Math.max(0, items.indexOf(img)));
  lb.root.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  requestAnimationFrame(() => lb?.root.classList.add('rg-open'));
  lb.close.focus();
}

function close(): void {
  if (!lb) return;
  lb.root.classList.remove('rg-open');
  lb.root.hidden = true;
  lb.img.removeAttribute('src');
  document.documentElement.style.overflow = '';
  returnFocus?.focus();
}

function onKeydown(e: KeyboardEvent): void {
  if (!lb || lb.root.hidden) return;

  switch (e.key) {
    case 'Escape':
      close();
      break;
    case 'ArrowLeft':
      show(index - 1);
      break;
    case 'ArrowRight':
      show(index + 1);
      break;
    case 'Tab': {
      // keep focus inside the dialog
      const buttons = [lb.close, lb.prev, lb.next].filter((b) => !b.hidden);
      const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
      const step = e.shiftKey ? -1 : 1;
      buttons[(current + step + buttons.length) % buttons.length].focus();
      break;
    }
    default:
      return;
  }
  e.preventDefault();
}

function markZoomable(): void {
  for (const img of document.querySelectorAll<HTMLImageElement>('#managecomics img:not(.rg-zoomable)')) {
    if (img.complete && isCover(img)) img.classList.add('rg-zoomable');
  }
}

export function initLightbox(): void {
  // Manage Comics renders after page load, so listen on the document rather than on each image.
  document.addEventListener(
    'click',
    (e) => {
      if (!isCover(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      open(e.target);
    },
    true,
  );
  document.addEventListener('keydown', onKeydown);

  // Covers need the zoom-in cursor as soon as they load, including ones rendered later.
  document.addEventListener(
    'load',
    (e) => {
      if (e.target instanceof HTMLImageElement) markZoomable();
    },
    true,
  );
  new MutationObserver(markZoomable).observe(document.body, { childList: true, subtree: true });
  markZoomable();
}
