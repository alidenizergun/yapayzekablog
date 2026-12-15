---
ref: "2026-12-15-perplexity-guclu-modelin-isi-ucuz-modele-devretmesi-otomatik-yonlendiricilerden"
slug: "perplexity-handing-subtasks-from-a-strong-model-to"
title: "Perplexity: Handing subtasks from a strong model to a cheaper one beat automatic routers"
spot: "In Perplexity's test of 158 agent tasks, a setup in which Gemini 4 Neon handed subtasks to DeepSeek V4.1-Flash outperformed two automatic model routers and cut costs by nearly half."
whyItMatters: "The results come from single runs, and Perplexity sells its own routing product, so the finding should be read as initial data rather than a firm rule."
keyPoints:
  - "The strong-model and cheap-model pair spent $3.32 per task."
  - "Gemini alone earned the same score at $6.32 per task."
  - "The two automatic routers scored around 41%."
byNumbers:
  - value: "158"
    label: "Tasks tested"
  - value: "$3.32"
    label: "Pair's cost per task"
  - value: "$6.32"
    label: "Gemini's standalone cost"
  - value: "53.1%"
    label: "Pair's score"
---

Perplexity said that having a powerful AI model hand off subtasks to a cheaper model produced better results on agent tasks than two automatic model routers. According to The Decoder, the test covered 158 tasks, and the leading model, Gemini 4 Neon, hands off subtasks to DeepSeek V4.1-Flash.

The Gemini and DeepSeek pair scored 53.1% at a cost of $3.32 per task. Gemini alone scored 53% and spent $6.32 per task. OpenRouter Auto Router scored 41.4% at $7.06, while TypeSafe Jev Router scored 40.9% at $6.94.

Nearly all of the savings came from Perplexity's own research benchmark, WANDR. On TerminalBench 4.1, the pair matched Gemini alone's result at a lower cost; on TerminalBench Science 0.1, it cost more. The pair and the two routers were each run only once in the test. Reversing the roles, so that the cheaper model led, dropped the score to 33.5%.

Perplexity has sold an API called Orchestrator since November that connects models from different providers. Vals AI, meanwhile, was able to measure the benefit of agent teams in only one of four comparisons. Anthropic also recommends using a single main agent instead of multiple subagents.
