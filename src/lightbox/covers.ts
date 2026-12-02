export interface Caption {
  title: string;
  sub?: string;
}

export function isCover(el: EventTarget | null): el is HTMLImageElement {
  return (
    el instanceof HTMLImageElement &&
    el.closest('#managecomics') !== null &&
    // the subscribe dialog has its own thumbnail; leave it alone
    el.closest('.mc-modal, .mc-delete-btn') === null &&
    !el.src.includes('gf-image-placeholder') &&
    el.naturalWidth > 100
  );
}

export function allCovers(): HTMLImageElement[] {
  return [...document.querySelectorAll('#managecomics img')].filter(isCover);
}

const text = (el: Element | null | undefined): string =>
  el?.textContent?.trim().replace(/\s+/g, ' ') ?? '';

// The Manage Comics markup has no alt text, so the caption comes from the nearest label.
export function captionFor(img: HTMLImageElement): Caption {
  const main = img.closest('.mc-product-main');
  if (main) return { title: text(main.querySelector('.mc-product-title')) };

  const cell = img.closest('[class*="mc-col"]');
  const variantName = cell?.querySelector('span');
  if (variantName && img.closest('.mc-product-covers-list')) {
    return { title: text(variantName), sub: text(cell?.querySelector('strong')) };
  }

  const heading = img.closest('.mc-row')?.querySelector('.mc-recent-cover-title');
  return { title: text(heading) || text(variantName) };
}
