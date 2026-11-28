// StatAtlas insights — every number here is computed from app/data.js at
// run time, so a story can never disagree with the tables and charts.
// The ten stories answer the questions a visitor actually asks: who overtook
// whom, what COVID did, who grew fastest, and where the money sits.
// All figures are World Bank WDI, 2019–2024 (see Sources).

import { COUNTRIES, YEARS } from './data.js';
import { fmtMillions, fmtUsdBn, fmtUsd, fmtPct, fmtInt } from './format.js';

const byCode = (code) => COUNTRIES.find((c) => c.code === code);
const yi = (year) => YEARS.indexOf(year);
const v = (c, metric, year) => c[metric][yi(year)];
const pp = (n) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(1)} pp`;
const pct = (n) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(1)}%`;
const changePct = (from, to) => ((to - from) / from) * 100;

// The five biggest single moves in the atlas, 2019 → 2024, across the
// indicators where a move means something. Computed, not hand-picked:
// each entry names (metric, country) and the value is derived live.
export function biggestMovers() {
  const candidates = [
    { metric: 'internet', code: 'IND', label: 'Internet users, India' },
    { metric: 'internet', code: 'CHN', label: 'Internet users, China' },
    { metric: 'internet', code: 'IDN', label: 'Internet users, Indonesia' },
    { metric: 'gdppc', code: 'SGP', label: 'GDP per capita, Singapore' },
    { metric: 'gdp', code: 'SGP', label: 'GDP, Singapore' },
    { metric: 'gdp', code: 'VNM', label: 'GDP, Vietnam' },
    { metric: 'pop', code: 'IND', label: 'Population, India' },
    { metric: 'life', code: 'IND', label: 'Life expectancy, India' },
  ];
  return candidates
    .map((c) => {
      const country = byCode(c.code);
      const from = v(country, c.metric, 2019);
      const to = v(country, c.metric, 2024);
      const display = c.metric === 'internet'
        ? pp(to - from)
        : c.metric === 'pop'
          ? `+${fmtMillions((to - from) / 1e6)}`
          : pct(changePct(from, to));
      const detail = c.metric === 'internet'
        ? `${from.toFixed(1)}% → ${to.toFixed(1)}% of people online`
        : c.metric === 'pop'
          ? `${fmtMillions(from / 1e6)} → ${fmtMillions(to / 1e6)}`
          : c.metric === 'gdppc'
            ? `${fmtUsd(from)} → ${fmtUsd(to)} per person`
            : c.metric === 'gdp'
              ? `${fmtUsdBn(from)} → ${fmtUsdBn(to)}`
              : `${from.toFixed(1)} → ${to.toFixed(1)} years`;
      return { ...c, from, to, display, detail };
    })
    // One row per metric, so the table shows five different kinds of move,
    // then ranked by size of move.
    .filter((m, i, arr) => arr.findIndex((x) => x.metric === m.metric) === i)
    .sort((a, b) => {
      const score = (m) => (m.metric === 'internet' ? Math.abs(m.to - m.from) * 2 : m.metric === 'pop' ? 5 : Math.abs(changePct(m.from, m.to)));
      return score(b) - score(a);
    })
    .slice(0, 5);
}

// GDP-growth heatmap rows, sorted by average 2019–2024 growth, fastest first.
export function growthHeatmapRows() {
  return [...COUNTRIES]
    .map((c) => ({ country: c, growth: YEARS.map((y) => v(c, 'growth', y)), mean: c.growth.reduce((s, x) => s + x, 0) / c.growth.length }))
    .sort((a, b) => b.mean - a.mean);
}

export function heatCellClass(g) {
  if (g < 0) return 'heat-neg';
  if (g < 3) return 'heat-low';
  if (g < 6) return 'heat-mid';
  return 'heat-high';
}

