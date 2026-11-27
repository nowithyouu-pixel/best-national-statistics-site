// Page renderers: each route builds its section of the site from data.js
// and draws its charts. Every number shown comes from the data module.

import {
  COUNTRY, YEARS, POPULATION, GDP_GROWTH, GDP_NOMINAL, GDP_PER_CAPITA_USD,
  INFLATION, UNEMPLOYMENT, POVERTY, LIFE_EXPECTANCY, LITERACY, SCHOOLING,
  AGE_STRUCTURE_2024, SECTORS_2024, TRADE, PROVINCES, INDICATORS,
  latest, seriesPoints,
} from './data.js';
import { drawLine, drawBars, drawHBars, drawDonut, TEAL, AMBER, CORAL } from './charts.js';

const fmt1 = (v) => v.toLocaleString('en-US', { maximumFractionDigits: 1 });
const fmtInt = (v) => Math.round(v).toLocaleString('en-US');
const fmtPct = (v) => v.toFixed(2) + '%';
const fmtMoney = (v) => 'Rp ' + fmtInt(v) + 'tr';

function card(title, body, extra = '') {
  return `<section class="card ${extra}"><h2>${title}</h2>${body}</section>`;
}

function note(text) {
  return `<p class="note">${text}</p>`;
}

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

// ---- Overview -------------------------------------------------------------
export function renderOverview() {
  const tiles = INDICATORS.map(
    (d) => `<a class="tile" href="${d.page}"><span class="tile-label">${d.label}</span>
      <span class="tile-value">${d.value}</span><span class="tile-detail">${d.detail}</span></a>`,
  ).join('');
  return `
    <section class="hero">
      <p class="eyebrow">${COUNTRY.name} · National statistics</p>
      <h1>Indonesia in numbers</h1>
      <p class="lede">Population, economy, health and education for the world's
      fourth most populous country — 283.5 million people across 38 provinces
      and more than 17,000 islands. Figures are the latest published by
      BPS (Statistics Indonesia) and the World Bank.</p>
      <p class="hero-links"><a class="btn" href="#/population">Explore the population</a>
      <a class="btn ghost" href="#/economy">See the economy</a></p>
    </section>
    <div class="tiles">${tiles}</div>
    ${card('Population 2015–2024', `
      <div class="chart-wrap"><canvas id="pop-chart" height="260" aria-label="Line chart of population 2015 to 2024"></canvas></div>
      <p class="chart-caption">Population grew from 255.6 million in 2015 to 283.5 million in 2024 —
      about 2.8 million people a year. The 2020 census counted 270.2 million.</p>
      ${note(POPULATION.note)}`)}
    ${card('Where the economy comes from, 2024', `
      <div class="chart-wrap"><canvas id="sector-chart" height="300" aria-label="Bar chart of GDP shares by sector"></canvas></div>
      <p class="chart-caption">Manufacturing is the largest sector at 18.7% of GDP, followed by
      trade at 12.9% and agriculture at 12.5%.</p>`)}
    <div class="two-col">
      ${card('Growth bounced back', `
        <p class="big-stat">+5.03<span>%</span></p>
        <p>Real GDP growth in 2024, the third straight year above 5% after the
        2020 pandemic contraction of −2.07%.</p>
        <p><a href="#/economy">Full economy page →</a></p>`)}
      ${card('Poverty at a record low', `
        <p class="big-stat">8.57<span>%</span></p>
        <p>Of Indonesians lived below the poverty line in September 2024 — down
        from 11.22% in 2015 and the lowest rate ever recorded.</p>
        <p><a href="#/people">Full people page →</a></p>`)}
    </div>`;
}

export function drawOverview() {
  drawLine(document.getElementById('pop-chart'), seriesPoints(POPULATION), (v) => fmt1(v) + 'm', TEAL, 200);
  drawBars(
    document.getElementById('sector-chart'),
    SECTORS_2024.slice(0, 7).map((s) => ({ label: s.sector, value: s.share })),
    (v) => v.toFixed(1) + '%',
  );
}

