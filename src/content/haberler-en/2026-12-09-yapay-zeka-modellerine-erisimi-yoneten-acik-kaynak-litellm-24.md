---
ref: "2026-12-09-yapay-zeka-modellerine-erisimi-yoneten-acik-kaynak-litellm-24"
slug: "open-source-litellm-which-manages-access-to-ai-models"
title: "Open-source LiteLLM, which manages access to AI models, raises $24.7 million"
spot: "LiteLLM, which acts as a gateway between applications and AI models, raised $24.7 million in a round led by Kleiner Perkins. The company plans to focus on reducing spending, not just tracking it."
whyItMatters: "As companies start using multiple models together, the layer that manages cost and access from a single place is emerging as a new subfield of AI investment."
keyPoints:
  - "LiteLLM raised $24.7 million in a round led by Kleiner Perkins."
  - "The company offers access to more than 140 providers through a single API."
  - "According to the company, more than 50% of Fortune 500 companies use LiteLLM."
byNumbers:
  - value: "$24.7 million"
    label: "Funding raised"
  - value: "More than 140"
    label: "Supported providers"
  - value: "More than 500 million"
    label: "Docker image downloads"
dealAmount: "$24.7 million"
---

LiteLLM, an open-source gateway and proxy that sits between production applications and AI models, announced on Tuesday that it had raised $24.7 million in early-stage funding. Kleiner Perkins led the round, with participation from First Harmonic, Y Combinator, Gravity Fund and Pioneer Fund. The source describes it as a Series A round.

All AI requests pass through a single point in LiteLLM. This makes it possible to track token usage and spending by application, agent or user. A single API provides access to more than 140 providers. Requests are routed according to rules set by the company, such as lowest cost or fastest response, and if a provider goes down, the system falls back to a backup. The system can be hosted on a company's own servers and can also run without an external connection.

The platform launched in 2023. According to figures the company itself provided, more than 50% of Fortune 500 companies use LiteLLM to route and monitor their AI traffic, and its Docker image has been downloaded more than 500 million times. The company says Nvidia, Netflix, Okta, AT&T and IBM use it in production.

With the new funding, the company plans to shift from tracking AI spending to actively reducing it, and to invest in observability, automatic routing and model evaluation. CEO and co-founder Krrish Dholakia said the best model for a given task changes every few weeks, and that LiteLLM aims to be the single place where organizations manage their models, agents and spending.
