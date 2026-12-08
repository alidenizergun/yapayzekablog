---
ref: "2026-12-08-hugging-face-ssh-sunucu-anahtarlarini-kuantum-sonrasi-sifrelemeli-yeni"
slug: "hugging-face-replaces-ssh-server-keys-with-post-quantum"
title: "Hugging Face replaces SSH server keys with post-quantum encryption keys"
spot: "Hugging Face will change the SSH keys for hf.co, ssh.hf.space and ssh.hf.jobs on December 9. The new keys include a component resistant to quantum computers, and developers need to update their known_hosts files."
whyItMatters: "A major AI model repository is starting to use post-quantum signatures in its SSH infrastructure, so developers need to update their connection settings."
keyPoints:
  - "The keys for Hugging Face's three SSH hosts change on December 9."
  - "The new keys combine ML-DSA-44 and Ed25519."
  - "Developers only need to update their known_hosts file once."
whatsNext: "The key change will take place on December 9, 2026, at 09:00 UTC."
byNumbers:
  - value: "3"
    label: "SSH hosts with changed keys"
  - value: "December 9, 2026, 09:00 UTC"
    label: "Key change time"
photoAlt: "network, edp, plug, patch cord, data cable"
---

Hugging Face has announced that it will change the SSH keys for its hf.co (Git over SSH), ssh.hf.space (Spaces) and ssh.hf.jobs (Jobs) servers on December 9, 2026, at 09:00 UTC. Because all three key sets are being renewed together, developers only need to update their known_hosts file once.

The new signature keys combine ML-DSA-44 with Ed25519 (ssh-mldsa44-ed25519). For a signature to be considered valid, both components must be verified. The mlkem768x25519-sha256 key exchange, which combines ML-KEM-768 and X25519, has been active since December 3.

## What should users do?
The recommendation is to remove the old entries, add the official records published by Hugging Face, and reconnect with StrictHostKeyChecking=yes. If the key is accepted interactively, its type and full SHA256 fingerprint should be compared. On a mismatch, stop the process and contact Hugging Face's security team.

For CI pipelines, Docker images and deployment scripts, the recommendation is to add the new key lines alongside the old ones before the switch, then remove the old ones. Avoid ssh-keygen -R, which deletes all of a server's entries, and ssh-keyscan, whose output is not verified. Also, DSA (ssh-dss) keys, which are no longer accepted, should be replaced with Ed25519. Clients that use only SHA-1-based RSA signatures will also be rejected, so users should be aware of this. Using a post-quantum account key is optional.