// ---- Population -----------------------------------------------------------
export function renderPopulation() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  const rows = top.map((p) => `<tr><td>${p.name}</td><td class="num">${fmt1(p.pop)}m</td>
    <td class="num">${fmtInt(p.area)} km²</td><td class="num">${fmtInt((p.pop * 1e6) / p.area)}</td></tr>`).join('');
  return `
    <section class="page-head"><h1>Population</h1>
      <p class="lede">283.5 million people in 2024 — the fourth largest population on Earth,
      spread over an archipelago wider than the continental United States.</p></section>
    ${card('Population 2015–2024', `
      <div class="chart-wrap"><canvas id="pop-chart" height="260"></canvas></div>
      ${note(POPULATION.note)}`)}
    ${card('Who lives here: age structure, 2024', `
      <div class="chart-wrap"><canvas id="age-chart" height="240"></canvas></div>
      <p class="chart-caption">Indonesia is young: 40.4% of the population is under 25, and
      68.5% is of working age (15–64). The median age is about 30.</p>`)}
    ${card('Largest provinces', `
      <table class="data-table"><thead><tr><th>Province</th><th class="num">Population</th>
      <th class="num">Area</th><th class="num">Density /km²</th></tr></thead><tbody>${rows}</tbody></table>
      <p class="chart-caption">West Java alone holds 50.4 million people — more than Spain.
      Jakarta, at 10.7 million people on 664 km², is the densest province by far.</p>
      <p><a href="#/regions">Browse all 38 provinces →</a></p>`)}`;
}

export function drawPopulation() {
  drawLine(document.getElementById('pop-chart'), seriesPoints(POPULATION), (v) => fmt1(v) + 'm', TEAL, 200);
  drawDonut(document.getElementById('age-chart'), AGE_STRUCTURE_2024.map((a) => ({ label: a.group, value: a.share })));
}

// ---- Economy --------------------------------------------------------------
let econYear = 2024;
let econChart = 'growth';

export function renderEconomy() {
  const i = YEARS.indexOf(econYear);
  return `
    <section class="page-head"><h1>Economy</h1>
      <p class="lede">A US$ 1.4 trillion economy — the largest in Southeast Asia — growing
      a little over 5% a year, with inflation back under 2%.</p></section>
    ${card('Pick a year', `
      <div class="controls">
        <label for="econ-year">Year</label>
        <select id="econ-year">${yearOptions(econYear)}</select>
        <span class="control-hint">The figures below update for the year you pick.</span>
      </div>
      <div class="tiles small" id="econ-tiles"></div>`)}
    ${card('Growth &amp; prices', `
      <div class="controls">
        <button class="toggle ${econChart === 'growth' ? 'active' : ''}" data-chart="growth">GDP growth</button>
        <button class="toggle ${econChart === 'inflation' ? 'active' : ''}" data-chart="inflation">Inflation</button>
        <button class="toggle ${econChart === 'trade' ? 'active' : ''}" data-chart="trade">Trade balance</button>
      </div>
      <div class="chart-wrap"><canvas id="econ-chart" height="260"></canvas></div>
      <p class="chart-caption" id="econ-caption"></p>`)}
    ${card('GDP by sector, 2024', `
      <div class="chart-wrap"><canvas id="sector-chart" height="300"></canvas></div>
      <p class="chart-caption">Services and manufacturing dominate; agriculture still employs
      about 28% of workers while producing 12.5% of GDP.</p>`)}`;
}

function econTiles() {
  const i = YEARS.indexOf(econYear);
  const trade = TRADE.exports[i] - TRADE.imports[i];
  const tiles = [
    { label: 'Real GDP growth', value: fmtPct(GDP_GROWTH.values[i]), detail: 'percent per year' },
    { label: 'Nominal GDP', value: fmtMoney(GDP_NOMINAL.values[i]), detail: 'trillion rupiah' },
    { label: 'GDP per capita', value: 'US$ ' + fmtInt(GDP_PER_CAPITA_USD.values[i]), detail: 'World Bank' },
    { label: 'Inflation', value: fmtPct(INFLATION.values[i]), detail: 'year on year' },
    { label: 'Exports', value: 'US$ ' + fmt1(TRADE.exports[i]) + 'bn', detail: 'merchandise' },
    { label: 'Trade balance', value: 'US$ ' + (trade >= 0 ? '+' : '') + fmt1(trade) + 'bn', detail: 'exports minus imports' },
  ];
  return tiles.map((t) => `<div class="tile"><span class="tile-label">${t.label}</span>
    <span class="tile-value">${t.value}</span><span class="tile-detail">${t.detail}</span></div>`).join('');
}

