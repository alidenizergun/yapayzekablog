---
ref: "2026-12-05-anthropic-on-egitim-kayip-egrisini-paylasti-ve-yapay-zekanin"
slug: "anthropic-shares-pretraining-loss-curve-rejects-single-metric-limit"
title: "Anthropic shares pretraining loss curve, rejects single-metric limit on AI speed"
spot: "Anthropic co-founder Jared Kaplan published Anthropic's pretraining loss curve in response to OpenAI's proposal. Kaplan argues for multiple capability and risk metrics instead of a single measure."
whyItMatters: "Two major labs are offering different approaches to measuring and limiting the pace of AI development. Which metric is adopted will shape the content of any shared rules."
keyPoints:
  - "Anthropic published its pretraining loss curve on December 4, 2026."
  - "Kaplan argues that a loss-only limit would miss gains from reinforcement learning (RL)."
  - "Anthropic proposes a multi-metric framework covering capability, evasion of oversight and acceleration of research."
byNumbers:
  - value: "130, 133, 140"
    label: "AECI scores of Claude 3.5, 3.6 and 3.7 Sonnet"
  - value: "137 and 149"
    label: "AECI scores of GPT-4.5 and o3"
photoAlt: "A graph showing a decreasing series of peaks"
---

Anthropic published the pretraining loss curve for its models on December 4, 2026, and proposed limiting the pace of advanced AI not only through pretraining loss but through multiple capability and risk metrics. Co-founder and chief science officer Jared Kaplan is responding to a proposal made by OpenAI chief scientist Jakub Pachocki on November 22, 2026. That proposal combined shared evaluation and transparency standards with common limits based on metrics such as perplexity.

Kaplan welcomes the move but argues that if only loss is capped, gains from reinforcement learning (RL) will be missed, which could push developers further toward RL. For example, while the pretraining losses of Claude 3.5, 3.6 and 3.7 Sonnet are nearly identical, their scores on Anthropic's internal capability scale, AECI, rose from 130 to 133 and 140. On OpenAI's scale, GPT-4.5's loss is lower than o3's (about 0.876 versus 0.902), but its AECI score is lower (137 versus 149).

The comparisons are not like-for-like. Each lab measures loss in its own codebase, Claude models were tested with the best internal settings, while OpenAI results were tested with publicly available settings. Kaplan also notes that if a metric becomes a target, developers could worsen that number without weakening the final model, and that high loss does not place a ceiling on a model's capabilities.

The proposed framework would track loss retention, early measurements from fine-tuning, total post-training capability, models' evasion of oversight, and how much AI speeds up AI research, all together. Independent evaluators with employee-like access to developers' systems are also among the suggestions.
