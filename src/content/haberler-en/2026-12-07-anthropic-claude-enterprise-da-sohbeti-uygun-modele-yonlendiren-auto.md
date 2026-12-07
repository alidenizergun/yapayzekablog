---
ref: "2026-12-07-anthropic-claude-enterprise-da-sohbeti-uygun-modele-yonlendiren-auto"
slug: "anthropic-tests-auto-feature-that-routes-claude-enterprise"
title: "Anthropic tests Auto feature that routes Claude Enterprise chats to the right model"
spot: "Anthropic is testing Auto, a feature that routes new Claude chats to Opus, Sonnet or Haiku based on the task, in a private beta for selected Enterprise organizations."
whyItMatters: "A router that takes model selection away from users could affect both ease of use and cost for businesses. However, the feature is currently only in private beta."
keyPoints:
  - "Auto routes new chats to Opus, Sonnet or Haiku."
  - "The feature is in private beta for selected Enterprise organizations."
  - "There is no extra charge for routing; the price of the selected model applies."
---

Anthropic is testing Auto, a feature that routes new Claude chats to Opus 5.5, Sonnet 5.5 or Haiku 5.5 based on the task, in a private beta. According to TestingCatalog, the feature is only available to selected Enterprise organizations and is enabled by administrators.

Auto selects the model by reading the first message of a new chat, so users don't have to choose a model themselves. For members who have the feature, this is the default for new chats. The selector appears in the model list with the phrase "Picks a model to fit the task". If Claude cannot determine the task, the chat starts with the model the member is used to.

According to the routing guide in the Help Center, multi-step or high-stakes tasks (visual design, presentations, coding, data analysis) go to Opus. Everyday writing and documents, math and statistics, and web research are sent to Sonnet, while short tasks such as data extraction, brief summaries, tagging and proofreading are routed to Haiku. Auto also selects the effort level.

To preserve the prompt cache, a chat generally stays on the model Auto selected. The model may change if the member switches models, the cache expires or the conversation is compacted. The feature works only in the unified Claude interface and does not apply to Claude Code. There is no separate charge for routing; chats are billed at the regular price of the selected model. According to TestingCatalog, the feature may not be rolled out more broadly, and the rules may change during the beta.