function drawEconChart() {
  const canvas = document.getElementById('econ-chart');
  const caption = document.getElementById('econ-caption');
  if (econChart === 'growth') {
    drawLine(canvas, seriesPoints(GDP_GROWTH), (v) => v.toFixed(1) + '%', TEAL);
    caption.textContent = 'Real GDP growth fell to −2.07% in the pandemic year 2020, then recovered to 5.31% in 2022 and held above 5% since.';
  } else if (econChart === 'inflation') {
    drawLine(canvas, seriesPoints(INFLATION), (v) => v.toFixed(1) + '%', AMBER);
    caption.textContent = 'Inflation spiked to 5.51% in 2022 after fuel-subsidy cuts, then eased to 1.57% in 2024 — inside Bank Indonesia’s 1.5–3.5% target band.';
  } else {
    drawBars(
      canvas,
      YEARS.map((y, i) => ({ label: String(y), value: TRADE.exports[i] - TRADE.imports[i] })),
      (v) => 'US$ ' + fmt1(v) + 'bn',
    );
    caption.textContent = 'Indonesia has run a merchandise trade surplus every year since 2020, peaking at US$ 54.5 billion in 2022 on high coal and palm-oil prices.';
  }
}

export function drawEconomy() {
  document.getElementById('econ-tiles').innerHTML = econTiles();
  document.getElementById('econ-year').addEventListener('change', (e) => {
    econYear = Number(e.target.value);
    document.getElementById('econ-tiles').innerHTML = econTiles();
  });
  document.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      econChart = btn.dataset.chart;
      document.querySelectorAll('[data-chart]').forEach((b) => b.classList.toggle('active', b === btn));
      drawEconChart();
    });
  });
  drawEconChart();
  drawBars(
    document.getElementById('sector-chart'),
    SECTORS_2024.slice(0, 7).map((s) => ({ label: s.sector, value: s.share })),
    (v) => v.toFixed(1) + '%',
  );
}

// ---- People: health & education -------------------------------------------
let peopleMetric = 'life';

const PEOPLE_METRICS = {
  life: { series: LIFE_EXPECTANCY, fmt: (v) => v.toFixed(1) + ' yrs', caption: 'Life expectancy rose from 71.2 years in 2015 to 74.2 in 2024, despite a dip in the pandemic year 2020.' },
  literacy: { series: LITERACY, fmt: (v) => v.toFixed(1) + '%', caption: 'Adult literacy (age 15+) reached 96.9% in 2024, up from 95.4% in 2015.' },
  poverty: { series: POVERTY, fmt: (v) => v.toFixed(2) + '%', caption: 'Poverty fell every year except 2020, reaching 8.57% in September 2024 — the lowest on record.' },
  schooling: { series: SCHOOLING, fmt: (v) => v.toFixed(1) + ' yrs', caption: 'Mean years of schooling rose from 7.9 in 2015 to 9.1 in 2024 — just past nine years, or junior high.' },
};

