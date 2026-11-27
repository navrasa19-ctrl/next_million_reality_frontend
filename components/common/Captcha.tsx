'use client';
import { useEffect, useRef } from 'react';

type Turnstile = { render: (element: HTMLElement, options: { sitekey: string; callback: (token: string) => void; 'expired-callback': () => void; 'error-callback': () => void }) => string; remove: (id: string) => void };
export function Captcha({ onToken }: { onToken: (token: string) => void }) {
  const element = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  useEffect(() => {
    if (!siteKey) return;
    let widget: string | undefined;
    const getApi = () => (window as Window & { turnstile?: Turnstile }).turnstile;
    const mount = () => {
      if (!widget && element.current && getApi()) widget = getApi()?.render(element.current, { sitekey: siteKey, callback: onToken, 'expired-callback': () => onToken(''), 'error-callback': () => onToken('') });
    };
    let script = document.querySelector<HTMLScriptElement>('script[data-nm-turnstile]');
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.dataset.nmTurnstile = 'true';
      document.head.appendChild(script);
    }
    script.addEventListener('load', mount);
    mount();
    return () => { script.removeEventListener('load', mount); if (widget) getApi()?.remove(widget); };
  }, [siteKey, onToken]);
  return siteKey ? <div ref={element} /> : null;
}
