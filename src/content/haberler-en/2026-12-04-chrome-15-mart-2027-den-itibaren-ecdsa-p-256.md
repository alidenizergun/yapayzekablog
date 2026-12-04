---
ref: "2026-12-04-chrome-15-mart-2027-den-itibaren-ecdsa-p-256"
slug: "chrome-will-stop-trusting-certificate-chains-using-ecdsa"
title: "Chrome will stop trusting certificate chains using ECDSA P-256 from March 15, 2027"
spot: "Google said Chrome will stop trusting certificate chains that use an ECDSA P-256 key in a root or intermediate certificate starting March 15, 2027. Visitors to affected sites will see a full-page warning."
whyItMatters: "Site owners who do not check their certificate chains before March 15, 2027 may greet their visitors with a full-page warning. The move makes the timeline for the shift to post-quantum cryptography clearer."
keyPoints:
  - "Starting March 15, 2027, Chrome will stop trusting root or intermediate certificate chains that use ECDSA P-256 keys."
  - "Visitors to affected sites will see a full-page warning in Chrome."
  - "Google wants to speed up the transition to post-quantum cryptography."
whatsNext: "The change takes effect on March 15, 2027."
byNumbers:
  - value: "March 15, 2027"
    label: "Date on which Chrome stops trusting the chains"
  - value: "2029 to 2027"
    label: "Change in Cloudflare's transition timeline"
photoAlt: "two pink padlock on pink surface"
---

Google has announced that the Chrome browser will stop trusting certificate chains that use an ECDSA P-256 key in a root or intermediate certificate, starting March 15, 2027. Chrome users who visit sites using these chains will be met with a full-page warning.

Google says the change will accelerate the move to post-quantum cryptography. Site operators are advised to replace their server keys, use a chain that complies with the CNSA 1.0 standard where possible, and adopt hybrid ML-KEM key exchange.

On Chrome's side, work is underway on quantum-safe Merkle Tree Certificates. The goal is to have them ready by early 2027, and compatibility testing is already underway.

The Decoder reports that after the NSA, CISA and ONCD in the US said companies' AI models could solve complex mathematical problems, they warned that AI could put current encryption systems at risk. Germany's Federal Office for Information Security (BSI) has also called for a rapid move to quantum-safe encryption. Nine technology companies, including Google, OpenAI and Microsoft, support this effort. Cloudflare, meanwhile, has moved its own transition timeline from 2029 to 2027.

To check whether a site is affected, desktop Chrome users can open the certificate details through the site information icon to the left of the address bar. A site is affected if its intermediate or root certificates contain an EC key with the "prime256v1", "secp256r1" or "P-256" curve. Affected sites may ask their certificate authority or hosting provider for a chain that Chrome will continue to trust.
