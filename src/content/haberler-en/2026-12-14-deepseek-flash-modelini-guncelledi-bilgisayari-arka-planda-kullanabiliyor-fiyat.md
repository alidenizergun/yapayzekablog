---
ref: "2026-12-14-deepseek-flash-modelini-guncelledi-bilgisayari-arka-planda-kullanabiliyor-fiyat"
slug: "deepseek-updates-flash-model-can-use-computer-in"
title: "DeepSeek updates Flash model: can use computer in background, price unchanged"
spot: "DeepSeek has rolled out the 1214 version of its V4.1 Flash model across web, app and API. The update focuses on computer use in long tasks, and API prices are unchanged."
whyItMatters: "Improving computer use and long-task capability without raising prices shifts cost pressure onto rivals in agent-based work."
keyPoints:
  - "DeepSeek-V4.1-Flash-1214 is live on web, app and API."
  - "The update focuses on using a computer in the background during long tasks."
  - "The API call format and prices are unchanged."
byNumbers:
  - value: "83.3"
    label: "OSWorld V2.1 score"
  - value: "61.1"
    label: "Terminal Bench 4.1 score"
  - value: "65.7"
    label: "THU-ResearchMath score"
---

DeepSeek announced the new version of its V4.1 Flash model, DeepSeek-V4.1-Flash-1214, on December 14. According to the company's API documentation, the model on the web, app and API has been switched to the new version.

The update's main theme is long-horizon tasks. When a user grants permission within an agent framework and gives clear instructions, the model uses the computer in the background, reads information on screen and completes the steps. This capability works within DeepSeek Harness, Codex, Claude Code and OpenCode.

The company says output length remains similar to the previous version, but parallel tool calls reduce the number of times the model waits for tool responses and shorten the end-to-end time of tasks. The ability to build complete projects from scratch with few prompts and reference materials (including 3D modeling and dynamic scene reconstruction from video) has been continuously improved. Capabilities in operator writing, infrastructure and framework design for the model's own training have also been strengthened.

The document includes benchmark comparisons with the previous 1017 version: 61.1 on Terminal Bench 4.1, 83.3 on OSWorld V2.1 and 65.7 on THU-ResearchMath. The model was trained jointly on Nvidia and Ascend 950DT processors. API call format and prices remain the same, and developers continue to use the deepseek-flash model name.
