---
ref: "2026-12-01-zapier-yapay-zeka-ajanlarinin-otomasyon-kurmasini-saglayan-herkese-acik"
slug: "zapier-launches-public-beta-letting-ai-agents-build"
title: "Zapier launches public beta letting AI agents build automations"
spot: "Zapier has launched a public beta that lets agents in tools such as Claude, ChatGPT and Cursor build and publish workflows (Zaps) that run outside the chat."
whyItMatters: "The goal is to turn agents' work from one-off chats into durable, auditable workflows, reducing token costs and the risk of inconsistency."
keyPoints:
  - "AI agents can build and publish Zaps on Zapier that run outside the chat."
  - "Routine steps run as deterministic code and consume no model tokens."
  - "The beta is open to all free and paid accounts; MCP calls are free until January 5, 2027."
whatsNext: "Zapier MCP tool calls will be billed from January 5, 2027, with each call counting as one task."
byNumbers:
  - value: "More than 10,000"
    label: "Supported apps"
  - value: "More than 90,000"
    label: "Triggers and actions"
  - value: "January 5, 2027"
    label: "Last day MCP calls are free"
photoAlt: "Workflow diagram, product brief, and user goals are shown"
---

Zapier launched a public beta on December 1 for workflows built by agents. AI agents in Claude, ChatGPT, Cursor and other compatible tools can now create and publish Zaps, code-backed workflows that run on Zapier's platform. Zaps run on Zapier, not inside the chat.

A Zap can be started by an app event, a webhook or a schedule, and it keeps running after the conversation ends. Agents can suggest an automation and publish it as a draft when the same request is repeated. Zapier uses AI only for steps that require judgment; routine operations run as deterministic code and consume no model tokens. Developers can also publish from their codebase using the `@zapier/zapier-sdk` npm package.

Agents monitor published Zaps and try to fix problems; they ask for approval for high-risk or low-confidence changes. Users can review fixes first. Access is limited to approved apps and actions, raw API keys are not shared with the model, and access can be revoked from a central location.

Zapier supports more than 10,000 apps and more than 90,000 triggers and actions. The beta is open to all free and paid accounts. Free accounts receive a Professional trial through December 31, 2026. Zapier MCP tool calls are free until January 5, 2027; after that, each call will count as one task. Existing Classic Zaps continue to run unchanged.
