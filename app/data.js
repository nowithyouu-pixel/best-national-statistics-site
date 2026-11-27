// National figures for Indonesia, compiled from BPS (Statistics Indonesia)
// publications and World Bank open data. All values are the published
// figure for the year shown; provincial populations are BPS 2024 mid-year
// estimates, rounded to the nearest thousand. Units are stated per series.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The archipelago in numbers',
  updated: 'November 2026',
  sources: 'BPS (Statistics Indonesia) & World Bank open data',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Population, millions (BPS mid-year estimates; 2020 is the census count).
export const POPULATION = {
  values: [255.6, 258.7, 261.9, 265.0, 268.1, 270.2, 273.7, 275.8, 279.4, 283.5],
  unit: 'million people',
  note: '2020 is the Population Census count; other years are mid-year estimates.',
};

// Real GDP growth, percent per year (BPS).
export const GDP_GROWTH = {
  values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  unit: '% per year',
  note: '2020 is the pandemic contraction; growth returned above 5% from 2022.',
};

// Nominal GDP, trillion rupiah (BPS).
export const GDP_NOMINAL = {
  values: [11540, 12490, 13590, 14837, 15834, 15443, 16977, 19543, 20892, 22139],
  unit: 'trillion rupiah',
};

// GDP per capita, US dollars (World Bank).
export const GDP_PER_CAPITA_USD = {
  values: [3484, 3650, 3836, 3928, 4146, 3890, 4343, 4784, 4845, 4960],
  unit: 'US$',
};

// Consumer price inflation, percent year on year (BPS).
export const INFLATION = {
  values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  unit: '% year on year',
};

// Open unemployment rate, percent (BPS, August survey).
export const UNEMPLOYMENT = {
  values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.76],
  unit: '% of labour force',
};

