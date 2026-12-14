---
ref: "2026-12-15-grok-bot-artik-sohbetten-web-uygulamasi-yapip-barindirarak-yayinlayabiliyor"
slug: "grok-bot-can-now-build-and-publish-web"
title: "Grok Bot can now build and publish web apps from chat"
spot: "Grok's chat-based assistant, Grok Bot, can build and publish web apps within a conversation. Hosting, databases and user login come built in, and security checks run before every release."
whyItMatters: "AI chat assistants are moving beyond writing code to getting applications live. Automated checks before publication aim to reduce the risk of secret key leaks in apps built through chat."
keyPoints:
  - "Grok Bot can build web apps from a conversation and publish them."
  - "Hosting and user login come built in; if an app needs a database, Postgres is set up automatically."
  - "Before every release, four checks run and an AI-powered security review applies."
photoAlt: "turned-on gray laptop computer"
---

Grok Bot can now build and publish web apps from a conversation. The feature is built on Grok Build's Apps capability, where cloud agents set up apps that run as dashboards, portals or microsites.

Grok Build handles hosting, secrets and authentication. Each app runs in its own hosting account, isolated from other teams and users. If an app requires a database, Postgres is set up automatically.

Private and team apps require Grok Build sign-in; owners can make them available to invited people, their team or anyone with the link. Individual plan users can share apps publicly. On Teams and Enterprise, public sharing stays off until an administrator turns it on. Users preview the app and choose its address; nothing goes live until they publish.

Four checks run before every release: secret keys in app and credential files, .env files and source maps are blocked. In addition, an AI-powered security review stops serious issues. Apps are available on all paid plans that include cloud agents; because they require a cloud agent, they do not run locally.
