---
ref: "2026-12-02-subquadratic-4-milyon-token-baglam-penceresi-sunan-savant-modelini"
slug: "subquadratic-releases-savant-model-with-4-million-token"
title: "Subquadratic releases Savant model with 4 million token context window"
spot: "Subquadratic has made its Savant model, which offers a 4 million token context window, generally available. The company says it is far cheaper than rivals on long inputs; the claim has not been independently verified."
whyItMatters: "Subquadratic's corporate customers typically work with between 100,000 and 200,000 tokens. Offering very long context at a low price could make it cheaper for agents to process large document and code collections in one pass; however, the cost claims have not yet been independently verified."
keyPoints:
  - "Savant launched for general availability with a 4 million token context window."
  - "The model scored 92.6% across 13 tests in RULER."
  - "Input pricing is $0.10 per million tokens."
whatsNext: "Subquadratic plans to expand Savant's context based on feedback from about 20 design partners."
byNumbers:
  - value: "4 million"
    label: "Context window (tokens)"
  - value: "$0.10"
    label: "Price per million input tokens"
  - value: "$0.50"
    label: "Price per million output tokens"
---

Generative AI model developer Subquadratic announced its Savant model on December 2. The model combines a 4 million token context window with reasoning capabilities and is the first large language model the company has made generally available.

Savant aims to overcome the problem in dense attention mechanisms, where cost rises quadratically with input length, using sparse attention. The company says the model scored 92.6% across 13 tests in the RULER benchmark at the full 4 million token context length.

Pricing is $0.10 per million input tokens, $0.50 per million output tokens and $0.01 per million cached tokens. According to SiliconANGLE, which reported the story, filling the entire context window costs about $0.40, excluding output. Co-founder and CEO Alex Whedon claims that on large inputs Savant is 20 times cheaper than Anthropic's Sonnet model; this is the company's own claim.

The model is accessible through Subquadratic's own platform, AWS SageMaker JumpStart and BaseTen Labs, and the company is also seeking distribution on OpenRouter. Its earlier model, SubQ, which offers a 12 million token context, is also available. Subquadratic plans to expand Savant's context after receiving feedback from about 20 design partners and to offer attention-free architectures next year.
