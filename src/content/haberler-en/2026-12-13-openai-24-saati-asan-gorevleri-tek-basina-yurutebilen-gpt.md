---
ref: "2026-12-13-openai-24-saati-asan-gorevleri-tek-basina-yurutebilen-gpt"
slug: "openai-unveils-gpt-6-3-astra-which-can-run-tasks"
title: "OpenAI unveils GPT-6.3 Astra, which can run tasks for more than 24 hours on its own"
spot: "OpenAI has launched its new flagship model, GPT-6.3 Astra. The model can analyze audio and video directly and sustain long tasks for hours, or even more than a day, without interruption."
whyItMatters: "Models that can work for hours on a single command reduce the need for human intervention in software and research work. Because the figures come from the company's own tests, independent measurements should be awaited."
keyPoints:
  - "GPT-6.3 Astra analyzes audio and video directly."
  - "Its persistent work mode can sustain tasks for more than 24 hours."
  - "OpenAI reported a 67.3% success rate on Terminal-Bench 4.1."
byNumbers:
  - value: "67.3%"
    label: "Terminal-Bench 4.1 success rate"
  - value: "89.6%"
    label: "Vals Code Migration success rate"
  - value: "$0.26"
    label: "Cost per response on LVBench"
  - value: "25%"
    label: "Increase in API response speed"
---

OpenAI has unveiled GPT-6.3 Astra, its new flagship model designed for complex professional work and long-running projects. The model can analyze audio and video directly, without needing a separate transcription or frame-extraction tool.

The standout feature is the persistent work mode, offered through Codex and the Responses API. In this mode the model can work on a single task for hours, sometimes for more than 24 hours. According to OpenAI's own data, on mathematical research questions the success rate reached 78.5% with work of up to 24 hours; on the KernelGen 1P test, the persistent mode raised the success rate from 60.8% to 76.5%.

OpenAI said the model achieved 67.3% on the Terminal-Bench 4.1 test and 89.6% on the Vals Code Migration test. In the LVBench test, which involves videos of up to about an hour, the result was 90.6% compared with 89.5% for GPT-6.2 Astra; cost per response fell from $5.11 to $0.26. These figures are reported from OpenAI's announcement.

The model has been opened to Plus, Pro, Business, Edu and Enterprise subscribers in ChatGPT and Codex; developers can access it in the API as `gpt-6.3-astra`. Usage limits for Plus, Pro and Business subscribers have been tripled, and API response speed rose 25% in both standard and fast modes. OpenAI also says the model can produce technical drawings, help with circuit board design and run engineering simulations.
