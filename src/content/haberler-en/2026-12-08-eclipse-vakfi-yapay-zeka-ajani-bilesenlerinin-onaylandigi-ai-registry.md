---
ref: "2026-12-08-eclipse-vakfi-yapay-zeka-ajani-bilesenlerinin-onaylandigi-ai-registry"
slug: "eclipse-foundation-opens-ai-registry-catalog-of-vetted"
title: "Eclipse Foundation opens AI Registry catalog of vetted AI agent components in beta"
spot: "The Eclipse Foundation launched the beta of AI Registry on December 8, listing more than 1,500 agent components and showing who published and approved each one."
whyItMatters: "As the number of plugins connecting to AI agents grows, the question of which ones to trust becomes more pressing. The catalog aims to ground that decision in a shared record across organizations."
keyPoints:
  - "AI Registry launched in beta on December 8 and lists more than 1,500 components."
  - "Each organization makes its own approval decisions in its own repository; the listing alone is not a security guarantee."
  - "Publishers giving approvals include AWS and Docker."
byNumbers:
  - value: "More than 1,500"
    label: "Components at launch"
  - value: "More than 100"
    label: "Sources the components come from"
photoAlt: "black flat screen computer monitor"
---

The open source organization Eclipse Foundation launched the beta version of AI Registry, a catalog, on December 8, 2026. The catalog lists AI agent components together and shows who published each one and who approved it. At launch, it includes more than 1,500 components drawn from more than 100 sources, including the official MCP Registry.

The list includes MCP servers, Agent Skills, Agent Plugins, Agent-to-Agent (A2A) agents and sandbox plugins. The catalog does not host the components itself and does not replace existing repositories.

## Distributed approval model

Each organization makes its own approval decisions; a component being listed does not mean it is considered safe by everyone. Organizations keep their approval files in their own repositories. A central pipeline validates these files, adds source information and content digests, and publishes the results as website data and static JSON feeds. Approval can apply to the latest release or to specific releases. An organization can also approve a publisher's entire catalog.

Approving publishers include Amazon Web Services, Docker, EclipseSource, TypeFox, the MOSAICO consortium, OPCoach and the Eclipse Theia project. EclipseSource CEO Jonas Helming argued for the distributed model, saying no one can review everything, but it can be done together.

The catalog does not replace existing security reviews. Approving a component does not make the approver its author, and the registry does not verify authorship or ownership. Entries are labeled Verified, Publisher-declared or Unverified. The API and metadata schema may still change.