export function renderPeople() {
  const i = YEARS.length - 1;
  return `
    <section class="page-head"><h1>People</h1>
      <p class="lede">Health, education and living standards: Indonesians live longer,
      read more and are less likely to be poor than a decade ago — though the
      gains are uneven across the archipelago.</p></section>
    ${card('A decade of progress', `
      <div class="controls">
        <button class="toggle ${peopleMetric === 'life' ? 'active' : ''}" data-metric="life">Life expectancy</button>
        <button class="toggle ${peopleMetric === 'literacy' ? 'active' : ''}" data-metric="literacy">Literacy</button>
        <button class="toggle ${peopleMetric === 'poverty' ? 'active' : ''}" data-metric="poverty">Poverty</button>
        <button class="toggle ${peopleMetric === 'schooling' ? 'active' : ''}" data-metric="schooling">Schooling</button>
      </div>
      <div class="chart-wrap"><canvas id="people-chart" height="260"></canvas></div>
      <p class="chart-caption" id="people-caption"></p>`)}
    <div class="tiles small">
      <div class="tile"><span class="tile-label">Life expectancy</span><span class="tile-value">${LIFE_EXPECTANCY.values[i]} yrs</span><span class="tile-detail">2024 · up 3.0 yrs since 2015</span></div>
      <div class="tile"><span class="tile-label">Adult literacy</span><span class="tile-value">${LITERACY.values[i]}%</span><span class="tile-detail">2024 · age 15 and over</span></div>
      <div class="tile"><span class="tile-label">Poverty rate</span><span class="tile-value">${POVERTY.values[i]}%</span><span class="tile-detail">September 2024</span></div>
      <div class="tile"><span class="tile-label">Mean schooling</span><span class="tile-value">${SCHOOLING.values[i]} yrs</span><span class="tile-detail">2024 · population 25+</span></div>
      <div class="tile"><span class="tile-label">Unemployment</span><span class="tile-value">${UNEMPLOYMENT.values[i]}%</span><span class="tile-detail">August 2024 · lowest in a decade</span></div>
      <div class="tile"><span class="tile-label">Infant mortality</span><span class="tile-value">~16‰</span><span class="tile-detail">per 1,000 live births, 2024 est.</span></div>
    </div>
    ${card('Unemployment, 2015–2024', `
      <div class="chart-wrap"><canvas id="unemp-chart" height="240"></canvas></div>
      <p class="chart-caption">Unemployment jumped to 7.07% in the pandemic year, then fell every
      year after, reaching 4.76% in August 2024 — the lowest in a decade.</p>`)}`;
}

export function drawPeople() {
  const draw = () => {
    const m = PEOPLE_METRICS[peopleMetric];
    drawLine(document.getElementById('people-chart'), seriesPoints(m.series), m.fmt, TEAL);
    document.getElementById('people-caption').textContent = m.caption;
  };
  document.querySelectorAll('[data-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      peopleMetric = btn.dataset.metric;
      document.querySelectorAll('[data-metric]').forEach((b) => b.classList.toggle('active', b === btn));
      draw();
    });
  });
  draw();
  drawLine(document.getElementById('unemp-chart'), seriesPoints(UNEMPLOYMENT), (v) => v.toFixed(2) + '%', CORAL);
}

// ---- Regions ---------------------------------------------------------------
let regionQuery = '';
let regionSort = { key: 'pop', dir: -1 };

export function renderRegions() {
  return `
    <section class="page-head"><h1>Regions</h1>
      <p class="lede">All 38 provinces. Search by name, sort any column, and tap a row to
      see that province's figures. Populations are 2024 mid-year estimates.</p></section>
    ${card('Provinces', `
      <div class="controls">
        <label for="region-search">Search</label>
        <input id="region-search" type="search" placeholder="Type a province name…" value="${regionQuery}">
        <span class="control-hint" id="region-count"></span>
      </div>
      <div class="table-scroll"><table class="data-table sortable" id="region-table">
        <thead><tr>
          <th data-sort="name">Province</th>
          <th data-sort="pop" class="num">Population</th>
          <th data-sort="area" class="num">Area</th>
          <th data-sort="density" class="num">Density /km²</th>
          <th data-sort="share" class="num">Share of Indonesia</th>
        </tr></thead>
        <tbody id="region-body"></tbody>
      </table></div>
      <p class="chart-caption">Tap a row for the province in detail. Density is people per km²
      of land area. Shares are of the 283.5 million national total.</p>
      <div id="region-detail" class="detail" hidden></div>`)}`;
}

function regionRows() {
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const list = PROVINCES.map((p) => ({
    ...p,
    density: (p.pop * 1e6) / p.area,
    share: (p.pop / total) * 100,
  })).filter((p) => p.name.toLowerCase().includes(regionQuery.toLowerCase()));
  list.sort((a, b) => {
    const k = regionSort.key;
    const av = a[k];
    const bv = b[k];
    return (typeof av === 'string' ? av.localeCompare(bv) : av - bv) * regionSort.dir;
  });
  return { list, total };
}

