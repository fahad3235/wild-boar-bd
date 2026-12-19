# Wild Boar BD — বন্য শূকর Field Guide for Bangladesh

An offline, bilingual (English / বাংলা) field guide to the wild boar — বন্য শূকর (*Sus scrofa*) — Bangladesh's common, crop-raiding, tiger-feeding forest pig, from the Sundarbans to the central sal forest.

**Live site:** https://fahad3235.github.io/wild-boar-bd/

## Problem

The wild boar is everywhere in Bangladesh's forests and at their crop-field edges, yet most encounters end in confusion or conflict: is that a farm pig or a wild boar, are those striped piglets safe to approach, what does turned-up earth mean, and how many boar does the Sundarbans actually hold? Two different 2023 Sundarbans estimates circulate (≈47,515 from a university tiger-prey survey and ≈45,110 from the Forest Department) and are often merged into one false number. This guide puts the identification marks, the field signs, both estimates shown honestly side by side, and the safety rules into one offline page that works at a forest edge with no signal.

## Features

- **Guide** — seven source-labelled fact cards: Least-Concern/common status in all forest regions, typical size (90–150 cm, 50–100 kg, tusks, striped piglets), the Jahangirnagar University Sundarbans density (15.75 ± SE 1.72/km², ≈47,515, goran 33.01/km²), the separate Forest Department 2023 estimate (≈45,110 vs ≈28,000 in 2004), omnivorous diet, sounders and nocturnal habits, and crop conflict/safety/protection.
- **Lookalikes & signs** — six searchable cards (wild boar, domestic pig, piglet, rooting/turned earth, mud wallow, tracks & rub trees) with English/বাংলা/scientific names, field marks and when/where.
- **Places & threats** — nine searchable, filterable entries: Sundarbans south-west, goran/baen forest, north-east forests (Lawachara area in general), south-east hill forests, central sal forest, and four threats (crop-raiding, poaching/snares, habitat loss, roadkill) each with a fix.
- **ID helper** — six-clue ranking (coat/stripes, tusks, ground sign, group, place, time) with an honesty disclaimer, plus a Sundarbans density estimator: forest area in km² → rough boar count at 15.75/km² with a range scaled from 42,326–52,704 around 47,515, clearly labelled a Sundarbans-2023-based rough estimate only, not a census and not valid for other forests.
- **Sighting log** — validated localStorage log (real dates, no future dates, general place required, count 1–100), totals, JSON export, strict JSON import, typed-`DELETE` erase. Ships empty; general area only, never an exact spot.
- **Quiz** — eight bilingual questions with explanations and a persisted best score.
- **EN / বাংলা toggle** persisted across visits, with Bengali digits in বাংলা mode. Zero network requests; fully offline; 390px mobile layout.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Pure logic in `js/core.js` is shared between the browser and the Node test suite.

## Prerequisites

Any modern browser. Node.js 18+ only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/wild-boar-bd.git
cd wild-boar-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Environment

None. No environment variables, no secrets, no backend, no network calls.

## Testing

```bash
node tests/run-tests.js   # 54 unit tests over js/core.js
node tests/smoke.mjs      # 36 headless-Chromium checks (18 @1280px + 18 @390px)
```

## Deployment

Static site — GitHub Pages from `main` / root: https://fahad3235.github.io/wild-boar-bd/

## Limitations

- Facts are a field-guide summary checked 2026-12-19 against the IUCN Red List of Bangladesh Vol. 2 Mammals (2015), the Jahangirnagar University Sundarbans tiger-prey survey 2021–2023 (report 29 July 2023) and the Forest Department 2023 survey as reported in December 2023 (Financial Express / Prothom Alo). The two Sundarbans population figures are different estimates and are shown separately, not merged. Typical sizes are labelled typical and individual animals vary.
- The density estimator is a rough Sundarbans-2023-based calculation only; density varies by forest type and it does not apply to other forests.
- The ID helper ranks possibilities; it is not a certain identification.
- The sighting log is private to one browser and is not a scientific record; report significant sightings, snares or poaching to local forest authorities instead of publishing exact locations.

## Status

Factory run #683 (2026-12-19, 14:00 slot). Built and tested (54/54 unit + 36/36 smoke); publishing to GitHub Pages at the live URL above is handled by the parent factory run. Never corner a wild boar, never approach piglets, always leave it an escape route — it is protected under the Wildlife (Conservation and Security) Act, 2012.
