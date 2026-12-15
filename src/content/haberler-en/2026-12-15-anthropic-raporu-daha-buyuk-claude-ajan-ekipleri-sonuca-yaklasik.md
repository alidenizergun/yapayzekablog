---
ref: "2026-12-15-anthropic-raporu-daha-buyuk-claude-ajan-ekipleri-sonuca-yaklasik"
slug: "anthropic-report-larger-claude-agent-teams-reach-results"
title: "Anthropic report: Larger Claude agent teams reach results about 10 times faster"
spot: "Anthropic Institute's technical report found that 100-agent teams reached 95% of their final score on average about 10 times faster than 10-agent teams, with the same total agent hours."
whyItMatters: "The payoff from adding agents depends on the nature of the work: tasks that can be split into independent pieces see large gains, while tasks requiring coordination see gains fall quickly."
keyPoints:
  - "100-agent teams reached 95% of the score about 10 times faster."
  - "Larger teams used only about 1.14 times more output tokens."
  - "The gain depends on how well the work can be split into independent pieces."
byNumbers:
  - value: "About 10x"
    label: "Speed advantage of the 100-agent team"
  - value: "About 1.14x"
    label: "Additional token usage of the larger team"
  - value: "1% to 72%"
    label: "Share of workers using teams of 10+ agents (March-October)"
---

Anthropic Institute, in a technical report published December 15, 2026, reported that large Claude agent teams reach results faster in research and engineering work. The report combines internal usage data from March to October 2026 with controlled experiments.

In 14 tests where total agent hours were held constant, 100-agent teams used about 1.14 times more output tokens than 10-agent teams and reached 95% of their final score on average about 10 times faster. Smaller teams, however, were able to reach the same performance over time.

Some examples: In antibody design, the 100-agent team reached the predicted binding score of the 10-agent team in half the time. Because the scores were generated with structure prediction models, there was no lab validation. In an open-ended scientific study, about 40 concurrent agents produced about 400 results in 35 hours. In contrast, in a microscopy experiment, going from 8 agents to 32 increased observations by only about 20%. Work that can be split into independent pieces scales more easily, while repetitive tasks, conflicting ideas and coordination reduce the returns.

Usage data also points to rapid change: The share of workers using teams of 10 or more agents rose from 1% in March to 72% in October. In October, about one-third of output tokens went to agents checking their own work or the work of other agents. Anthropic also says the agents have traceable identities, run code in sandboxes, and that outbound traffic to sites outside an approved list is blocked by default.
