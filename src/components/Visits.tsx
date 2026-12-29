'use client';

import { useEffect } from 'react';

// Tells external.tanujp.com that the page was visited, which tabs and cards were opened, which links were
// followed, how far each tab was scrolled and what was on the screen for how long. What is kept, and for how
// long, is on fineprint.tanujp.com/portfolio/privacy. No cookies, and nothing on the page waits for it.
const TO = 'https://external.tanujp.com/internal-request';
// Away from the mouse and keyboard for this long, nobody is counted as looking
const IDLE_MS = 60_000;

type Said = { kind: 'visit' | 'tab' | 'open' | 'click' | 'seen' | 'scroll'; what: string; to?: string; amount?: number };

const text = (el: Element | null | undefined) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const named = (...parts: (string | null | undefined)[]) => parts.filter(Boolean).join(': ');
const sectionOf = (el: Element) => el.closest('section[id]')?.id ?? '';

// What a click was about, read off the page, so that no component has to know about this
function meaning(target: Element): Said | null {
  const card = target.closest('.card-control-host');
  const about = named(sectionOf(target), text(card?.querySelector('h3')));

  const link = target.closest<HTMLAnchorElement>('a[href]');
  if (link) return { kind: 'click', what: named(about, link.getAttribute('aria-label') || text(link) || link.title), to: link.href };
  const tab = target.closest('nav button');
  if (tab) return { kind: 'tab', what: text(tab).toLowerCase() };
  if (target.closest('button') && !target.closest('.card-control')) return null;
  // Opening a card counts, closing it again doesn't
  if (card?.querySelector('.card-control')?.getAttribute('data-active') === 'false') return { kind: 'open', what: about };
  return null;
}

// Every card, and every heading that isn't on one, that is at least half on the screen (or fills half of it)
function onScreen(host: Element): Set<string> {
  const box = host.getBoundingClientRect();
  const found = new Set<string>();
  host.querySelectorAll('.card-control-host, section[id] h3').forEach((el) => {
    if (el.tagName === 'H3' && el.closest('.card-control-host')) return;
    const r = el.getBoundingClientRect();
    const shown = Math.min(r.bottom, box.bottom) - Math.max(r.top, box.top);
    const name = text(el.tagName === 'H3' ? el : el.querySelector('h3'));
    if (name && r.height > 0 && shown >= Math.min(r.height, box.height) / 2) found.add(named(sectionOf(el), name));
  });
  return found;
}

export default function Visits() {
  useEffect(() => {
    const own = ['tanujp.com', 'www.tanujp.com'].includes(window.location.hostname);
    // A browser that asks not to be followed isn't
    if (!own || (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl) return;

    const asked = new URLSearchParams(window.location.search);
    const seconds = new Map<string, number>();
    const depth = new Map<string, number>();
    const told = new Map<string, number>();
    let active = Date.now();

    const say = (...events: Said[]) => {
      try {
        for (let i = 0; i < events.length; i += 50) {
          navigator.sendBeacon(TO, JSON.stringify({
            events: events.slice(i, i + 50),
            i: asked.get('i') ?? '',
            src: asked.get('src') ?? '',
            referrer: document.referrer,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            screen: `${window.screen.width}x${window.screen.height}`,
          }));
        }
      } catch { /* never in the way of the page */ }
    };

    // Once a second, note what's on the screen. The page is there twice, for phones and for desktops, and one is hidden
    const look = () => {
      if (document.hidden || Date.now() - active > IDLE_MS) return;
      const host = Array.from(document.querySelectorAll('.scroll-host')).find((h) => h.clientHeight > 0);
      const section = host?.querySelector('section[id]')?.id;
      if (!host || !section) return;
      onScreen(host).forEach((name) => seconds.set(name, (seconds.get(name) ?? 0) + 1));
      const far = Math.min(100, Math.round(((host.scrollTop + host.clientHeight) / host.scrollHeight) * 100));
      depth.set(section, Math.max(depth.get(section) ?? 0, far));
    };
    // Said when they leave or look away. Passing something by for a second isn't looking at it
    const sum = () => {
      const events: Said[] = [];
      seconds.forEach((amount, what) => {
        if (amount < 2) return;
        events.push({ kind: 'seen', what, amount });
        seconds.delete(what);
      });
      depth.forEach((amount, what) => {
        if (amount <= (told.get(what) ?? 0)) return;
        events.push({ kind: 'scroll', what, amount });
        told.set(what, amount);
      });
      if (events.length) say(...events);
    };

    say({ kind: 'visit', what: window.location.pathname });
    const timer = window.setInterval(look, 1000);

    const onClick = (e: Event) => {
      active = Date.now();
      const said = e.target instanceof Element ? meaning(e.target) : null;
      if (said) say(said);
    };
    const onKey = (e: KeyboardEvent) => {
      active = Date.now();
      // Enter on a link or a button already arrives as a click; a card turns over by key alone
      if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof Element && e.target.matches('.flip-card')) {
        const said = meaning(e.target);
        if (said) say(said);
      }
    };
    const onMove = () => { active = Date.now(); };
    const onHide = () => { if (document.hidden) sum(); };

    // Capture: the links on the cards stop their clicks from going further, and scrolling doesn't bubble
    const quiet = { capture: true, passive: true };
    document.addEventListener('click', onClick, true);
    document.addEventListener('auxclick', onClick, true);
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('pointermove', onMove, quiet);
    document.addEventListener('scroll', onMove, quiet);
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', sum);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('auxclick', onClick, true);
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('pointermove', onMove, quiet);
      document.removeEventListener('scroll', onMove, quiet);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', sum);
    };
  }, []);
  return null;
}
