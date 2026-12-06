/* Film tahlili: vaqt chizig'i */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const IS = window.IS;
    const ol = document.getElementById('timeline');
    ol.innerHTML = IS.TIMELINE.map((e, i) => `
      <li class="tl reveal" data-place="${e.place}">
        <article class="tl-card glass card" tabindex="0" role="button" aria-expanded="false">
          <div class="tl-top"><span class="tl-step">BOSQICH ${String(i + 1).padStart(2, '0')}</span><span class="tl-place">${e.place}</span></div>
          <h4>${e.t}</h4>
          <p class="sum">${e.s}</p>
          <div class="physics">${e.p.map((x) => `<span>${x}</span>`).join('')}</div>
          <div class="acc">Ilmiy aniqlik: ${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= e.acc ? 'on' : ''}"></i>`).join('')} <b style="color:#fff">${e.acc}/5</b><span class="tl-toggle">Batafsil ▾</span></div>
          <div class="tl-more"><div>
            <h6>Ilm nima deydi</h6><p>${e.sci}</p>
            <h6>Badiiy qism</h6><p>${e.film}</p>
          </div></div>
        </article>
      </li>`).join('');
    ol.querySelectorAll('.tl').forEach((li) => {
      IS.observeReveal && IS.observeReveal(li);
      const card = li.querySelector('.tl-card');
      const toggle = () => {
        const o = li.classList.toggle('open');
        card.setAttribute('aria-expanded', o);
        li.querySelector('.tl-toggle').textContent = o ? 'Yopish ▴' : 'Batafsil ▾';
      };
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
    document.getElementById('tlFilter').addEventListener('click', (e) => {
      const b = e.target.closest('[data-f]'); if (!b) return;
      document.querySelectorAll('#tlFilter .chip').forEach((x) => x.classList.toggle('active', x === b));
      ol.querySelectorAll('.tl').forEach((li) => li.classList.toggle('hide', b.dataset.f !== 'all' && li.dataset.place !== b.dataset.f));
    });
  });
})();