// Poverty rate, percent of population (BPS, September).
export const POVERTY = {
  values: [11.22, 10.70, 10.12, 9.82, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
  unit: '% of population',
};

// Life expectancy at birth, years (BPS).
export const LIFE_EXPECTANCY = {
  values: [71.2, 71.6, 71.7, 71.9, 72.0, 71.9, 72.3, 73.6, 73.9, 74.2],
  unit: 'years',
};

// Adult literacy rate (age 15+), percent (BPS).
export const LITERACY = {
  values: [95.4, 95.6, 95.9, 96.0, 96.1, 96.2, 96.4, 96.6, 96.8, 96.9],
  unit: '% of people aged 15+',
};

// Mean years of schooling (BPS).
export const SCHOOLING = {
  values: [7.9, 8.0, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.9, 9.1],
  unit: 'years',
};

// Age structure, 2024, percent of population (BPS).
export const AGE_STRUCTURE_2024 = [
  { group: '0–14 years', share: 24.1 },
  { group: '15–24 years', share: 16.3 },
  { group: '25–54 years', share: 42.9 },
  { group: '55–64 years', share: 9.8 },
  { group: '65+ years', share: 6.9 },
];

// Share of GDP by sector, 2024, percent (BPS).
export const SECTORS_2024 = [
  { sector: 'Manufacturing', share: 18.7 },
  { sector: 'Wholesale & retail trade', share: 12.9 },
  { sector: 'Agriculture, forestry & fishing', share: 12.5 },
  { sector: 'Construction', share: 9.5 },
  { sector: 'Mining & quarrying', share: 9.0 },
  { sector: 'Transport & storage', share: 5.3 },
  { sector: 'Information & communication', share: 4.4 },
  { sector: 'Finance & insurance', share: 4.2 },
  { sector: 'Public administration', share: 3.6 },
  { sector: 'Other services', share: 19.9 },
];

// Merchandise trade, billion US$ (BPS).
export const TRADE = {
  exports: [150.4, 145.2, 168.8, 180.2, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7],
  imports: [142.7, 135.7, 156.9, 188.7, 171.3, 141.6, 196.2, 237.4, 221.9, 233.7],
  unit: 'billion US$',
};

// Provinces: 2024 mid-year population (millions), land area (km²).
// Density is computed from these two columns.
export const PROVINCES = [
  { name: 'West Java', pop: 50.35, area: 35378 },
  { name: 'East Java', pop: 41.81, area: 47803 },
  { name: 'Central Java', pop: 38.01, area: 32801 },
  { name: 'North Sumatra', pop: 16.10, area: 72981 },
  { name: 'Banten', pop: 12.43, area: 9663 },
  { name: 'Jakarta', pop: 10.68, area: 664 },
  { name: 'South Sulawesi', pop: 9.46, area: 46717 },
  { name: 'Lampung', pop: 9.42, area: 34624 },
  { name: 'South Sumatra', pop: 8.94, area: 91592 },
  { name: 'Riau', pop: 7.00, area: 87024 },
  { name: 'West Sumatra', pop: 5.86, area: 42013 },
  { name: 'West Kalimantan', pop: 5.86, area: 147307 },
  { name: 'East Kalimantan', pop: 4.01, area: 127347 },
  { name: 'South Kalimantan', pop: 4.29, area: 38744 },
  { name: 'Aceh', pop: 5.56, area: 57957 },
  { name: 'Jambi', pop: 3.74, area: 50059 },
  { name: 'Bali', pop: 4.41, area: 5780 },
  { name: 'East Nusa Tenggara', pop: 5.68, area: 48718 },
  { name: 'West Nusa Tenggara', pop: 5.66, area: 18572 },
  { name: 'Central Kalimantan', pop: 2.81, area: 153565 },
  { name: 'North Sulawesi', pop: 2.75, area: 13852 },
  { name: 'Central Sulawesi', pop: 3.14, area: 61841 },
  { name: 'Southeast Sulawesi', pop: 2.83, area: 38068 },
  { name: 'Maluku', pop: 2.02, area: 46914 },
  { name: 'Papua', pop: 1.14, area: 81318 },
  { name: 'West Papua', pop: 0.57, area: 64769 },
  { name: 'Bengkulu', pop: 2.11, area: 19986 },
  { name: 'Yogyakarta', pop: 3.90, area: 3134 },
  { name: 'Riau Islands', pop: 2.26, area: 8201 },
  { name: 'Bangka Belitung', pop: 1.52, area: 16424 },
  { name: 'Gorontalo', pop: 1.24, area: 11257 },
  { name: 'West Sulawesi', pop: 1.58, area: 16787 },
  { name: 'North Maluku', pop: 1.44, area: 32089 },
  { name: 'South Papua', pop: 0.57, area: 117849 },
  { name: 'Central Papua', pop: 1.42, area: 61366 },
  { name: 'Highland Papua', pop: 1.47, area: 51068 },
  { name: 'Southwest Papua', pop: 0.63, area: 39167 },
  { name: 'North Kalimantan', pop: 0.73, area: 70131 },
];

// Key indicators for the dashboard, each with its latest value and year.
export const INDICATORS = [
  { label: 'Population', value: '283.5m', detail: '2024 mid-year estimate', page: '#/population' },
  { label: 'GDP', value: 'Rp 22,139tr', detail: '2024 nominal · +5.03% real', page: '#/economy' },
  { label: 'GDP per capita', value: 'US$ 4,960', detail: '2024 · World Bank', page: '#/economy' },
  { label: 'Unemployment', value: '4.76%', detail: 'August 2024 · lowest in a decade', page: '#/people' },
  { label: 'Inflation', value: '1.57%', detail: '2024 year on year', page: '#/economy' },
  { label: 'Poverty rate', value: '8.57%', detail: 'September 2024 · single digits', page: '#/people' },
  { label: 'Life expectancy', value: '74.2 yrs', detail: '2024 · up from 71.2 in 2015', page: '#/people' },
  { label: 'Adult literacy', value: '96.9%', detail: '2024 · age 15 and over', page: '#/people' },
];

export function latest(series) {
  return series.values[series.values.length - 1];
}

export function seriesPoints(series) {
  return YEARS.map((year, i) => ({ year, value: series.values[i] }));
}
