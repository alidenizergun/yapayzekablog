---
ref: "2026-12-01-amazon-ilk-acik-agirlikli-yapay-zeka-modeli-ergo-yu"
slug: "amazon-releases-ergo-its-first-open-weight-ai-model"
title: "Amazon releases Ergo, its first open-weight AI model, with 1.1 trillion parameters"
spot: "AWS has unveiled Ergo, the first open-weight model it has developed in-house. Designed for long-running agent tasks, the model is meant to let companies keep their prompts and data on their own infrastructure."
whyItMatters: "Amazon is competing with its own open-weight model while also offering other companies' models on Bedrock. License terms and independent test results are not yet known."
keyPoints:
  - "Ergo is AWS's first in-house open-weight model and has 1.1 trillion parameters."
  - "According to Amazon, the model generates more than 400 tokens per second on Trainium3."
  - "Companies can download the model and run it on their own infrastructure."
byNumbers:
  - value: "1.1 trillion"
    label: "Ergo's parameter count"
  - value: "More than 400"
    label: "Output tokens per second (standard)"
  - value: "About 2,200"
    label: "Tokens per second in Turbo mode"
---

Amazon Web Services (AWS) announced Ergo on December 1, its first in-house open-weight artificial intelligence model. The model has 1.1 trillion parameters and is designed for long-running tasks, especially AI agents. Already geared toward coding, Ergo can also be trained by companies for other long-horizon work.

Companies can download the model and run it on their own infrastructure, or serve it with SGLang or vLLM. Ergo has been optimized for Amazon's own chips and AI systems. TechCrunch writes that it remains unclear how easy it will be to run the model on-premises at first.

According to Amazon's speed figures, Ergo generates more than 400 output tokens per second on the Trainium3 chip through Amazon Bedrock. In its Turbo mode, it reaches about 2,200 tokens per second, roughly five times faster. Ron Diamant, vice president of AWS's chip unit, used a term meaning "incredible" to describe this speed. The report includes no independent performance test results.

Amazon positions Ergo as a faster or cheaper-per-task option than closed models such as Claude and GPT available on Bedrock. Diamant said customers want two things: privacy for their prompts and cost control. Amazon is offering the model as a US-made option that lets companies protect their prompts and data.

The model had been in development for about six months. Amazon hopes that its model and hardware teams working together will lower costs and pass the savings on to customers.
