---
ref: "2026-12-11-databricks-kurumsal-verilerde-arama-yapan-yeni-modeli-instructed-retriever"
slug: "databricks-unveils-instructed-retriever-2-a-new-search-model-for"
title: "Databricks unveils Instructed-Retriever-2, a new search model for enterprise data"
spot: "Databricks has released a single search model that lets AI agents find evidence across tables, documents, and connected apps such as Slack and Jira. The company says the model delivers better results than rivals at half the latency."
whyItMatters: "The success of enterprise agents depends largely on their ability to find the right data. Rather than leave this task to general-purpose models, Databricks is building a dedicated model for it."
keyPoints:
  - "Instructed-Retriever-2 performs searches across workspaces, documents, and connected apps with a single model."
  - "According to Databricks, the model delivers better retrieval quality than GPT-6 Luna and Claude Sonnet 5 at about half their latency."
  - "The model is already used in Genie Agents and Genie One; no general availability date has been announced."
byNumbers:
  - value: "58.8"
    label: "Content search score"
  - value: "4x"
    label: "Search library throughput under heavy load"
---

Databricks, on December 11, introduced Instructed-Retriever-2, a search model. The model lets AI agents on the Databricks platform search for evidence on their own across workspace assets such as tables, dashboards, and Genie Agents, documents in Unity Catalog, and connected apps such as Slack, Jira, and Google Drive.

The model builds its own queries, re-ranks the candidates, and sends only the top evidence to the main agent, so raw result dumps do not fill the agent's context window. The "Wide" mode runs multiple query sets in parallel, while the "Deep" mode uses earlier results to launch a new round of queries.

In Databricks' own tests, the standalone model outperformed GPT-6 Luna, Claude Sonnet 5, and Claude Haiku 5.5 on retrieval quality while using about half the latency or less. It scored 58.8 on content search, 0.2 points behind Claude Opus 5.5 and GPT-6.2 Sol and 1.1 points behind Gemini 4 Neon, but about four times faster than Gemini 4 Neon. The redesigned search library delivers four times the throughput under heavy load.

The model is already powering many search scenarios in Genie Agents and Genie One. Customers who want a custom search model trained on their own data are being directed to Databricks AI Runtime or their account teams. Databricks has not said when the model will be generally available.
