---
ref: "2026-12-02-ai2-web-sitelerini-kullanan-acik-kaynakli-ajan-modeli-molmoweb"
slug: "ai2-releases-molmoweb-2-an-open-source-agent-model"
title: "Ai2 releases MolmoWeb 2, an open-source agent model that operates websites"
spot: "Ai2 has released MolmoWeb 2 agents, which read the screen and work in a browser, in three sizes: 4 billion, 9 billion and 27 billion parameters. Weights, training data, code and evaluation tools are also open."
whyItMatters: "Openly sharing the training recipe and data lets researchers reproduce these agents on their own and build on them."
keyPoints:
  - "MolmoWeb 2 is released in three sizes: 4 billion, 9 billion and 27 billion parameters."
  - "Weights, training data, code and evaluation tools are open."
  - "The largest model reached a 75.3% success rate on Online-Mind2Web."
byNumbers:
  - value: "75.3%"
    label: "Online-Mind2Web success rate (largest model)"
  - value: "46.0%"
    label: "Odysseys full completion rate"
  - value: "34,000"
    label: "Navigation records in the training data"
photoAlt: "Browser logos displayed on a laptop screen"
---

Ai2 announced MolmoWeb 2 on December 2, a set of agents that operate websites by interpreting screenshots. The models come in 4 billion, 9 billion and 27 billion parameter sizes, and alongside the weights, the company shared training data, code and evaluation tools. The Hugging Face collection includes both final and intermediate checkpoints for all three sizes.

The models start from the Qwen3.5 base and are trained through two-stage supervised fine-tuning, followed by reinforcement learning on live websites. The training data, MolmoWebMix 2, contains roughly 34,000 navigation records. The reward in reinforcement learning comes from a model judge that agrees with human labels 76% of the time in a comparison of 106 records.

The largest model reached 64.8% on Online-Mind2Web after supervised training and 75.3% after reinforcement learning. On the Odysseys test, its full completion rate rose from 37.8% to 46.0%, surpassing Claude Opus 4.6's 44.5%. On WebVoyager, however, it scored 94.2%, trailing GLM-5.3-Flash's 95.4%.

Ai2 also reports that the largest model's refusal behavior improved: its WebTailBench-Refusals score rose from 61.9% to 95.5%. The repository is licensed under Apache 2.0. The models can be served with vLLM. The repository also includes a Chrome side panel extension that shows the agent's thoughts and actions and limits browsing to permitted sites.
