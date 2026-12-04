---
ref: "2026-12-04-douyin-yapay-zeka-ajanlarinin-hesap-yonetmesi-icin-komut-satiri"
slug: "douyin-releases-command-line-tools-for-ai-agents-to"
title: "Douyin releases command-line tools for AI agents to manage accounts"
spot: "Douyin Open Platform announced on December 4 command-line tools that let compliant AI agents analyze authorized personal accounts, create AI avatars and build interactive card projects."
whyItMatters: "A major social platform opening account management directly to agents shows the AI agent ecosystem reaching into content production and community management."
keyPoints:
  - "Douyin releases CLI tools for agents to analyze accounts, create avatars and build interest cards."
  - "Write operations require user approval and the --yes flag."
  - "Enterprise accounts are not supported for now."
photoAlt: "hand, smartphone, tiktok, app, application"
---

Douyin Open Platform announced on December 4, 2026 command-line tools (CLI) that give AI agents three capabilities: analyzing and managing authorized personal Douyin accounts, creating and operating AI avatars, and building interactive interest card projects. The tools are compatible with the Trae and Doubao Work agent platforms.

Account and avatar tools come in a package called `douyin-open-cli`, along with a Skill. The interest card tool is offered as a beta package via npm and requires Node.js 22 or later. Agents can analyze posts, retrieve comments, and draft publishing plans and comment replies. Publishing plans and comment replies are sent only after user approval.

Avatars can run on Douyin's hosted official large language model or on the developer's own model service. Options include character, opening message, suggested questions, quizzes and voting.

On the security side, sessions are valid for two weeks and renew automatically during active use. Write operations require user confirmation and the `--yes` flag, and `--dry-run` lets users preview operations in advance. Agents are prohibited from reading or requesting user cookies. Enterprise accounts are not supported.
