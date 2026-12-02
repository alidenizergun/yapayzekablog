---
ref: "2026-12-02-aws-yapay-zeka-ajanlarinin-veri-sorgularini-hizlandirmak-icin-athena"
slug: "aws-adds-duckdb-to-athena-to-speed-up"
title: "AWS adds DuckDB to Athena to speed up AI agent data queries"
spot: "Amazon Web Services has added the open-source DuckDB engine to Athena, its service for querying data stored in S3. AWS says queries run up to twice as fast and costs for large queries fall by up to half."
whyItMatters: "The heavy query loads that AI agents place on databases are pushing cloud providers to rework their query engines for this use."
keyPoints:
  - "AWS has added the open-source DuckDB engine to Athena; the feature is in preview."
  - "According to AWS, queries run up to twice as fast, and costs for large queries fall by up to 50%."
  - "DuckDB Scales will be open-sourced in 2027, alongside general availability."
whatsNext: "AWS plans to open-source DuckDB Scales when DuckDB-powered Athena becomes generally available in 2027."
photoAlt: "technology, industry, big data, cpu, circuit board"
---

Amazon Web Services (AWS) has integrated the open-source DuckDB engine into Athena, the service used to query data stored in Amazon S3. The goal is to speed up and cut the cost of queries run by AI agents. According to AWS, agents work differently from typical users: they run many queries at once and chase individual results.

According to AWS's own figures, queries on DuckDB-powered Athena run up to twice as fast as on Athena engine version 3. For queries involving 100 GB or more of data, costs can fall by up to 50%. AWS attributes these gains to running routine queries on a single server.

DuckDB-powered Athena is in preview, letting users query S3 data without setting up a separate database infrastructure. The DuckDB Scales extension, which spreads a single query across multiple DuckDB servers, is also in preview. AWS says datasets of tens of terabytes can be processed in seconds.

AWS plans to open-source DuckDB Scales when DuckDB-powered Athena becomes generally available in 2027. DuckDB will also work alongside existing tools on Amazon EMR and will be integrated directly with Amazon Redshift.
