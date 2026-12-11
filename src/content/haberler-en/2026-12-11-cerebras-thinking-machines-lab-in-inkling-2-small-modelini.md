---
ref: "2026-12-11-cerebras-thinking-machines-lab-in-inkling-2-small-modelini"
slug: "cerebras-launches-limited-cloud-preview-of-thinking-machines"
title: "Cerebras launches limited cloud preview of Thinking Machines Lab's Inkling 2 Small model"
spot: "Cerebras has begun offering Thinking Machines Lab's Inkling 2 Small, a model that handles text and images, through its cloud service with an OpenAI-compatible API. The preview runs until January 13, 2027."
whyItMatters: "Making a large open-weight model available as a ready-to-use API on very fast hardware gives developers building AI agents another option. Because the speed claims rest on the company's own measurements, independent testing matters."
keyPoints:
  - "Cerebras is offering Inkling 2 Small through a limited preview with an OpenAI-compatible API."
  - "The company claims output speeds of up to 2,000 tokens per second."
  - "The preview runs until January 13, 2027, and includes a free trial."
whatsNext: "The limited preview runs until January 13, 2027."
byNumbers:
  - value: "594 billion"
    label: "Total parameters"
  - value: "17 billion"
    label: "Active parameters"
  - value: "1 million tokens"
    label: "Context window"
  - value: "2,000"
    label: "Tokens per second claimed by Cerebras"
---

Chipmaker Cerebras announced on December 11, 2026, that it had launched a limited cloud preview of Thinking Machines Lab's Inkling 2 Small model. The model is available through Cerebras Cloud via an OpenAI-compatible API. It accepts text and image input and outputs text. The preview includes a free trial and runs until January 13, 2027. The model ID in the API is `inkling-2-small`.

Cerebras says output speeds reach up to 2,000 tokens per second. According to the company, on its own agentic workloads the model runs up to six times faster than the next-fastest provider. Unite.AI, which reported the news, notes that these comparisons are based on third-party measurements or in-house tests, and that results may vary by workload.

According to information in the model's official repository, Inkling 2 Small is a mixture-of-experts design with 594 billion total parameters and 17 billion active parameters. Each token is routed to 8 of 384 experts, and the context window extends to 1 million tokens. Thinking Machines Lab first offered the model on November 5, 2026, on its Tinker platform with closed weights. An update on November 12 made the weights downloadable, and the repository lists an Apache 2.0 license.

Cerebras prices the model at $0.19 per million input tokens and $1.50 per million output tokens. The other five providers tracked by Artificial Analysis charge $0.28-0.30 for input and $0.95-1.00 for output. In other words, Cerebras is cheaper on input but more expensive on output.
