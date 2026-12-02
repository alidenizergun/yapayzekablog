---
ref: "2026-12-02-google-gemini-4-neon-ajan-ekibiyle-tek-fotografi-google"
slug: "google-s-gemini-4-neon-agent-team-turns-one"
title: "Google's Gemini 4 Neon agent team turns one photo into a 100,000-cell Google Sheets grid"
spot: "Google says Gemini 4 Neon used the /swarm command in Antigravity to turn a single photo into a 100,000-cell Google Sheets spreadsheet. The spreadsheet used no embedded images and no Apps Script."
whyItMatters: "The demo is a fun example, but the real story is agents' ability to split a long, multistep task among themselves and check each other's work. The cost of real-world workloads is not yet clear."
keyPoints:
  - "Gemini 4 Neon used the /swarm command to turn a single photo into a 100,000-cell spreadsheet."
  - "The spreadsheet has no embedded images or Apps Script; everything was built with formulas."
  - "Swarm is in preview, and Neon is available in Antigravity only to Google AI Pro and Ultra subscribers."
byNumbers:
  - value: "100,000"
    label: "Spreadsheet cells in the image"
  - value: "20 million"
    label: "Google Sheets cell limit per file"
  - value: "$3"
    label: "Input price per million tokens"
  - value: "$15"
    label: "Output price per million tokens"
photoAlt: "A grid of colorful glass marbles backlit in a dark metal frame"
---

Google's official X account announced that the Gemini 4 Neon model used the `/swarm` command in the Antigravity platform to turn a single photo into a 100,000-cell grid. The post was published on November 25, 2026. The demo had already appeared in the Gemini 4 Neon launch post on November 18.

The demonstration used no embedded images and no Apps Script. Edge detection, 3D depth shading and six lighting modes were all built with the spreadsheet's own formulas. 100,000 cells corresponds to a square of roughly 316×316. Against Google Sheets' limit of 20 million cells per file, the image uses about 0.5% of that capacity.

The Swarm feature turns the current conversation into a coordinator. The coordinator divides the task among named worker agents, adds roughly one verifier for every 2-4 workers, and carries out communication through a shared message board. The feature is still in preview.

Neon is available in Antigravity only to Google AI Pro and Ultra subscribers. It costs $3 per million input tokens and $15 per million output tokens, with a context window of 1 million tokens. TechRadar writes that the demo was partly an advertisement for Antigravity and that its cost remains unclear.
