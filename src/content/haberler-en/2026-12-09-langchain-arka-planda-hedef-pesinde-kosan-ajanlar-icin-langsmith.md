---
ref: "2026-12-09-langchain-arka-planda-hedef-pesinde-kosan-ajanlar-icin-langsmith"
slug: "langchain-launches-langsmith-managed-agents-for-background-goal-driven"
title: "LangChain launches LangSmith Managed Agents for background, goal-driven AI agents"
spot: "LangChain has launched LangSmith Managed Agents, which lets developers build agents that work toward goals in the background, retain memory of past work and interact with multiple users through Slack and Gmail."
whyItMatters: "The real challenge of running agents in production is building the runtime environment, memory and oversight infrastructure. LangChain aims to lower the barrier to agent development by moving that burden into a managed service."
keyPoints:
  - "LangSmith Managed Agents is a managed service for agents that run in the background and have memory."
  - "Sensitive actions can be paused for human approval, and agent code runs in an isolated environment."
  - "The service is offered in beta on the Plus and Enterprise plans."
---

LangChain launched LangSmith Managed Agents on December 9, 2026. The service lets teams build agents that work toward goals in the background, retain knowledge from previous work and interact with multiple users through channels such as Slack and Gmail.

The service is built on the open-source Deep Agents framework, which plans, calls tools and hands off work to sub-agents. The customer supplies the business logic, while LangSmith manages the runtime environment, persistent state and trace logs.

## Development and persistence

In LangSmith Studio, users describe an agent in plain language, and the system drafts its system instructions, model, connections and channels. Agents can be tested through LangSmith, Slack or email, and every run is monitored. For agents defined in code, the `mda` command-line tool is used. Agents can resume where they left off after a crash or after waiting for days for human approval.

Memory can be kept per user or shared across the agent. An optional "dreaming" process reviews recent traces and updates memory.

## Oversight and access

Sensitive actions, such as sending an email or merging code, can be paused for human approval. Tool policies can block calls, and a kill switch can cancel runs. Code written by the agent runs in isolated environments.

The service works with models from OpenAI, Anthropic, Google and other compatible providers. LangSmith is available as LangSmith Cloud, in the customer's own cloud (BYOC) and on the customer's own Kubernetes cluster. Labeled "beta" in the documentation, the service is available on the Plus and Enterprise plans. Pricing is usage-based, and new subscribers get free access to Plus until the end of the year.
