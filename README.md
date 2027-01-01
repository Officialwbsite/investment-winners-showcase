# Northline Winners Showcase

A responsive, standalone winners-showcase design demo with 1,000 fictional sample profiles. Every profile, name, location, award, amount, and description is invented. This dataset is not evidence of actual winners, payouts, testimonials, or investment performance.

## Run locally

Serve this folder over HTTP (the profile data is loaded from JSON):

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Regenerate sample data

```sh
node scripts/generate-winners.mjs
```

The generator checks the profile count, unique names and descriptions, prize range, and Robert Bliven's featured fictional truck-and-cash sample.
