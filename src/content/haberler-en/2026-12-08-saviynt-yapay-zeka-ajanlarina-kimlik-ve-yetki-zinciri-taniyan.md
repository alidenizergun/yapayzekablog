---
ref: "2026-12-08-saviynt-yapay-zeka-ajanlarina-kimlik-ve-yetki-zinciri-taniyan"
slug: "saviynt-unveils-agent-identity-authority-to-track-identity"
title: "Saviynt unveils Agent Identity Authority to track identity and authority chains for AI agents"
spot: "Saviynt made Agent Identity Authority generally available on December 7, a service that tracks on whose behalf AI agents operate and checks every action against that authority."
whyItMatters: "As companies deploy more agents, tracking on whose behalf an action is taken is becoming a distinct security need. Saviynt proposes solving this at the identity management layer."
keyPoints:
  - "Saviynt made Agent Identity Authority generally available on December 7, 2026."
  - "Tokens carry the agent's authority chain back to the person at its origin."
  - "Agent risk is continuously scored across six dimensions."
photoAlt: "data security, security, data, online, computer"
---

Identity management company Saviynt announced on December 7, 2026 that Agent Identity Authority, a service for AI agents and non-human identities within its Zuma platform, is now generally available. The service aims to preserve which person or system authorized an agent while work passes between agents, and to check every action against that authority, the purpose of the task and contextual policies.

The system carries tokens that hold the authority chain back to the person at the origin of the agent, and the depth of that chain is limited. Agents sign each handoff, and authority can only narrow as it moves down the chain. Autonomous agents, agents acting on behalf of a person, and temporary agents that expire when the agent they depend on ends are all supported.

Saviynt's Identity Trust Center component continuously scores agent risk across six dimensions: behavior, posture, access, cost, authority chain and compliance. A Guardian Agent can restrict access, quarantine compromised agents or trigger a controlled shutdown, and critical exceptions are routed to humans.

The service integrates with Amazon Bedrock AgentCore, Kong, MuleSoft, Microsoft Azure API Management and Databricks Unity Catalog. Zuma MCP for OpenAI brings identity and security posture queries into ChatGPT. Vibhuti Sinha, Saviynt's product lead, said every agent operates under someone's authority and that companies should know whose authority it is.
