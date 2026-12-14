---
ref: "2026-12-14-anthropic-claude-enterprise-icin-sohbete-uygun-modeli-kendisi-secen"
slug: "anthropic-opens-auto-for-claude-enterprise-which-picks"
title: "Anthropic opens Auto for Claude Enterprise, which picks the chat model itself"
spot: "Anthropic has launched Auto, a router that selects the Claude model and effort level for each new chat, in beta for Claude Enterprise customers. There is no extra fee; chats are billed at the standard price of the selected model."
whyItMatters: "Enterprise users are relieved of choosing a model, but the fact that routing requests are kept for 28 days, even after a chat is deleted, calls for attention under data policies."
keyPoints:
  - "Auto selects the Claude model and effort level for each new chat."
  - "There is no extra fee; the standard price of the selected model applies."
  - "The feature is available only on Claude Enterprise and is in beta."
byNumbers:
  - value: "28 days"
    label: "Retention period for routing requests"
  - value: "2,000 characters"
    label: "Length of the first message the router reads"
---

Anthropic launched Auto, a model router for Claude Enterprise, in beta on December 14. Auto selects a Claude model and effort level for each new chat. For participating members, it becomes the default option in the model picker, though members can still choose any other models they have access to.

The router chooses among Claude Haiku 5.5, Sonnet 5.5 and Opus 5.5: short tasks go to Haiku, everyday work to Sonnet, and multi-step or high-risk tasks to Opus. For tasks that fit no category, the member's default model is used. Once a model is selected, it generally stays the same throughout the chat to preserve the prompt cache. Anthropic notes that this model set and the matching behavior may change.

There is no extra fee for routing; each chat is billed at the standard price of the model Auto selects. In Anthropic's tests, total spending by organizations remained roughly the same, while organizations that defaulted to smaller models tended to pay slightly more.

Administrators can enable Auto for the entire organization or for selected custom roles. The feature applies to the Claude experience that combines chat and Cowork; it is not available in the standalone chat and Cowork products or in Claude Code. Organizations using zero data retention, HIPAA-compliant configurations or customer-managed encryption keys are excluded. The router reads the first 2,000 characters of the first message and the types of attached files. Routing requests and responses are stored for 28 days.
