---
ref: "2026-12-03-aws-yapay-zeka-ajanlarinin-kurallara-uymasini-matematiksel-dogrulamayla-denetley"
slug: "aws-unveils-greenlight-which-uses-mathematical-verification-to"
title: "AWS unveils Greenlight, which uses mathematical verification to check that AI agents follow rules"
spot: "Amazon Web Services has launched Greenlight in preview, a tool that checks every tool call an agent makes against pre-approved rules and tests those rules mathematically."
whyItMatters: "Trust is one of the biggest obstacles to using AI agents in enterprise work. Keeping the rules outside the model and testing them mathematically is a concrete approach to that problem, but the product is still in preview."
keyPoints:
  - "AWS Greenlight checks every tool call an agent makes against rules."
  - "The rules sit outside the agent and are verified with a solver before they take effect."
  - "The product is in preview and works inside Kiro, Claude Code and Codex."
whatsNext: "AWS plans to add support for multi-agent systems and deeper integration with AWS Context."
---

Amazon Web Services (AWS) has introduced Greenlight, a control layer it developed to limit the behavior of AI agents. According to Computerworld, agents can break or ignore rules, which is why developers add checkpoints that restrict what agents can do. Greenlight is designed to keep agents within bounds when they handle customer data or move money.

Teams write rules in natural language, and the system converts them into deterministic rules. The rules sit outside the agent's reasoning loop, so the agent can neither see nor change them. A gateway checks every tool call on a default-deny basis: no access to tools or network addresses that have not been explicitly approved.

## How the rules are verified

Before a rule takes effect, a solver scans all possible sequences of tool calls for paths that violate it. Permissions that look harmless on their own but are dangerous in combination are also flagged. Rules are drafted based on the company's business data, procedures, runbooks and security standards, as well as prior agent behavior. After deployment, the system generates rule suggestions for new situations, and teams approve them.

Greenlight works inside Kiro, Claude Code and Codex. It is offered as a power pack for Kiro and as a plugin for Claude Code and Codex. The product is currently in preview, and support for multi-agent systems is planned.

Analyst Frank Dickson called the pre-checking of rules before they reach the agent "real progress," but noted that evidence is only as good as the rule being proven. Shashi Bellamkonda asked how actions with no written rule would be handled and whether policies could be moved to another provider.
