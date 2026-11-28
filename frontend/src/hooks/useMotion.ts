import { useEffect, useRef } from 'react';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)');

// Marca o elemento uma única vez quando ele entra na tela (design.md §2: revelar
// só uma vez e nunca em toda seção). Usado só nos carimbos dos vereditos.
// Sem IntersectionObserver o estado final aparece direto.
export function useOnceVisible<T extends HTMLElement>(className = 'is-visible') {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) { node.classList.add(className); return; }
    node.dataset.once = 'waiting';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add(className);
      observer.disconnect();
    }, { rootMargin: '0px 0px -20% 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [className]);
  return ref;
}

// Trechos da curva (posição no eixo, 0–1) que cada ato revela.
const STOPS: [number, number][] = [[0, .25], [.25, .6], [.6, .82], [.82, 1]];

// Anatomia: a rolagem só é LIDA, nunca controlada (sem snap, sem preventDefault).
// Ato ativo = o último cujo topo passou de 60% da tela. --story-x avança em x
// dentro do trecho do ato. Escreve direto no style (nada de setState por quadro).
export function useStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = sectionRef.current, figure = figureRef.current;
    if (!section || !figure) return;
    const media = reduced();
    const acts = [...section.querySelectorAll<HTMLElement>('[data-act-index]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = innerHeight * .6;
      let index = 0, t = 0;
      acts.forEach((act, i) => {
        const r = act.getBoundingClientRect();
        if (r.top <= line) { index = i; t = Math.max(0, Math.min(1, (line - r.top) / Math.max(1, r.height * .7))); }
      });
      const [a, b] = STOPS[index];
      const x = media.matches ? 1 : a + (b - a) * t;
      figure.style.setProperty('--story-x', x.toFixed(4));
      const act = String(index + 1);
      if (figure.dataset.act !== act) figure.dataset.act = act;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    media.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      media.removeEventListener('change', schedule);
    };
  }, []);
  return { sectionRef, figureRef };
}
