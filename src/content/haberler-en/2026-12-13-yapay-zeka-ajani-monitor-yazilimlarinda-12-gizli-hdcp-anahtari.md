---
ref: "2026-12-13-yapay-zeka-ajani-monitor-yazilimlarinda-12-gizli-hdcp-anahtari"
slug: "ai-agent-finds-12-hidden-hdcp-keys-in"
title: "AI agent finds 12 hidden HDCP keys in monitor firmware, bypassing HDMI copy protection"
spot: "A security researcher used keys that an AI agent found in the firmware of 303 monitor models to bypass HDMI copy protection (HDCP). The keys also made it possible to capture 4K Netflix footage."
whyItMatters: "AI agents can scan publicly available software files and uncover hidden keys, so copyright protection systems must prepare for this kind of scanning."
keyPoints:
  - "An AI agent found 12 hidden HDCP keys in the firmware of 303 monitor models."
  - "The keys were found in products from 30 brands, including Samsung, LG and ASUS."
  - "None of the keys have been revoked yet; Li reported the findings to the manufacturers and to DCP."
byNumbers:
  - value: "12"
    label: "Hidden HDCP keys found"
  - value: "303"
    label: "Monitor models examined"
  - value: "814"
    label: "Firmware files scanned"
  - value: "30"
    label: "Brands affected"
photoAlt: "a close up view of a computer keyboard"
---

Security researcher Xusheng Li broke HDCP, the copy protection on HDMI cables, by examining a vulnerability uncovered by an AI agent. According to DonanımHaber, the agent scanned 814 firmware files for 303 monitor models and found 12 hidden HDCP keys. The keys were found in products from 30 brands, including Samsung, LG and ASUS.

HDCP is a copyright protection layer that encrypts the image over the cable, preventing devices in between from recording it. Li used the keys to develop a receiver that behaves like a licensed monitor, and decrypted an HDCP 2.x-protected transmission. A free Blender animation, Sintel, played in Chrome was recorded. Capturing 4K Netflix footage transferred from Safari was reportedly also possible, but those images were not shared due to the risk of misuse.

## Not in the protocol, but in key management

The report stresses that the problem lies not in the protocol design but in manufacturers leaving their private keys in publicly available firmware files. Li also found the 16-byte common LC128 value used by HDCP 2.x through trial and error on a second-hand OnePlus 7 Pro phone. It was later understood that the same value also appears in the firmware of 627 monitors. With the help of the AI agent, Li wrote the HDCP protocol from scratch on an AMD Xilinx ZCU104 development board, and all 12 keys worked. The process took more than 24 hours.

Li reported the findings to the relevant manufacturers and to DCP, which manages HDCP. The report states that none of the compromised keys have been revoked yet.
