---
ref: "2026-12-14-n8n-yapay-zeka-ajanlarini-microsoft-teams-whatsapp-ve-api"
slug: "n8n-opens-its-ai-agents-to-microsoft-teams"
title: "n8n opens its AI agents to Microsoft Teams, WhatsApp and API access"
spot: "Workflow automation platform n8n has announced three channels that let the same AI agent work in Microsoft Teams chats, WhatsApp customer conversations and its own software via API."
whyItMatters: "Setting up an agent once and running it across multiple channels reduces the need for companies to build the same automation separately for employees and customers."
keyPoints:
  - "n8n agents can now be used via Teams, WhatsApp and API."
  - "The channels are in stable release, while the agent product is still in preview."
  - "Setting up Teams requires an Azure subscription and Microsoft administrator approval."
byNumbers:
  - value: "September 25, 2026"
    label: "Date the agent product was unveiled"
  - value: "v3.6"
    label: "Beta version of the guided Teams setup"
photoAlt: "business, computer, mobile, smartphone, iphone"
---

n8n announced on December 14, 2026 that users can now connect the same AI agent to Microsoft Teams, WhatsApp and their own software via API. The channels are part of n8n's stable release; the agent product is still in preview. The product had been unveiled on September 25, 2026.

In Teams, the agent can join one-on-one messages, team channels and group chats. It can be configured in each channel or group chat to respond only when mentioned, or to listen to the conversation and write only when it has something to add. Approval and rejection requests are shown only to the person who must make the decision. The guided Teams setup is in beta in n8n v3.6 and requires a work account, an Azure subscription and Microsoft administrator approval.

On WhatsApp, the agent works not with a personal account but through Meta's WhatsApp Business Platform and a business number. The agent can read images, documents and voice messages; understanding audio requires a model that accepts audio input. Meta determines when and at what cost messaging takes place.

The API supports a subset of the OpenAI Responses API. Each request accepts a single text message and returns the response as a whole, without streaming. When an update is published, it is applied to all channels the agent is connected to.