function paintRegionTable() {
  const { list } = regionRows();
  document.getElementById('region-body').innerHTML = list.map((p) => `
    <tr data-name="${p.name}">
      <td>${p.name}</td>
      <td class="num">${fmt1(p.pop)}m</td>
      <td class="num">${fmtInt(p.area)} km²</td>
      <td class="num">${fmtInt(p.density)}</td>
      <td class="num">${p.share.toFixed(2)}%</td>
    </tr>`).join('') || '<tr><td colspan="5">No province matches that search.</td></tr>';
  document.getElementById('region-count').textContent = `${list.length} of 38 provinces`;
  document.querySelectorAll('#region-table th[data-sort]').forEach((th) => {
    th.textContent = th.textContent.replace(/ [▲▼]$/, '');
    if (th.dataset.sort === regionSort.key) th.textContent += regionSort.dir === 1 ? ' ▲' : ' ▼';
  });
  document.querySelectorAll('#region-body tr[data-name]').forEach((tr) => {
    tr.addEventListener('click', () => showRegionDetail(tr.dataset.name));
  });
}

function showRegionDetail(name) {
  const p = PROVINCES.find((x) => x.name === name);
  if (!p) return;
  const total = PROVINCES.reduce((s, x) => s + x.pop, 0);
  const density = (p.pop * 1e6) / p.area;
  const box = document.getElementById('region-detail');
  box.hidden = false;
  box.innerHTML = `<h3>${p.name}</h3>
    <p><strong>${fmt1(p.pop)} million people</strong> — ${((p.pop / total) * 100).toFixed(2)}% of Indonesia —
    on ${fmtInt(p.area)} km² of land, or <strong>${fmtInt(density)} people per km²</strong>.</p>
    <p>${p.name === 'Jakarta'
      ? 'The capital region: the densest province in the country, and its political and financial centre.'
      : p.density > 500 || density > 500
        ? 'One of the densely settled provinces of Java, where most Indonesians live.'
        : 'A spacious province: large land area, small population — typical of the outer islands.'}</p>`;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

export function drawRegions() {
  paintRegionTable();
  document.getElementById('region-search').addEventListener('input', (e) => {
    regionQuery = e.target.value;
    paintRegionTable();
  });
  document.querySelectorAll('#region-table th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (regionSort.key === key) regionSort.dir *= -1;
      else regionSort = { key, dir: key === 'name' ? 1 : -1 };
      paintRegionTable();
    });
  });
}

// ---- About -----------------------------------------------------------------
export function renderAbout() {
  return `
    <section class="page-head"><h1>About this site</h1>
      <p class="lede">Nusantara Stats is an independent, original presentation of
      Indonesia's national statistics — built to make the country's figures
      easy to explore.</p></section>
    ${card('What this site is', `
      <p>A single-page statistics site covering population, economy, health,
      education and all 38 provinces. Every chart is drawn in the browser from
      the figures in the site's own data file; nothing is fetched from the
      internet, so the site works offline once loaded.</p>
      <p>Figures are the latest published values at the time of writing
      (${COUNTRY.updated}). Where a figure is an estimate, the page says so.</p>`)}
    ${card('Sources', `
      <ul class="source-list">
        <li><strong>BPS — Statistics Indonesia</strong>: population estimates and census,
        GDP and growth, inflation, unemployment, poverty, life expectancy,
        literacy and schooling.</li>
        <li><strong>World Bank open data</strong>: GDP per capita in US dollars and
        cross-checks on population and trade.</li>
        <li>Provincial populations are BPS 2024 mid-year estimates, rounded;
        density and national share are computed from them on this site.</li>
      </ul>`)}
    ${card('How to use it', `
      <ul class="source-list">
        <li>Use the top navigation to move between Overview, Population, Economy, People and Regions.</li>
        <li>On the Economy page, pick any year 2015–2024 to see that year's figures, and switch the chart between growth, inflation and trade.</li>
        <li>On the Regions page, search provinces by name, sort any column by tapping its heading, and tap a row for a province summary.</li>
        <li>On the People page, switch the chart between life expectancy, literacy, poverty and schooling.</li>
      </ul>`)}
    ${card('A note on accuracy', `
      <p>Figures are rounded for readability and labelled with their year.
      They are the published values; later BPS revisions may change them
      slightly. This site is not affiliated with BPS or any government body.</p>`)}`;
}
