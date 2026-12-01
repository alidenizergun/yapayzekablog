---
ref: "2026-12-01-aws-claude-u-ilk-kez-musterilerin-kendi-veri-merkezlerinde"
slug: "aws-to-run-claude-in-customers-own-data"
title: "AWS to run Claude in customers' own data centers for the first time"
spot: "Amazon Web Services and Anthropic announced that enterprise customers will be able to run the Claude model in their own data centers. The model will be offered through AWS's AI Factories service."
whyItMatters: "A closed-source model is entering data centers of tightly regulated organizations, where open-weight models have been the preferred choice, for the first time."
keyPoints:
  - "Claude will run in the customer's own data center via AWS AI Factories."
  - "Thanks to Nitro v7, neither AWS nor Anthropic will be able to access the data."
  - "The source article does not include pricing or a general availability date."
photoAlt: "data center, industry"
---

Amazon Web Services (AWS) and Anthropic said enterprise customers can run the Claude model in their own data centers for the first time. The announcement was made on December 1 at AWS's re:Invent conference.

Claude will be offered through AWS's AI Factories service and Bedrock. AI Factories is a fully AWS-managed AI system that runs in the customer's data center; it was previously referred to as a private cloud. The system can use AWS's Trainium chips, Nvidia GPUs, or both together. The customer provides electricity and data center space, while Amazon installs and manages the rest.

The companies also announced Claude Managed Agents for Amazon Bedrock. The service allows organizations to run Claude-based agents on their own AWS infrastructure.

## Data privacy

The systems are built on Nitro v7, the new version of AWS's hardware. Because Nitro v7 isolates workloads from one another, customers' prompts, outputs and uploaded files cannot be seen by the model provider or AWS. Amazon and Anthropic will not be able to use data from these operations to train new models or develop competing products. Amazon says Nitro v7 is one of the reasons Anthropic allowed an on-premises setup for Claude.

The source article does not include a general availability date or pricing information.
