---
ref: "2026-12-02-berkeley-yapay-zeka-ajanlarini-makalelerin-yazarlariyla-yaristiran-frontiercs-2"
slug: "berkeley-unveils-frontiercs-2-a-test-pitting-ai"
title: "Berkeley unveils FrontierCS 2, a test pitting AI agents against paper authors"
spot: "Berkeley's BAIR lab has released a new test that removes the core contribution of 48 computer science papers from their repositories and asks AI agents to write something better. Claude Opus 5.5 achieved the best result."
whyItMatters: "The test measures how well agents can reconstruct and beat the core idea of a published study, not just write code. The fact that even the best model passes just over half the tasks shows there is still a long way to go in this area."
keyPoints:
  - "FrontierCS 2 removes the core contribution of 48 papers and asks agents to write something better."
  - "Claude Opus 5.5 scored highest, passing 28 of 48 tasks."
  - "In the first group, the cost per attempt is roughly $17-40."
whatsNext: "More than 100 private tasks, held back to prevent data contamination, will be announced later."
byNumbers:
  - value: "48"
    label: "Research tasks tested"
  - value: "28"
    label: "Tasks passed by Opus 5.5"
  - value: "20"
    label: "Models evaluated"
  - value: "5 hours"
    label: "Time given to agents"
photoAlt: "a room with a lot of monitors on the wall"
---

The Berkeley Artificial Intelligence Research Lab (BAIR) introduced a new AI test, FrontierCS 2, in a blog post published December 2. The test consists of 48 open-ended research and development tasks across 13 computer science fields, including machine learning systems, high-performance computing, databases, cryptography and robotics.

Each task is built by removing the core contribution of a published paper from its code repository. The code the authors released is used as the reference, and the agent runs against the paper's own workloads. Agents are given five hours, and they can submit patches at any time. The final patch they choose is evaluated in a separate environment against a hidden test set made of examples the agent did not see. An attempt counts as a pass only if the final patch beats the reference on every metric and every hidden workload; the authors say they deliberately kept this bar strict.

## Results

Twenty models were evaluated, each paired with its own execution infrastructure. Claude Opus 5.5 in Claude Code scored highest, passing 28 of the 48 tasks (58%). Gemini 4 Carbon and Gemini 4 Argon passed 26 each, Claude Sonnet 5.5 passed 24, and GPT-6 Astra passed 22. Beyond the top eight models, none passed more than 11 tasks.

The authors also use the FrontierCS Capability Index (FCI), which combines models into a single score. The top three are very close: Opus 5.5 scored 51.3, Gemini 4 Carbon 51.0 and Sonnet 5.5 50.7; the gaps fall within the statistical margin of uncertainty.

## Cost

The cost per attempt for models in the top group is roughly $17-40. GPT-6.1 passed about 40% of tasks at roughly $3 per attempt, while DeepSeek V4.1 Flash passed one in every eight tasks at roughly $0.10 per attempt. According to the authors, DeepSeek V4.1 Flash stands out on tight budgets, while Opus 5.5 leads when budgets are larger.

The authors acknowledge that the pass/fail criterion cannot distinguish a large improvement from a small one. More than 100 private tasks are also being kept back to prevent data contamination and will be announced later. The test's code, graders and judging infrastructure are public on GitHub, and agent logs are public on Hugging Face.
