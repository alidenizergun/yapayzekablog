---
ref: "2026-12-02-cloudflare-yapay-zeka-destekli-kodlamada-gizli-anahtarlari-korumak-icin"
slug: "cloudflare-acquires-varlock-to-protect-secrets-in-ai-assisted"
title: "Cloudflare acquires Varlock to protect secrets in AI-assisted coding"
spot: "Cloudflare says it has joined the team behind Varlock, an open-source tool for managing environment variables and secrets. The tool is designed to let coding agents work without leaking sensitive information."
whyItMatters: "The risk of leaks is growing because coding agents can access secrets in developers' environments. Cloudflare aims to address this problem through an open-source standard."
keyPoints:
  - "Cloudflare has acquired Varlock, an open-source secrets management tool."
  - "Varlock will remain MIT-licensed and vendor-independent."
photoAlt: "A computer screen with a bunch of code on it"
dealCounterparty: "Varlock"
---

Cloudflare announced on December 2 that it has acquired Varlock, an open-source tool built to manage environment variables and secrets, and that the tool's team is joining the company.

Varlock replaces aging `.env.example` files with a `.env.schema` file that is committed to Git. Comment lines in the file define each variable's type and rules, and secrets can be loaded from external vaults or encrypted local files. According to Cloudflare, this approach brings validation, type safety and secret loading together in one place, and lets coding agents work without exposing variable values.

The company says Varlock will remain MIT-licensed and continue to be developed independently of any vendor. Work on a separate hosted Varlock service will be redirected to Cloudflare Secrets Store and its developer platform. Plans include credential brokering, OpenID Connect, bot identity, machine workflows for generating and rotating secrets, and human-approved steps.

Cloudflare notes that AI-assisted development is increasing the volume of code and secrets, and that prompt injection and supply chain attacks are growing concerns as well. The company's goal is for the `.env.schema` and `@env-spec` syntax to become an open standard through outside contributions.
