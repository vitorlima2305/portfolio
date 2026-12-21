// Revelação discreta ao rolar: marca [data-reveal] com .is-in quando entra na tela (uma vez só).
// O CSS em global.css faz o fade + 14–16px de subida; com "reduzir movimento" ele não esconde nada.
(window as unknown as { __motion?: boolean }).__motion = true;

const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (!('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );
  items.forEach((el) => io.observe(el));
}
