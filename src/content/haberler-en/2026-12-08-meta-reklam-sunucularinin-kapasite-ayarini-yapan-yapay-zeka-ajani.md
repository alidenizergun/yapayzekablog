---
ref: "2026-12-08-meta-reklam-sunucularinin-kapasite-ayarini-yapan-yapay-zeka-ajani"
slug: "meta-explains-asea-the-ai-agent-that-tunes"
title: "Meta explains ASEA, the AI agent that tunes its ad serving capacity"
spot: "Meta introduced the Ads Serving Efficiency Agent (ASEA), which coordinates capacity efficiency across its ad inference fleet. The company says the agent contributed to about two-thirds of its efficiency target in the first four months."
whyItMatters: "Large platforms are using AI agents not only in products but also to cut their own infrastructure costs, and Meta is keeping human approval at the center of the process."
keyPoints:
  - "ASEA coordinates capacity optimization across Meta's ad inference fleet."
  - "In its first four months, it contributed to about two-thirds of the efficiency target."
  - "Sub-agents only draft recommendations, and an engineer approves every change."
---

Meta described the Ads Serving Efficiency Agent (ASEA) in an engineering blog post on December 7, 2026. ASEA is a top-level agent that coordinates capacity optimization across Meta's ad inference fleet. It manages specialist sub-agents that use a shared data layer and "domain skills" that encode engineers' decision rules.

The agent adjusts autoscaling policies, improves load balancing, retires unused deployments, and optimizes traffic routing, container sizing and capacity forecasting.

## Results

According to Meta, ASEA contributed to about two-thirds of the capacity efficiency target for its ad inference service in the first four months. One model team launched a model that requires roughly twice the compute per request as its predecessor, with nearly the same resource footprint.

## Human approval

Sub-agents only draft recommendations and cannot change production systems on their own. Engineers review each recommendation and monitor every deployment. Meta summarizes the key lesson of the post this way: the bottleneck is no longer finding efficiencies, but verifying that they are safe.
