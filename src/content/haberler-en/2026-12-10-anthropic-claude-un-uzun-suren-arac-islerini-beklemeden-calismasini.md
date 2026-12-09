---
ref: "2026-12-10-anthropic-claude-un-uzun-suren-arac-islerini-beklemeden-calismasini"
slug: "anthropic-makes-async-tools-generally-available-letting-claude"
title: "Anthropic makes async tools generally available, letting Claude keep working during long tool calls"
spot: "Anthropic made async tools in the Messages API generally available on December 9, letting developers have Claude do other work while long tool calls are still running. The feature works with Claude Opus 4.8 and later models."
whyItMatters: "Agents will be able to keep working instead of stalling while they wait on long tasks. In return, tracking those tasks and keeping them secure remain the developer's responsibility."
keyPoints:
  - "Async tools became generally available in the Messages API on December 9, 2026."
  - "The feature works with Claude Opus 4.8 and later models."
  - "Tracking tasks and sending results back are the developer's responsibility."
---

Anthropic made async tools in the Messages API generally available on December 9, 2026. The feature lets supported Claude models do other work while a long-running tool call is still in progress.

The call is marked "running" when the first tool result comes back; the result is then added to the conversation by the application later. The feature applies only to custom tools defined in the request and is designed for jobs that take minutes. For fast tools, ordinary results are more suitable.

The API does not keep the connection open, measure wait time or monitor active calls. Running the jobs, tracking them and sending back results falls to the developer's software. Late-arriving results can be rejected with a 404 error because the conversation threads are short-lived. Delayed results also increase the risk of command injection, and approvals need to be enforced in the application code.

The feature is available on Claude Opus 4.8 and later models. Batch processing, the SDK tool runner and optional conversation compaction cannot be used together with async tools. Claude Managed Agents is in public beta.
