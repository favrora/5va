import fallback from '../data/google-rating.json';
import { displayDate, summary, validRating } from '../data/rating';

export async function refreshRating() {
  if (location.origin !== 'https://5varepair.com') return;
  const response = await fetch('/google-rating.json', {
    cache: 'no-cache',
    credentials: 'omit',
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) return;
  const next: unknown = await response.json();
  if (!validRating(next)) return;
  const before = summary(fallback);
  const after = summary(next);
  if (before === after) return;
  for (const el of document.querySelectorAll('[data-google-rating]')) el.textContent = next.rating;
  for (const el of document.querySelectorAll('[data-review-count]'))
    el.textContent = String(next.reviewCount);
  for (const el of document.querySelectorAll('[data-google-stars]')) {
    el.setAttribute('aria-label', `${next.rating} out of 5 stars`);
    const stars = el.querySelector('span');
    if (stars) stars.style.clipPath = `inset(0 ${100 - Number(next.rating) * 20}% 0 0)`;
  }
  const checked = displayDate(next.checkedOn);
  for (const el of document.querySelectorAll<HTMLAnchorElement>('a[title*="checked"]')) {
    if (el.querySelector('[data-google-rating]'))
      el.title = el.title.replace(displayDate(fallback.checkedOn), checked);
  }
  const note = document.querySelector('[data-review-note]');
  if (note?.textContent)
    note.textContent = note.textContent.replace(displayDate(fallback.checkedOn), checked);
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[content]')) {
    if (meta.content.includes(before)) meta.content = meta.content.replace(before, after);
  }
  for (const node of document.querySelectorAll('script[type="application/ld+json"]')) {
    if (node.textContent?.includes(before))
      node.textContent = node.textContent.replaceAll(before, after);
  }
}
