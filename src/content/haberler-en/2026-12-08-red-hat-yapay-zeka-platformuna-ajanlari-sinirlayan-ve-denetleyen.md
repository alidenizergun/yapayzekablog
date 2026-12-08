---
ref: "2026-12-08-red-hat-yapay-zeka-platformuna-ajanlari-sinirlayan-ve-denetleyen"
slug: "red-hat-adds-new-tools-to-its-ai"
title: "Red Hat adds new tools to its AI platform to limit and monitor agents"
spot: "IBM subsidiary Red Hat has announced Red Hat AI 3.6, including OpenShell, which runs autonomous agents in isolated environments, and MCP Gateway, which controls agents' access to work tools. The release is expected to become generally available in the coming days of December 2026."
whyItMatters: "According to Red Hat, agents can hold credentials and act on live systems, which creates a fundamentally different security problem. The release therefore offers features for isolating agents and controlling their access to tools."
keyPoints:
  - "Red Hat AI 3.6 previews OpenShell, an isolated runtime environment for agents."
  - "MCP Gateway is generally available and controls agents' access to work tools."
  - "The release is expected to become generally available later in December 2026."
whatsNext: "Red Hat AI 3.6 is expected to become generally available later in December 2026."
---

IBM subsidiary Red Hat announced Red Hat AI 3.6, a new version of its enterprise AI platform, on December 8. The update gives organizations more control over autonomous AI agents, standardizes access to models hosted both on-premises and in the cloud, and improves the efficiency of distributed inference.

OpenShell, which is in preview, runs existing agent frameworks in isolated environments. Administrators can set limits on what agents can do, delegate identity authority, and manage execution policies from a browser interface. The platform also supports air-gapped environments.

The generally available Model Context Protocol (MCP) Gateway filters traffic when agents call work tools and verifies the identity of the caller. A central registry lets developers find and publish approved tools.

## Distributed inference

Multi-cluster inference, which is in preview, allows OpenShift clusters in different regions to operate as a single model-serving environment. Providers can enforce data residency, control workload placement, and track consumption by organization, user, and model. The target audience includes telecom companies, sovereign AI providers, and large enterprises.

Red Hat AI 3.6 is expected to become generally available later in December 2026. The features will also be accessible through Red Hat AI Factory, offered with Nvidia. Joe Fernandes, Red Hat's vice president of AI business, said autonomous agents pose a fundamentally different security problem.
