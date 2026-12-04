---
ref: "2026-12-05-anthropic-claude-enterprise-a-dosyalari-depolanmadan-once-denetleme-ozelligi"
slug: "anthropic-adds-file-screening-to-claude-enterprise-before"
title: "Anthropic adds file screening to Claude Enterprise before storage"
spot: "Anthropic has launched file screening in beta for Claude Enterprise, letting organizations approve or reject files uploaded to claude.ai on their own security server before Claude stores them."
whyItMatters: "File screening lets organizations block sensitive documents from ever reaching Claude. However, content added as plain text falls outside its scope, so it is not sufficient protection on its own."
keyPoints:
  - "File screening is available in beta on Claude Enterprise and is off by default."
  - "An organization's security server can reject an uploaded file before Claude stores it."
  - "Code and text pasted into a message as plain text may bypass screening."
photoAlt: "it, server, server cabinet, network, cable"
---

Anthropic added file screening to the Inference hooks feature in Claude Enterprise on December 4, 2026. The beta feature allows an organization's security server to reject certain files uploaded to claude.ai before Claude stores them.

The feature is off by default. The organization owner must enable the "Check files" option under Inference hooks in the Data and privacy section of Organization settings.

Here is how it works: When a file is uploaded, Anthropic first reads the sensitivity labels, then sends a "file frame" containing the file's metadata and labels, the member's identity and chat information, to an HTTPS server operated by the organization or its security provider. If the server responds "allow," the upload proceeds normally. If it responds "deny," the file is neither stored nor passed to Claude. The full file is sent only if the "Send file content" option is enabled. Files that exceed the size limit set by the organization are rejected before the frame is sent.

If the server cannot be reached, returns an error or exceeds the response time limit, the behavior the organization has chosen applies: the request is blocked or proceeds without screening. There is also a shadow mode that only logs screening activity, and a percentage-based, role-based phased rollout.

## Outside the scope

Because text and code file content can be added to a message as plain text, that content may bypass file screening and be stored without the server ever responding. Claude Code, Cowork, the Files API and HIPAA-ready Enterprise plans are also outside the scope. Anthropic states that deliberate bypasses are possible and recommends keeping prompt and tool-call screening enabled.
