---
ref: "2026-12-01-aws-kodlama-ajanlari-icin-ortak-calisma-alani-ve-matematiksel"
slug: "aws-unveils-shared-workspace-for-coding-agents-and"
title: "AWS unveils shared workspace for coding agents and math-based bug-hunting tool"
spot: "Amazon Web Services used its re:Invent developer conference to announce a redesigned Amplify, a shared Kiro Crews workspace for teams, and Project C2, which hunts for code bugs through mathematical verification."
whyItMatters: "AWS is positioning coding agents as more than tools for writing code faster, pairing them with bug auditing and knowledge sharing across teams. Code correctness stands out as one of the main obstacles to wider agent adoption."
keyPoints:
  - "AWS announced Project C2, Kiro Crews and a redesigned Amplify at re:Invent."
  - "When Project C2 tests code with mathematical proofs and finds a bug, it suggests a test and a fix."
  - "In Kiro Crews, knowledge that one agent learns is shared with the whole team as a skill."
whatsNext: "Early access applications for Project C2 are open."
photoAlt: "two men sitting in front of a laptop computer"
---

Amazon Web Services (AWS) announced three updates aimed at software development with AI agents at its re:Invent 2026 developer conference on November 30. According to SiliconANGLE, the updates aim to improve software reliability and collaboration between developers and agents.

Project Code Confidence (Project C2) combines large language models with mathematical verification tools such as Lean. The system reads code and documentation to infer what the code is meant to do, then uses mathematical proofs to test whether the code works in real-world scenarios. When it finds a possible bug, it generates a test that confirms the bug, rates its severity and suggests a fix. AWS tested the tool on 22 popular open-source projects; findings included nine flaws in a widely used Rust profiling library. The tool is in early access, and developers can apply.

Kiro Crews, meanwhile, is a shared space where AI coding agents work as a team rather than in isolation. When one developer corrects an agent or explains a best practice, that knowledge is shared as a skill the entire team can reuse. Agents can be given ongoing tasks such as reviewing every new pull request (pull request), updating dependencies overnight or investigating security alerts.

The redesigned AWS Amplify brings hosting, databases and user sign-in into a single system. AWS says apps can be deployed in under a minute and scaled to millions of users. Agent support is also available for Claude Code, Cursor and Kiro.
