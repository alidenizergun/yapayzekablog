---
ref: "2026-12-07-minimax-m4-modelinin-huawei-cipinde-nvidia-gb300-hizina-ulastigini"
slug: "minimax-claims-m4-matches-nvidia-gb300-speed-on"
title: "MiniMax claims M4 matches Nvidia GB300 speed on Huawei chip"
spot: "MiniMax says its 2.74-trillion-parameter M4 model produces 1,589 tokens per second per chip on Huawei's Ascend 950DT. The figures have not been independently verified."
whyItMatters: "If verified, the figures would show Chinese labs can reach competitive speeds on domestic hardware despite restricted access to Nvidia chips. Because the test conditions have not been disclosed, the claim should be read as the company's own for now."
keyPoints:
  - "MiniMax says M4 produces 1,589 tokens per second per chip on the Ascend 950DT."
  - "The figures have not been independently verified; the test setup and chip count have not been disclosed."
  - "MiniMax hopes to publish the model weights within a few weeks."
whatsNext: "MiniMax hopes to publish the M4 weights within a few weeks; independent testing can only begin after that."
byNumbers:
  - value: "1,589"
    label: "Tokens per second per chip (Ascend 950DT)"
  - value: "2.74 trillion"
    label: "M4 parameter count"
  - value: "1 million tokens"
    label: "Context window"
  - value: "$3.10"
    label: "Price per million output tokens"
photoAlt: "A glowing microchip on a circuit board with light patterns"
---

Chinese AI lab MiniMax has released its 2.74-trillion-parameter M4 model and claims it runs on Huawei's Ascend 950DT chip at a level on par with rival models running on Nvidia's GB300. According to Tom's Hardware, MiniMax reports producing 1,589 tokens per second per chip at a speed of 100 tokens per second per user. These figures are the company's own claims; the test setup is not described and the number of chips is not specified.

Reference GB300 values come from SemiAnalysis' publicly available InferenceX benchmark: DeepSeek V4-Pro at 1,626 tokens per second, GLM-5.3 at 1,191, and Kimi K3.1 Pro at 517. Tom's Hardware notes that MiniMax did not separate prefill and decode figures for M4, which could favor the 950DT. It also notes that per-chip throughput falls quickly as per-user speed rises: according to MiniMax's chart, it drops to roughly two-thirds at 125 tokens per second.

MiniMax says it cut KV cache per token fourfold to get past memory limits and moved much of it to SSDs. No details on SSD performance were shared. On hardware, the top-end 950DT offers 144 GB of HBM and 4 TB/s of memory bandwidth, while the GB300 offers 288 GB and 8 TB/s.

M4 uses a mixture-of-experts architecture with 66 billion active parameters and a 1-million-token context window. MiniMax describes the model as open-weight and hopes to release the weights within a few weeks. API pricing is $0.80 per million input tokens and $3.10 per million output tokens. Because Nvidia's Blackwell chips are banned from sale to China, Chinese labs rent computing power overseas; MiniMax rents capacity both in China and abroad.
