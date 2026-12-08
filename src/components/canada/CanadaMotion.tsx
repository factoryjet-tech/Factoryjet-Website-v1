'use client';

import { useEffect } from 'react';

/** CadenceWorks ai-page.ts / scroll.ts timing, with scoped React cleanup. */
export default function CanadaMotion({ rootId }: { rootId: string }) {
  useEffect(() => {
    let cancelled = false;
    let started = false;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};
    const root = document.getElementById(rootId);
    if (!root) return;
    root.dataset.motion = 'pending';

    async function start() {
      if (started) return;
      if (preference.matches) {
        root!.dataset.motion = 'reduced';
        return;
      }
      started = true;
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'), import('gsap/SplitText'),
      ]);
      await document.fonts.ready;
      if (cancelled || !root?.isConnected) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      const media = gsap.matchMedia();
      const splits: { revert: () => void }[] = [];
      const rootContext = gsap.context(() => {
        media.add('(prefers-reduced-motion: no-preference)', () => {
          root.dataset.motion = 'on';
          const faqCleanups: (() => void)[] = [];
          const animations = new Map<HTMLDetailsElement, Animation>();
          const targets = new Map<HTMLDetailsElement, boolean>();
          const details = [...root.querySelectorAll<HTMLDetailsElement>('.cd-faq details')];
          const transition = (item: HTMLDetailsElement, opening: boolean) => {
            const answer = item.querySelector<HTMLElement>('.cd-answer-shell');
            if (!answer) return;
            targets.set(item, opening);
            const wasOpen = item.open;
            const fromHeight = wasOpen ? answer.getBoundingClientRect().height : 0;
            const fromOpacity = wasOpen ? Number(getComputedStyle(answer).opacity) : 0;
            animations.get(item)?.cancel();
            if (opening) item.open = true;
            answer.style.overflow = 'hidden';
            const animation = answer.animate([
              { height: `${fromHeight}px`, opacity: fromOpacity },
              { height: opening ? `${answer.scrollHeight}px` : '0px', opacity: opening ? 1 : 0 },
            ], { duration: opening ? 360 : 280, easing: opening ? 'cubic-bezier(.22,1,.36,1)' : 'cubic-bezier(.4,0,.2,1)', fill: 'both' });
            animations.set(item, animation);
            animation.finished.then(() => {
              if (animations.get(item) !== animation) return;
              item.open = opening;
              animation.cancel();
              answer.style.overflow = '';
              animations.delete(item);
              targets.delete(item);
              ScrollTrigger.refresh();
            }).catch(() => {});
          };
          details.forEach(item => {
            const summary = item.querySelector('summary');
            const name = item.getAttribute('name');
            item.removeAttribute('name');
            const toggle = (event: Event) => {
              event.preventDefault();
              const opening = !(targets.get(item) ?? item.open);
              if (opening) details.filter(other => other !== item && other.open).forEach(other => transition(other, false));
              transition(item, opening);
            };
            summary?.addEventListener('click', toggle);
            faqCleanups.push(() => {
              summary?.removeEventListener('click', toggle);
              animations.get(item)?.cancel();
              item.querySelector<HTMLElement>('.cd-answer-shell')?.style.removeProperty('overflow');
              targets.delete(item);
              if (name) item.setAttribute('name', name);
            });
          });

          root.querySelectorAll<HTMLElement>('[data-mask-heading]').forEach((heading, index) => {
            const hero = heading.tagName === 'H1';
            const split = SplitText.create(heading, {
              type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'ca-devora-line',
              onSplit(self) {
                return gsap.from(self.lines, {
                  yPercent: 120, duration: hero ? 1.05 : 0.9, ease: 'expo.out', stagger: 0.08,
                  delay: hero ? 0.1 : 0,
                  ...(!hero && { scrollTrigger: { trigger: heading, start: 'top 86%', once: true } }),
                });
              },
            });
            splits.push(split);
          });
          gsap.from(root.querySelectorAll('[data-hero-rise]'), {
            y: 16, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06, delay: 0.3,
          });
          root.querySelectorAll<HTMLElement>('[data-clip-reveal]').forEach(art => {
            gsap.fromTo(art, { clipPath: 'inset(0% 0% 20% 0%)', filter: 'blur(6px)' }, {
              clipPath: 'inset(0% 0% 0% 0%)', filter: 'blur(0px)', duration: 0.6,
              ease: 'power1.out', scrollTrigger: { trigger: art, start: 'top 90%', once: true },
            });
          });
          root.querySelectorAll<HTMLElement>('[data-card-reveal]').forEach(card => {
            gsap.from(card, {
              y: 24, duration: 0.6, ease: 'power1.out',
              scrollTrigger: { trigger: card, start: 'top 94%', once: true },
            });
          });
          return () => {
            faqCleanups.forEach(dispose => dispose());
            splits.splice(0).forEach(split => split.revert());
            root.dataset.motion = 'reduced';
          };
        });
        media.add('(min-width: 992px) and (prefers-reduced-motion: no-preference)', () => {
          root.querySelectorAll<HTMLElement>('[data-scroll-stage]').forEach(stage => {
            const cards = stage.querySelectorAll('[data-stage-item]');
            cards.forEach((card, index) => {
              gsap.fromTo(card, { y: index * 120 }, {
                y: 0, ease: 'none', scrollTrigger: {
                  trigger: stage, start: 'top 85%', end: 'top 15%', scrub: 0.8,
                },
              });
            });
          });
        });
      }, root);
      cleanup = () => { media.revert(); rootContext.revert(); splits.forEach(split => split.revert()); };
      ScrollTrigger.refresh();
    }
    const begin = () => { start().catch(() => { cleanup(); if (root) root.dataset.motion = 'unavailable'; }); };
    const changed = () => { if (!preference.matches) begin(); };
    preference.addEventListener('change', changed);
    begin();
    return () => { cancelled = true; preference.removeEventListener('change', changed); cleanup(); };
  }, [rootId]);
  return null;
}
