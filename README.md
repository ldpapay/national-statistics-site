[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ldpapay/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ldpapay/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# StatAtlas v2 — 12 countries, 8 indicators, 576 figures, 10 stories, 2019–2024

A working national statistics site: real figures for 12 countries, 2019–2024,
on population, GDP, GDP per capita, life expectancy, unemployment, inflation,
GDP growth and internet use — 576 figures in all. Every figure carries its
source and year, and every story on the site is computed from the dataset, so
the stories can never disagree with the tables.

Built for the [make.fun bounty "Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## Run it

Open `app/index.html` in a desktop browser (or run `node serve.ts` and open
http://localhost:8080). No network, no build step — all data lives in `app/`.

## What it does

- **Overview** — a dense dashboard for the year you pick: 6 headline cards,
  all 12 countries ranked by GDP per capita, a wealth-vs-health scatter
  (bubble = population), a 2019–2024 GDP-growth heatmap, the five biggest
  moves since 2019, three data stories, and all 12 country cards.
- **Insights** — 10 stories the numbers tell: India passing China as the most
  populous country in 2021, COVID's cut to life expectancy in 8 of 12
  countries, the 2020 crash and the 2021 rebound, the internet arriving
  fastest where the people are, Singapore's 43.6% rise in GDP per capita,
  Japan's shrinking in current dollars, the 2022 inflation peak, the US
  unemployment spike, two countries holding 72.3% of the atlas's GDP, and
  Vietnam as the steadiest climber. Each story names its countries, years
  and exact change.
- **Countries** — search by country or capital, filter by region, sort any
  column (including population density), tick up to three countries to
  compare, and download every figure as CSV (72 rows: 12 countries × 6 years).
- **Country pages** — a full profile: key figures, a 2019–2024 chart you can
  switch between bars and lines, any of the 8 indicators, a year-by-year
  table with the change on the previous year, the story in 3 numbers, and
  neighbours in the same region ranked beside it.
- **Compare** — two or three countries side by side, as bars for one year or
  lines across all six years, with a plain-language reading of the gap and a
  2019 → 2024 change table for every indicator.
- **Rankings** — all twelve countries ranked by the indicator you choose,
  with the 2019 value, the change since 2019 and the change on last year.
- **Sources** — where every number comes from, what it means, and what it
  cannot do.

Use the **Year** picker in the header to move the whole site between 2019 and
2024. Everything updates — nothing is frozen to one year. The layout works on
desktop and on a phone. Charts are hand-rolled canvas (no library), so the
first load stays small.

## Where the numbers come from

Every figure comes from the **World Bank's World Development Indicators
(WDI)**, retrieved from the World Bank API (api.worldbank.org) on
27 November 2026:

| Indicator | WDI code |
| --- | --- |
| Population, total | SP.POP.TOTL |
| GDP (current US$) | NY.GDP.MKTP.CD |
| GDP per capita (current US$) | NY.GDP.PCAP.CD |
| Life expectancy at birth | SP.DYN.LE00.IN |
| Unemployment, total (ILO modelled) | SL.UEM.TOTL.ZS |
| Inflation, consumer prices | FP.CPI.TOTL.ZG |
| GDP growth (annual %) | NY.GDP.MKTP.KD.ZG |
| Individuals using the internet (% of population) | IT.NET.USER.ZS |
| Land area (sq. km, 2023) | AG.SRF.TOTL.K2 |

Countries: China, Germany, India, Indonesia, Japan, Malaysia, Philippines,
Singapore, South Korea, Thailand, United States, Vietnam. Figures are rounded
for display; the underlying values are the WDI values as published.

StatAtlas is an independent project, not affiliated with the World Bank, any
government, or any national statistics office.
