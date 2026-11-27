// Router: hash routes map to page renderers. Each route renders its HTML
// into #view, draws its charts, then scrolls to the top.

import {
  renderOverview, drawOverview,
  renderPopulation, drawPopulation,
  renderEconomy, drawEconomy,
  renderPeople, drawPeople,
  renderRegions, drawRegions,
  renderAbout,
} from './views.js';

const ROUTES = {
  '': { render: renderOverview, draw: drawOverview, title: 'Overview' },
  population: { render: renderPopulation, draw: drawPopulation, title: 'Population' },
  economy: { render: renderEconomy, draw: drawEconomy, title: 'Economy' },
  people: { render: renderPeople, draw: drawPeople, title: 'People' },
  regions: { render: renderRegions, draw: drawRegions, title: 'Regions' },
  about: { render: renderAbout, draw: null, title: 'About' },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return ROUTES[hash] ? hash : '';
}

function render() {
  const key = currentRoute();
  const route = ROUTES[key];
  const view = document.getElementById('view');
  view.innerHTML = route.render();
  document.querySelectorAll('.site-nav a').forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('active', target === key);
    a.setAttribute('aria-current', target === key ? 'page' : 'false');
  });
  document.title = `Nusantara Stats — ${route.title} · Indonesia in numbers`;
  if (route.draw) route.draw();
  window.scrollTo(0, 0);
}

function redrawCharts() {
  const route = ROUTES[currentRoute()];
  if (route.draw) route.draw();
}

let resizeTimer = 0;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(redrawCharts, 150);
});

window.addEventListener('hashchange', render);
render();
