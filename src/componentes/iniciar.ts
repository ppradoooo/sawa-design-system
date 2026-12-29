/** Da vida a los componentes con un solo escucha. Llámalo una vez, al cargar la página. */
const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const pistaDe = (c: Element) => c.querySelector<HTMLElement>('.sw-carrusel__pista');
const laminaDe = (p: HTMLElement) => Math.round(p.scrollLeft / (p.clientWidth + 16));
const irA = (c: Element, i: number) => {
  const p = pistaDe(c);
  p?.scrollTo({ left: i * (p.clientWidth + 16), behavior: reducido() ? 'auto' : 'smooth' });
};
/** Marca el banner a la vista y deja fuera del teclado a los demás. */
const marcar = (c: Element) => {
  const p = pistaDe(c);
  if (!p) return;
  const actual = laminaDe(p);
  [...p.children].forEach((x, i) => x.toggleAttribute('inert', i !== actual));
  c.querySelectorAll('[data-lamina]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === actual)));
};
const iniciados = new WeakSet<Document | HTMLElement>();
export const iniciar = (raiz: Document | HTMLElement = document): void => {
  if (iniciados.has(raiz)) return;
  iniciados.add(raiz);
  // Un solo reloj para todos los carruseles. Espera si están en pausa, con el cursor o el teclado encima, o detrás de una ventana.
  setInterval(() => raiz.querySelectorAll('[data-sw="carrusel"]').forEach((c) => {
    const p = pistaDe(c);
    if (!p) return;
    marcar(c);
    if (c.getAttribute('data-pausado') === 'true' || reducido() || document.hidden || c.matches(':hover, :focus-within') || document.querySelector('dialog[open]')) return;
    irA(c, (laminaDe(p) + 1) % p.children.length);
  }), 6000);
  raiz.addEventListener('scroll', (e) => {
    const c = e.target instanceof Element && e.target.classList.contains('sw-carrusel__pista') ? e.target.closest('.sw-carrusel') : null;
    if (c) marcar(c);
  }, true);
  raiz.addEventListener('click', (e) => {
    const origen = e.target as HTMLElement;
    const el = origen.closest<HTMLElement>('[data-sw]');
    if (!el) return;
    const cambiar = (atributo: string) => el.setAttribute(atributo, String(el.getAttribute(atributo) !== 'true'));
    const avisar = (detail: unknown) => el.dispatchEvent(new CustomEvent('sw-cambio', { bubbles: true, detail }));
    switch (el.dataset.sw) {
      case 'elegir': {
        const b = origen.closest('button');
        if (!b) return;
        el.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        avisar(b.textContent);
        break;
      }
      case 'interruptor': cambiar('aria-checked'); avisar(el.getAttribute('aria-checked') === 'true'); break;
      case 'favorito':
      case 'me-gusta': cambiar('aria-pressed'); avisar(el.getAttribute('aria-pressed') === 'true'); break;
      case 'menu': {
        const abierto = el.getAttribute('aria-expanded') !== 'true';
        el.setAttribute('aria-expanded', String(abierto));
        el.setAttribute('aria-label', `${abierto ? 'Cerrar' : 'Abrir'} menú`);
        el.closest('.sw-menu')?.setAttribute('data-abierto', String(abierto));
        break;
      }
      case 'lamina': irA(el.closest('.sw-carrusel')!, Number(el.dataset.lamina)); break;
      case 'pausar': {
        cambiar('aria-pressed');
        el.closest('.sw-carrusel')?.setAttribute('data-pausado', el.getAttribute('aria-pressed')!);
        break;
      }
      case 'pin': avisar({ premio: el.dataset.premio, elegir: el.getAttribute('aria-pressed') !== 'true' }); break;
      case 'aviso': cambiar('aria-pressed'); avisar(el.getAttribute('aria-pressed') === 'true'); break;
      case 'agregar-premio': avisar('agregar'); break;
      case 'cerrar': {
        const pieza = el.closest<HTMLElement>('dialog, .sw-panel, .sw-alerta');
        if (pieza instanceof HTMLDialogElement) pieza.close();
        else if (pieza) { avisar('cerrar'); pieza.hidden = true; }
        break;
      }
      case 'leidas': {
        const panel = el.closest('.sw-panel');
        avisar('leidas');
        panel?.querySelectorAll('.sw-notificaciones__punto').forEach((p) => p.remove());
        const estado = panel?.querySelector('.sw-panel__cabeza p');
        if (estado) estado.textContent = 'Estás al día';
        el.remove();
        break;
      }
    }
  });
  raiz.addEventListener('change', (e) => {
    const s = e.target;
    if (!(s instanceof HTMLSelectElement)) return;
    const texto = s.closest('[data-sw="ordenar"]')?.querySelector('strong');
    if (texto) texto.textContent = s.selectedOptions[0]?.textContent ?? '';
  });
};
