---
ref: "2026-12-06-ai2-17-52-dolara-kurulan-sahte-internetle-egitilen-arastirma"
slug: "ai2-releases-dr-tulu-2-a-research-agent"
title: "Ai2 releases DR Tulu 2, a research agent trained on a $17.52 simulated internet"
spot: "The Allen Institute for AI (Ai2) trained its 4-billion-parameter research agent in a simulated search environment instead of the real web. The agent outperformed larger open rivals on nine of 10 tests."
whyItMatters: "Search costs are one of the most expensive parts of training research agents. If they can be cut this sharply, small teams may find it easier to train their own agents."
keyPoints:
  - "DR Tulu 2 beat larger open research agents on nine of 10 tests."
  - "The simulated search environment cost $17.52 to set up; running it through a commercial search API would have cost about $4,548."
byNumbers:
  - value: "$17.52"
    label: "Setup cost of the simulated search environment"
  - value: "$4,548"
    label: "Estimated cost using a commercial search API"
  - value: "38.2 points"
    label: "Average score of agents trained in simulation"
  - value: "35.4 points"
    label: "Average score of agents trained on the real web"
---

Ai2 released DR Tulu 2, a 4-billion-parameter research agent, on December 6. The agent outperformed larger open research agents on nine of 10 tests, including Alibaba's 30-billion-parameter Tongyi DeepResearch model.

The key to the training was using a simulated search environment instead of a commercial search service. Ai2's DR-Anything tool generates practice questions, grading criteria and a fake search environment from a collection of documents. Setting up this environment cost $17.52. Running roughly 9 million training queries through a commercial search API would have cost about $4,548.

Agents trained in simulation averaged 38.2 points across three benchmarks based on the real web. Agents trained on the real web averaged 35.4. A simulated search took 0.8 seconds per run, compared with 186 seconds on the real web, which allowed up to 150 search-and-read steps per task.

For specialized finance and science environments, just 100 practice questions were enough. Finance training raised the model's FrontierScience-Research score from 28.8 to 39. Without search, DR Tulu 2 averaged 7.9 points; with search, that figure rose to 48.8.