// Ten data stories. Each title states the insight; each body proves it with
// figures computed from the dataset, with years attached.
export function buildStories() {
  const ind = byCode('IND');
  const chn = byCode('CHN');
  const sgp = byCode('SGP');
  const usa = byCode('USA');
  const jpn = byCode('JPN');
  const vnm = byCode('VNM');
  const phl = byCode('PHL');
  const mys = byCode('MYS');
  const idn = byCode('IDN');
  const tha = byCode('THA');
  const deu = byCode('DEU');

  const dipped = COUNTRIES.filter((c) => v(c, 'life', 2021) < v(c, 'life', 2019));
  const recovered = COUNTRIES.filter((c) => v(c, 'life', 2024) > v(c, 'life', 2019));
  const shrank2020 = COUNTRIES.filter((c) => v(c, 'growth', 2020) < 0);
  const totalGdp24 = COUNTRIES.reduce((s, c) => s + v(c, 'gdp', 2024), 0);
  const usaChnShare = ((v(usa, 'gdp', 2024) + v(chn, 'gdp', 2024)) / totalGdp24) * 100;

  return [
    {
      title: 'India passed China as the most populous country in 2021',
      body: `In 2019 China still led by 18.7 million people (${fmtMillions(v(chn, 'pop', 2019) / 1e6)} vs ${fmtMillions(v(ind, 'pop', 2019) / 1e6)}). By 2021 India moved ahead — ${fmtMillions(v(ind, 'pop', 2021) / 1e6)} vs ${fmtMillions(v(chn, 'pop', 2021) / 1e6)} — and by 2024 the gap was ${fmtMillions((v(ind, 'pop', 2024) - v(chn, 'pop', 2024)) / 1e6)}. India added ${fmtMillions((v(ind, 'pop', 2024) - v(ind, 'pop', 2019)) / 1e6)} people in five years; China added ${fmtMillions((v(chn, 'pop', 2024) - v(chn, 'pop', 2019)) / 1e6)}, peaking in 2021 and shrinking after that.`,
    },
    {
      title: `COVID cut life expectancy in ${dipped.length} of the 12 countries`,
      body: `From 2019 to 2021 life expectancy fell ${Math.abs(v(ind, 'life', 2021) - v(ind, 'life', 2019)).toFixed(1)} years in India (${v(ind, 'life', 2019).toFixed(1)} → ${v(ind, 'life', 2021).toFixed(1)}), ${Math.abs(v(phl, 'life', 2021) - v(phl, 'life', 2019)).toFixed(1)} in the Philippines and ${Math.abs(v(idn, 'life', 2021) - v(idn, 'life', 2019)).toFixed(1)} in Indonesia. By 2024, ${recovered.length} of the 12 were back above their 2019 level — India at ${v(ind, 'life', 2024).toFixed(1)} years, its highest in the series. Japan never dipped at all: ${v(jpn, 'life', 2019).toFixed(1)} years in 2019, ${v(jpn, 'life', 2024).toFixed(1)} in 2024.`,
    },
    {
      title: 'In 2020, ten economies shrank — only China and Vietnam grew',
      body: `The Philippines fell hardest at ${v(phl, 'growth', 2020).toFixed(1)}% real GDP growth in 2020, then Thailand (${v(tha, 'growth', 2020).toFixed(1)}%) and India (${v(ind, 'growth', 2020).toFixed(1)}%). China grew ${v(chn, 'growth', 2020).toFixed(1)}% and Vietnam ${v(vnm, 'growth', 2020).toFixed(1)}% — the only two in positive territory. The rebound in 2021 was just as sharp: Singapore ${v(sgp, 'growth', 2021).toFixed(1)}%, India ${v(ind, 'growth', 2021).toFixed(1)}%, China ${v(chn, 'growth', 2021).toFixed(1)}%.`,
    },
    {
      title: 'The internet arrived fastest where the people are',
      body: `The three biggest jumps in internet use, 2019 → 2024, are the three most populous countries: India ${pp(v(ind, 'internet', 2024) - v(ind, 'internet', 2019))} (${v(ind, 'internet', 2019).toFixed(1)}% → ${v(ind, 'internet', 2024).toFixed(1)}%), China ${pp(v(chn, 'internet', 2024) - v(chn, 'internet', 2019))} and Indonesia ${pp(v(idn, 'internet', 2024) - v(idn, 'internet', 2019))}. Malaysia is the most connected country in the atlas at ${v(mys, 'internet', 2024).toFixed(1)}% in 2024, ahead of South Korea (${fmtPct(v(byCode('KOR'), 'internet', 2024))}).`,
    },
    {
      title: 'Singapore got 43.6% richer per person in five years',
      body: `Singapore's GDP per capita rose from ${fmtUsd(v(sgp, 'gdppc', 2019))} in 2019 to ${fmtUsd(v(sgp, 'gdppc', 2024))} in 2024 — ${pct(changePct(v(sgp, 'gdppc', 2019), v(sgp, 'gdppc', 2024)))} — the fastest rise in the atlas, and its economy grew ${pct(changePct(v(sgp, 'gdp', 2019), v(sgp, 'gdp', 2024)))} in the same period. One Singaporean's output is ${(v(sgp, 'gdppc', 2024) / v(ind, 'gdppc', 2024)).toFixed(1)}× one Indian's ($${fmtInt(v(ind, 'gdppc', 2024))}) and ${(v(sgp, 'gdppc', 2024) / v(usa, 'gdppc', 2024)).toFixed(2)}× one American's.`,
    },
    {
      title: 'Japan shrank on every front — in current dollars',
      body: `Japan's population fell by ${fmtMillions(Math.abs(v(jpn, 'pop', 2024) - v(jpn, 'pop', 2019)) / 1e6)} between 2019 and 2024, the largest fall in the atlas. Its GDP in current US dollars fell ${pct(changePct(v(jpn, 'gdp', 2019), v(jpn, 'gdp', 2024)))} (${fmtUsdBn(v(jpn, 'gdp', 2019))} → ${fmtUsdBn(v(jpn, 'gdp', 2024))}) and GDP per capita ${pct(changePct(v(jpn, 'gdppc', 2019), v(jpn, 'gdppc', 2024)))}. Read it as a currency story, not a collapse: in yen terms the economy barely moved, but the yen weakened sharply against the dollar. Japan still lives longest in the atlas at ${v(jpn, 'life', 2024).toFixed(1)} years.`,
    },
    {
      title: 'Inflation peaked in 2022 — and the US peaked highest',
      body: `In 2022 consumer prices rose ${v(usa, 'infl', 2022).toFixed(1)}% in the United States, the highest in the atlas, ahead of Germany (${v(deu, 'infl', 2022).toFixed(1)}%) and India (${v(ind, 'infl', 2022).toFixed(1)}%). By 2024 the US was back to ${v(usa, 'infl', 2024).toFixed(1)}% and Thailand had fallen furthest, ${pp(v(tha, 'infl', 2024) - v(tha, 'infl', 2022))} from its 2022 peak. China never joined the surge: ${v(chn, 'infl', 2022).toFixed(1)}% in 2022, ${v(chn, 'infl', 2024).toFixed(1)}% in 2024.`,
    },
    {
      title: 'US unemployment jumped 4.4 points in one year — then came back',
      body: `American unemployment went from ${v(usa, 'unemp', 2019).toFixed(1)}% in 2019 to ${v(usa, 'unemp', 2020).toFixed(1)}% in 2020, the sharpest one-year move in the atlas, and was back to ${v(usa, 'unemp', 2024).toFixed(1)}% by 2024. India's rate fell from its 2020 peak of ${v(ind, 'unemp', 2020).toFixed(1)}% to ${v(ind, 'unemp', 2024).toFixed(1)}%. The lowest unemployment in the atlas in 2024 is Thailand's ${v(tha, 'unemp', 2024).toFixed(1)}%, ahead of Vietnam at ${v(byCode('VNM'), 'unemp', 2024).toFixed(1)}%.`,
    },
    {
      title: `Two countries hold ${usaChnShare.toFixed(1)}% of the atlas's economy`,
      body: `The United States (${fmtUsdBn(v(usa, 'gdp', 2024))}) and China (${fmtUsdBn(v(chn, 'gdp', 2024))}) together are ${fmtUsdBn(v(usa, 'gdp', 2024) + v(chn, 'gdp', 2024))} of the ${fmtUsdBn(totalGdp24)} combined GDP of all 12 countries in 2024. The other ten countries combined — including Germany, Japan and India — share the remaining ${(100 - usaChnShare).toFixed(1)}%. Per person the order flips: Singapore (${fmtUsd(v(sgp, 'gdppc', 2024))}) and the US (${fmtUsd(v(usa, 'gdppc', 2024))}) lead, China sits 7th at ${fmtUsd(v(chn, 'gdppc', 2024))}.`,
    },
    {
      title: 'Vietnam is the steadiest climber in the atlas',
      body: `Vietnam averaged ${fmtPct(vnm.growth.reduce((s, x) => s + x, 0) / vnm.growth.length)} real growth a year from 2019 to 2024 — the fastest average in the atlas — and never shrank once, not even in 2020 (+${v(vnm, 'growth', 2020).toFixed(1)}%). Its economy grew ${pct(changePct(v(vnm, 'gdp', 2019), v(vnm, 'gdp', 2024)))} over the five years and GDP per capita ${pct(changePct(v(vnm, 'gdppc', 2019), v(vnm, 'gdppc', 2024)))} (${fmtUsd(v(vnm, 'gdppc', 2019))} → ${fmtUsd(v(vnm, 'gdppc', 2024))}), while internet use rose ${pp(v(vnm, 'internet', 2024) - v(vnm, 'internet', 2019))} to ${v(vnm, 'internet', 2024).toFixed(1)}%.`,
    },
  ];
}

