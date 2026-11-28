export const IS_PREVIEW =
  process.env.PREVIEW_MODE === 'true' || process.env.NEXT_PUBLIC_PREVIEW_MODE === 'true';

/**
 * Informational and core interaction routes that users ARE allowed to visit even in Preview Mode.
 */
export const ALLOWED_PREVIEW_ROUTES = [
  '/',
  '/about',
  '/doctors',
  '/doctor',
  '/technology',
  '/contact',
  '/services',
  '/pre-book',
  '/book-appointment',
  '/article',
  '/articles',
  '/blog',
  '/blogs',
  '/faq',
  '/research',
  '/publications',
  '/research-papers',
];

/**
 * Checks if a given destination URL/path is in the allowed preview list.
 */
export function isAllowedPreviewRoute(url) {
  if (!url) return false;
  if (url === '#' || url === '') return false;

  // External communication links (telephony, messaging, email, external URLs) are always allowed
  if (
    url.startsWith('tel:') ||
    url.startsWith('mailto:') ||
    url.startsWith('https://wa.me') ||
    url.startsWith('https://api.whatsapp.com') ||
    url.startsWith('http://') ||
    url.startsWith('https://')
  ) {
    return true;
  }

  // Clean off origin if absolute URL
  const cleanUrl = url.replace(/^(?:https?:\/\/[^\/]+)/i, '');
  // Clean off query parameters and hash fragments
  const path = cleanUrl.split('?')[0].split('#')[0];

  return ALLOWED_PREVIEW_ROUTES.some(
    (allowed) => path === allowed || path.startsWith(`${allowed}/`)
  );
}

/**
 * Displays a lightweight, non-blocking toast when actions are attempted in preview mode.
 */
export function showPreviewToast(message = 'Preview mode – submissions disabled') {
  if (typeof document === 'undefined') return;

  const existingToast = document.getElementById('preview-toast-notification');
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement('div');
  toast.id = 'preview-toast-notification';
  toast.className =
    'fixed bottom-6 right-6 z-[9999] bg-[#0A1E3F] text-white px-4 py-3 rounded-xl shadow-2xl border border-[#DFBF64]/40 flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2 duration-200';
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full bg-[#DFBF64] shrink-0 animate-pulse"></span>
    <span>${message}</span>
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 300ms ease';
      setTimeout(() => toast.remove(), 300);
    }
  }, 3000);
}
