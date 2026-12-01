---
ref: "2026-12-01-hetzner-verileri-avrupa-da-tutan-ve-saklamayan-yapay-zeka"
slug: "hetzner-launches-commercial-ai-api-that-keeps-data"
title: "Hetzner launches commercial AI API that keeps data in Europe and doesn't store it"
spot: "German cloud company Hetzner has turned its Inference API, which it opened as a trial in August, into a commercial product with four open-weight models. Requests are processed only in data centers in Europe and are not permanently stored."
whyItMatters: "For organizations that must keep their data out of Europe or must not store it, the service offers a cheap alternative to large US providers. Whether the commercial version has resolved the capacity problems will become clear with use."
keyPoints:
  - "Hetzner's Inference API has launched commercially with four open-weight models."
  - "Requests are processed only in Europe, are not permanently stored and are not used for training."
  - "The endpoints are compatible with the OpenAI and Anthropic APIs."
byNumbers:
  - value: "€0.63"
    label: "Input price per million tokens for GLM 5.3"
  - value: "€0.10"
    label: "Input price per million tokens for GLM 5.3 Flash"
  - value: "€10"
    label: "Default monthly spending limit"
  - value: "100"
    label: "Starting per-minute request limit per model"
---

Hetzner announced on December 1 that its Inference API has moved from its August trial phase to a commercial product. The service launches with four open-weight models: GLM 5.3, GLM 5.3 Flash, Aleph Alpha's Kolibri 1 model and the BGE M3 text embedding model.

Requests are processed only in Hetzner's data centers in Europe. The company says it does not permanently store prompts and responses or use them for model training. This policy applies to all customers and cannot be adjusted. Hetzner states that the processing complies with the GDPR and that its information security management system is certified to ISO/IEC 27001:2022.

Pricing is usage-based with no fixed fee. Per million input tokens, excluding VAT, the price is €0.63 for GLM 5.3, €0.10 for GLM 5.3 Flash and €0.07 for Kolibri 1. Output prices are €2.52, €0.40 and €0.28, respectively. Each API key has a default monthly spending limit of €10, and each key initially allows 100 requests per minute per model.

The endpoints are compatible with the OpenAI and Anthropic APIs. The company says existing applications can be migrated by changing the base address and key, but the /v1/completions and /v1/batches endpoints are unavailable. Because previous responses cannot be retrieved, applications must resend the conversation history with every request.

According to Unite.AI, Hetzner's engineering review found that on the second day of the August trial, the 99th percentile time to first token rose to nearly 10 minutes and the API occasionally became unavailable. A week later, the large models were shut down.
