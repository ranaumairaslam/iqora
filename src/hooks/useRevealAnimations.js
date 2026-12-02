import { useEffect } from 'react';

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  const viewHeight = window.innerHeight || document.documentElement.clientHeight;
  const viewWidth = window.innerWidth || document.documentElement.clientWidth;
  return rect.bottom > 0 && rect.right > 0 && rect.top < viewHeight && rect.left < viewWidth;
}

export default function useRevealAnimations(pageKey) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('motion-ready');
    const revealItems = document.querySelectorAll('[data-reveal]');
    const staggerGroups = document.querySelectorAll('[data-reveal-stagger]');
    const allItems = [...revealItems, ...staggerGroups];

    if (!('IntersectionObserver' in window)) {
      allItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -4% 0px' });

    allItems.forEach((item) => {
      if (isInViewport(item)) {
        item.classList.add('is-visible');
        return;
      }
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, [pageKey]);
}