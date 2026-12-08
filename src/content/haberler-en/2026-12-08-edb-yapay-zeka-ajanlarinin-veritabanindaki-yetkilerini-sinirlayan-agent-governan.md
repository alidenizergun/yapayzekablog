---
ref: "2026-12-08-edb-yapay-zeka-ajanlarinin-veritabanindaki-yetkilerini-sinirlayan-agent-governan"
slug: "edb-opens-agent-governance-to-limit-ai-agents"
title: "EDB opens Agent Governance to limit AI agents' database permissions"
spot: "EnterpriseDB announced on December 8 that Agent Governance, a feature that ties an agent's identity and stated task to the tools it is allowed to use, is now generally available within EDB Postgres AI."
whyItMatters: "As AI agents access company data directly, controlling their permissions at the database layer rather than the application layer is becoming more important; however, the comparison presented relies on a report EDB commissioned."
keyPoints:
  - "Agent Governance is now generally available within EDB Postgres AI."
  - "An agent's identity, purpose and permission decision are logged in the same transaction."
  - "The results against rivals scoring 95.1% to 95.2% come from a test EDB commissioned."
byNumbers:
  - value: "806/806"
    label: "Governance decisions EDB got right in the test"
  - value: "48.3%"
    label: "MongoDB Atlas's score in the test"
---

Database company EnterpriseDB (EDB) announced on December 8, 2026 that Agent Governance, a feature of EDB Postgres AI (PG AI), is now generally available. The feature ties an AI agent's identity and stated task to the permissions and tools it can use, and enforces those permissions inside Postgres. For example, a claims agent may be allowed to open a claim record but not be given a tool to close it.

For transactions reaching Postgres, PG AI records the agent's identity, its stated purpose, and the permit or deny decision within the same transaction. A dashboard flags repeated attempts to exceed permissions.

According to a benchmark report commissioned by EDB, the configuration EDB tested produced correct results in 806 of 806 governance decisions. Other Postgres platforms scored between 95.1% and 95.2%, while MongoDB Atlas scored 48.3%. The test was designed by McKnight Consulting Group, but EDB commissioned the report and selected its own configuration. The test is not a like-for-like comparison, as it compares EDB's native runtime and database controls with a simple agent on the other platforms.

The announcement also included a technology preview of Lakekeeper+, the enterprise version of Vakamo's Apache Iceberg catalog Lakekeeper. It is offered without a separate charge to PG AI customers using Analytics Accelerator, and evaluates Cedar policies before granting table access.
