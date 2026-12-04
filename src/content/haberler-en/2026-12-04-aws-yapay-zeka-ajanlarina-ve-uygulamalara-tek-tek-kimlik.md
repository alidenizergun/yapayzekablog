---
ref: "2026-12-04-aws-yapay-zeka-ajanlarina-ve-uygulamalara-tek-tek-kimlik"
slug: "aws-opens-preview-of-feature-giving-each-ai"
title: "AWS opens preview of feature giving each AI agent and application its own identity"
spot: "Amazon Web Services has previewed an IAM feature that gives every AI agent and workload a unique identity. Short-lived credentials will replace long-lived secrets."
whyItMatters: "As agents increasingly act on their own in the cloud, telling apart which agent accesses what and eliminating shared secret keys is becoming important for security teams."
keyPoints:
  - "AWS has opened a preview of an IAM feature that gives unique identities to agents and workloads."
  - "Credentials are short-lived; JWTs are valid for up to one hour."
  - "The preview is available at no additional cost in AWS commercial regions."
byNumbers:
  - value: "Up to 1 hour"
    label: "Validity period of JWT identities"
  - value: "12 hours"
    label: "Default validity period of X.509 identities"
photoAlt: "cloud, server, cloud computing, secure, digital"
---

Amazon Web Services (AWS) announced the preview of IAM agent and workload identity on December 4. The feature gives each supported AI agent and workload a unique identity. AWS Security Token Service (STS) issues short-lived credentials after verifying evidence-based information, so a workload-bound identity can be used instead of a long-lived secret key.

The preview uses the SPIFFE standard and issues identities as JWTs and X.509 certificates. Identity paths can be defined using information such as account, region, cluster, namespace or AgentCore runtime environment name. Supported workloads include Amazon EKS, Amazon Bedrock AgentCore Runtime and AgentCore Gateway.

Credentials have limited lifetimes: JWTs are valid for up to one hour, while X.509 certificates are valid for 12 hours by default, and the duration can be set between 1 and 12 hours. Because AWS SDKs retrieve these credentials through the default credential chain, existing code does not need to change. Access can be restricted by identity-based resource policies and organization policies, and CloudTrail logs show which agent performed each action.

Services outside AWS can also verify these identities without an AWS credential. The feature is available in preview in AWS commercial regions at no additional cost.
