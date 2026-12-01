---
ref: "2026-12-01-cerebras-ve-nvidia-yapay-zeka-ajanlarinin-cikarim-isini-iki"
slug: "cerebras-and-nvidia-to-split-ai-agent-inference"
title: "Cerebras and Nvidia to split AI agent inference across two chip platforms"
spot: "Cerebras and Nvidia announced a multi-year partnership. Nvidia GB300 NVL72 systems will handle prompt processing, while Cerebras CS-3 systems will generate the response."
whyItMatters: "Splitting inference into stages and assigning each stage to the best-suited hardware is emerging as a leading approach to meeting the growing compute demands of agentic workloads."
keyPoints:
  - "Nvidia GB300 NVL72 will handle prompt processing, and Cerebras CS-3 will handle response generation."
  - "The first solution is expected to become available in the cloud by the end of 2026."
  - "The 2027 roadmap includes Nvidia Vera Rubin NVL72 alongside Cerebras CS-4 and CS-5 systems."
whatsNext: "The first Nvidia-based solution is expected to become available in the cloud by the end of 2026."
photoAlt: "close up of dark blue circuit board"
---

Cerebras Systems and Nvidia announced a multi-year partnership on December 1, 2026. Under the agreement, inference for agentic AI applications will be split between two hardware platforms: Nvidia GB300 NVL72 systems will handle prompt processing (prefill), while Cerebras CS-3 systems will generate response tokens (decode).

KV caches will be transferred between the two platforms using Cerebras KVPortal over remote direct memory access (RDMA) on RoCE. Request routing and scheduling will be handled by Nvidia's open-source inference framework Dynamo. Nvidia GPUs can also be allocated to tasks other than prompt processing, depending on demand.

The partnership targets the high end of the inference market, with the goal of faster token generation and higher performance per megawatt. Use cases cited include drug candidate research agents, retail shopping assistants, financial research agents and coding agents. Sean Lie, co-founder and chief technology officer of Cerebras, said the company can deliver faster inference at scale with these disaggregated solutions.

The first Nvidia-based solution is expected to become available in the cloud by the end of 2026. The 2027 roadmap includes Nvidia Vera Rubin NVL72 alongside Cerebras CS-4 and CS-5 systems. Cerebras had put a similar disaggregated inference solution, built on AMD Instinct GPUs and CS-3 systems, into production on November 17.
