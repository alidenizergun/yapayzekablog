---
ref: "2026-12-07-hoid-yapay-zeka-modellerini-nvidia-disi-ciplerde-hizlandirmak-icin"
slug: "hoid-raises-7-8-million-to-speed-up-ai"
title: "Hoid raises $7.8 million to speed up AI models on non-Nvidia chips"
spot: "AI model optimization startup Hoid has built an AI agent that tunes models to run fast on different chips. The company raised $7.8 million in a seed round."
whyItMatters: "Getting new models to run fast on every chip requires expert labor. Tools that automate this work could make non-Nvidia chips easier to use."
keyPoints:
  - "Hoid raised $7.8 million in a seed round."
  - "Inovo.vc led the round, with participation from a16z Speedrun and Triamotic Capital."
  - "The agent tunes models to run faster on non-Nvidia chips."
byNumbers:
  - value: "$7.8 million"
    label: "Seed funding"
  - value: "26 days"
    label: "Time AMD spent tuning DeepSeek-V4-Pro"
  - value: "10x"
    label: "Speedup AMD achieved through tuning"
photoAlt: "a circuit board with many small components"
dealAmount: "$7.8 million"
---

The AI model optimization startup Hoid announced it has raised a $7.8 million seed round. Inovo.vc led the round, and a16z Speedrun and Triamotic Capital also participated among the investors. Nvidia, OpenAI, Google DeepMind and Palantir are also among the company's angel investors.

Hoid's product is an AI agent that measures a model's bottlenecks, tests changes, and keeps only those that measurably speed up the model. The system consists of an agent infrastructure and a custom-built low-latency runtime environment.

The company's co-founder and CEO Momčilo Mrkaić says that when a new model comes out, it does not run fast on every chip. According to Mrkaić, Hoid uses an AI agent instead of rules and guesswork for this work, cutting down tasks that take experts weeks to days. Mrkaić previously worked at Databricks; fellow founders Vladimir Zeljković and Pavle Pađin were on the senior engineering team at Tenstorrent.

According to the example in the report, after DeepSeek-V4-Pro launched this year, AMD engineers spent 26 days tuning the model for the MI355X processor platform and sped it up 10 times.
