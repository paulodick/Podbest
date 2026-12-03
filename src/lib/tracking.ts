// Eventos enviados ao dataLayer do GTM (GTM-5VV7PDJL).
// As tags do GA4 e da Meta leem estes eventos dentro do GTM.

type Params = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: Params[];
  }
}

export function track(event: string, params: Params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

// Um único ouvinte de clique para todos os links do site: evita marcar link por link.
export function initLinkTracking() {
  document.addEventListener(
    'click',
    (e) => {
      const target = e.target as Element | null;
      const link = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute('href') || '';

      if (href.startsWith('mailto:')) {
        track('click_mailto');
        return;
      }

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      const host = url.hostname.replace(/^www\./, '');

      if (host === 'bestmedical.com.br') {
        track('click_best_medical', { link_content: url.searchParams.get('utm_content') || 'outro' });
      } else if (host.endsWith('youtube.com') || host === 'youtu.be') {
        track('click_youtube', { link_content: url.pathname.startsWith('/@') ? 'canal' : 'episodio' });
      } else if (host.endsWith('instagram.com')) {
        track('click_instagram');
      }
    },
    true
  );
}