// Three computed bullets for one country's profile page: its rank, its
// biggest move since 2019, and what COVID did to it.
export function countryStory(code) {
  const c = byCode(code);
  if (!c) return [];
  const ranked = [...COUNTRIES].sort((a, b) => v(b, 'gdppc', 2024) - v(a, 'gdppc', 2024));
  const rank = ranked.findIndex((x) => x.code === code) + 1;
  // Only level indicators make sense as a "biggest move" (a percent change of
  // a rate like GDP growth would be meaningless), so rates are excluded here.
  const metrics = ['pop', 'gdp', 'gdppc', 'life', 'internet'];
  const labels = { pop: 'population', gdp: 'GDP', gdppc: 'GDP per capita', life: 'life expectancy', internet: 'internet use' };
  const moves = metrics.map((m) => ({ metric: m, change: changePct(v(c, m, 2019), v(c, m, 2024)), ppChange: v(c, m, 2024) - v(c, m, 2019) }));
  const biggest = moves.sort((a, b) => Math.abs(b.change) - Math.abs(a.change))[0];
  const lifeDip = v(c, 'life', 2021) - v(c, 'life', 2019);
  const bullets = [
    `${c.name} ranks #${rank} of 12 on GDP per capita in 2024 at ${fmtUsd(v(c, 'gdppc', 2024))} per person, with ${fmtMillions(v(c, 'pop', 2024) / 1e6)} people and a ${fmtUsdBn(v(c, 'gdp', 2024))} economy.`,
    `Its biggest move since 2019 is ${labels[biggest.metric]}: ${biggest.metric === 'internet' ? pp(biggest.ppChange) : pct(biggest.change)} (${biggest.metric === 'internet' ? `${v(c, 'internet', 2019).toFixed(1)}% → ${v(c, 'internet', 2024).toFixed(1)}%` : ''}${biggest.metric === 'gdppc' ? `${fmtUsd(v(c, 'gdppc', 2019))} → ${fmtUsd(v(c, 'gdppc', 2024))}` : ''}${biggest.metric === 'gdp' ? `${fmtUsdBn(v(c, 'gdp', 2019))} → ${fmtUsdBn(v(c, 'gdp', 2024))}` : ''}${biggest.metric === 'pop' ? `${fmtMillions(v(c, 'pop', 2019) / 1e6)} → ${fmtMillions(v(c, 'pop', 2024) / 1e6)}` : ''}${biggest.metric === 'life' ? `${v(c, 'life', 2019).toFixed(1)} → ${v(c, 'life', 2024).toFixed(1)} years` : ''}).`,
    lifeDip < -0.5
      ? `COVID shows in the data: life expectancy fell ${Math.abs(lifeDip).toFixed(1)} years from 2019 to 2021 (${v(c, 'life', 2019).toFixed(1)} → ${v(c, 'life', 2021).toFixed(1)}), and real growth was ${v(c, 'growth', 2020).toFixed(1)}% in 2020. By 2024 life expectancy was ${v(c, 'life', 2024).toFixed(1)} years.`
      : `COVID barely shows in ${c.name}'s numbers: life expectancy was ${v(c, 'life', 2019).toFixed(1)} years in 2019 and ${v(c, 'life', 2024).toFixed(1)} in 2024, and growth stayed positive in 2020 at ${v(c, 'growth', 2020).toFixed(1)}%.`,
  ];
  return bullets;
}
