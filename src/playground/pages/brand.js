import mechanics from "../../../brand/the-mechanics.svg?raw";
import visualis from "../../../brand/visualis.svg?raw";
import angel from "../../../brand/agent-angel.svg?raw";
import accounts from "../../../brand/agent-accounts.svg?raw";
import stats from "../../../brand/stats.svg?raw";
import machina from "../../../brand/machina-visualis.svg?raw";

const marks = [
  ["Visualis", visualis],
  ["Agent Angel", angel],
  ["Agent Accounts", accounts],
  ["Stats", stats],
  ["Machina Visualis", machina],
  ["The Mechanics", mechanics],
];

const preview = (size, tile = false) => `<div class="pg-brand-grid">${marks.map(([name, svg]) => `
  <figure class="pg-brand-preview">
    <span class="pg-brand-sample${tile ? " pg-brand-sample--tile" : ""}" style="--pg-mark-size:${size}px" aria-hidden="true">${svg}</span>
    <figcaption class="tm-meta">${name}</figcaption>
  </figure>`).join("")}</div>`;

export default {
  render(main) {
    main.innerHTML = `
      <header class="tm-page-head"><div class="tm-page-head__text"><h1 class="tm-page-title">Brand Icons</h1></div></header>
      <div class="pg-stack">
        <section class="tm-region"><header class="tm-region__head"><h2 class="tm-region__title">Logos · 40 × 40</h2></header><div class="tm-region__body">${preview(40)}</div></section>
        <section class="tm-region"><header class="tm-region__head"><h2 class="tm-region__title">Favicons · 16 × 16</h2></header><div class="tm-region__body">${preview(16, true)}</div></section>
        <section class="tm-region"><header class="tm-region__head"><h2 class="tm-region__title">App icons · 48 × 48</h2></header><div class="tm-region__body">${preview(48, true)}</div></section>
      </div>`;
  },
};
