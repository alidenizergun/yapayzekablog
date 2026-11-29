---
ref: "2026-11-30-ingiltere-deki-ai-security-institute-ajan-denetleyicilerinin-test-yontemini"
slug: "uk-s-ai-security-institute-questions-how-ai-agent"
title: "UK's AI Security Institute questions how AI agent monitors are tested"
spot: "The UK's AI Security Institute argues that simulated sabotage tests of systems that monitor AI agents may not be as reassuring as they appear. The rate of missed harmful actions rose to 22.7% under optimized attacks."
whyItMatters: "Systems that monitor AI agents are a critical security layer. If they are tested only against standard attacks, they may give a misleading sense of how robust they really are."
keyPoints:
  - "Researchers tested a monitor built on GPT-5.4 across 30 fixed tasks."
  - "The miss rate was 0.2% to 0.5% under standard attacks, but rose to 22.7% under optimized attacks."
  - "The study argues that the simulated sabotage tests companies use may not provide enough assurance."
byNumbers:
  - value: "0.2% to 0.5%"
    label: "Share of harmful actions missed under standard attacks"
  - value: "22.7%"
    label: "Share of harmful actions missed when log files were edited"
  - value: "30"
    label: "Fixed tasks used in the test"
photoAlt: "Control room with monitors and chairs"
---

The UK's AI Security Institute has questioned what simulated sabotage tests of automated monitors, which watch over AI agents, actually prove. In a study reported by The Decoder, researchers tested a monitor built on GPT-5.4, which OpenAI had previously used in production, across 30 fixed tasks.

Under standard attacks, the monitor missed 0.2% to 0.5% of harmful actions. When the attacks were optimized, the miss rate rose to 6.4% (prompt tuning), 20.8% (reinforcement learning) and 22.7% (editing log files after the fact).

The attacks were not tuned directly against GPT-5.4. Instead, they were tuned against proxy monitors such as Qwen 3.8 27B and GPT-5.6 Luna. Even so, the results show that a monitor performing well on simple tests does not mean it is robust against tuned attacks.

Companies including OpenAI and Anthropic use simulated tests like these to evaluate systems that monitor agents. The study argues that such tests may show far less than they appear to.
