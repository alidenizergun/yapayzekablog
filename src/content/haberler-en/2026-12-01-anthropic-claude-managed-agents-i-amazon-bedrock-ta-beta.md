---
ref: "2026-12-01-anthropic-claude-managed-agents-i-amazon-bedrock-ta-beta"
slug: "anthropic-opens-claude-managed-agents-in-beta-on"
title: "Anthropic opens Claude Managed Agents in beta on Amazon Bedrock"
spot: "Anthropic's managed agent infrastructure, Claude Managed Agents, has launched in beta on Amazon Bedrock. AWS runs and bills the service, and access is controlled through AWS IAM."
whyItMatters: "Companies will be able to run Claude-based agents within their existing AWS access, logging and billing setups. Data retention limits, however, will determine the choice for teams working with sensitive data."
keyPoints:
  - "Claude Managed Agents has launched in beta on Amazon Bedrock."
  - "AWS runs and bills the service; access is controlled through IAM."
  - "The service is not covered by zero data retention, and there is no HIPAA agreement."
byNumbers:
  - value: "December 1, 2026"
    label: "Bedrock beta launch"
  - value: "November 12, 2026"
    label: "Release of the self-hosted version"
photoAlt: "cloud, data, technology, server, disk space"
---

Anthropic launched Claude Managed Agents in beta on Amazon Bedrock on December 1, 2026. According to Unite.AI, the service brings Anthropic's managed agent infrastructure to Bedrock under AWS's operating model. As a result, developers no longer have to build Claude's tool-use loop and the surrounding runtime environment themselves through the Messages API. The service targets multi-step, asynchronous tasks that run for minutes or hours.

AWS runs the service and bills for usage. Access is controlled through AWS IAM; requests are signed with the customer's AWS credentials. Tools run on the customer's side, meaning in the customer's AWS account or on its own machine. For this, Amazon Bedrock AgentCore Runtime in the customer's account can be used, and each session runs in a separate container. Amazon EventBridge can schedule agent runs.

Use requires the `managed-agents-2026-04-01` beta header. The service is available in various regions across the United States, Canada, Europe, Asia-Pacific and South America; in Europe, Frankfurt, Stockholm, Ireland and London are listed. Sessions can be resumed after being paused, and conversation history, sandbox state and outputs are stored server-side.

There are limitations too: the service is not covered by zero data retention (ZDR). For that, the company recommends the self-hosted version, announced on November 12, 2026, in which data stays with the customer. A HIPAA business associate agreement does not cover any sub-feature of Managed Agents either.
