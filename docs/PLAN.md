# Placard build contract

Placard is an observational AI-ad placement evidence ledger. P0 is a deterministic client-only demo: no scraping, fake API, auth, billing, or server persistence.

The fixture contains 200 fictional observations across ChatGPT Free/Go and Google AI Mode/AI Overviews. Gemini and Perplexity are visible but not selectable. All UI values must come from `buildView` or exported engine selectors.

Invalid captures are excluded from placement denominators. Intervals are descriptive Wilson 95% intervals over a fixed prompt panel. Evidence is tamper-evident locally, not externally attested.
