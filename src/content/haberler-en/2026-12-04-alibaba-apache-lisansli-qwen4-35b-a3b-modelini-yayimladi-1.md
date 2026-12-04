---
ref: "2026-12-04-alibaba-apache-lisansli-qwen4-35b-a3b-modelini-yayimladi-1"
slug: "alibaba-releases-apache-licensed-qwen4-35b-a3b-model-with-1-million-to"
title: "Alibaba releases Apache-licensed Qwen4-35B-A3B model with 1 million-token context"
spot: "Alibaba's Qwen team has released the Qwen4-35B-A3B model under the Apache-2.0 license. The model accepts text, image and video inputs, offers a 1 million-token context window and can run on local machines."
whyItMatters: "The Apache-2.0 license and the version listed for a 32 GB Mac in a mode that reads the embedding table from disk make it easier for developers to test a multimodal model with a 1 million-token context locally."
keyPoints:
  - "Qwen4-35B-A3B has been released as an open-weight model under the Apache-2.0 license."
  - "The model accepts text, image and video inputs and offers a 1 million-token context window."
  - "The Q4_K_M version is 36.0 GB and is listed for a 32 GB Mac in a mode that reads the embedding table from disk."
byNumbers:
  - value: "1 million tokens"
    label: "Context window"
  - value: "Approximately 3.8 billion"
    label: "Active parameters per token"
  - value: "Approximately 56 billion"
    label: "Total parameters"
  - value: "22%"
    label: "Speed increase from multi-token prediction"
---

Alibaba's Qwen team has released Qwen4-35B-A3B under the Apache-2.0 license. Hugging Face announced the model in a blog post dated December 4, 2026.

The model uses a mixture-of-experts (MoE) architecture with 256 experts and is natively multimodal: it accepts text, image and video inputs and outputs text. It has approximately 35 billion main parameters, of which approximately 3.8 billion are activated for each token. In addition, it includes an n-gram embedding table of approximately 20.5 billion parameters, bringing the total size to approximately 56 billion parameters.

The context window is 1 million tokens. The model offers four reasoning levels: "xhigh," "high," "low" and "off"; the default level is "high."

## Running locally

Checkpoints have been published in BF16, FP8, oMLX and GGUF formats. The Q4_K_M version of the GGUF is 36.0 GB and is listed for a 32 GB Mac in llama.cpp's lazy mode, which reads the embedding table from disk. Q6_K takes up 51.0 GB, and Q8_0 takes up 59.4 GB.

Support for tools such as transformers, llama.cpp, vLLM, SGLang and MLX was available from day one. The multi-token prediction head, packaged separately, increased generation speed by 22% in a Q4 test on Apple M5 using three draft tokens.
