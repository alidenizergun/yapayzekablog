---
ref: "2026-11-29-yapay-zeka-p-np-sorusuna-yaklasiyor-mu-scott-aaronson"
slug: "is-ai-closing-in-on-a-proof-that-p-np"
title: "Is AI closing in on a P ≠ NP proof? Scott Aaronson: \"For the first time, I feel a proof is not far\""
spot: "After a run of proofs announced by OpenAI and Anthropic, leading theoretical computer scientist Scott Aaronson wrote that a proof of P ≠ NP is not far off. He also claimed AI labs are holding unpublished results in cryptography."
whyItMatters: "P vs NP is the question of which problems computers can solve efficiently, and modern cryptography rests on it. AI systems are now closing side questions that humans left open for decades, which is reshaping the field. Still, there is no proof of P ≠ NP, and most of the recent results have not yet been reviewed by human experts."
turkeyAngle: "The Riemann hypothesis proof Aaronson mentions comes from work by Levent Alpöge, a mathematician at Anthropic, carried out with Claude."
keyPoints:
  - "Scott Aaronson wrote that, for the first time, he feels a P ≠ NP proof is not far."
  - "Anthropic and OpenAI published separate proofs of VP ≠ VNP on November 23."
  - "Aaronson claimed AI labs are holding unpublished cryptography results, without giving details."
whatsNext: "The proofs on VP ≠ VNP and the exponential time hypothesis are awaiting review by independent experts."
photoAlt: "A chalkboard with mathematical writing"
---

Scott Aaronson, a theoretical computer scientist at the University of Texas, wrote on his blog on November 25: "I now feel in my bones, for the first time ever, that a proof of P ≠ NP is not far." Aaronson is one of the leading experts on P vs NP, computer science's best-known open question.

## What is claimed to have been proven?

Aaronson's reaction follows a string of AI-generated results over a few weeks:

- **The exponential time hypothesis:** In late October OpenAI, and shortly afterwards Anthropic, said their AI models had found algorithms for 3-SAT that refute this hypothesis, which held that some hard problems cannot be solved faster than exponential time.
- **VP ≠ VNP:** On November 23 Anthropic published a 70-page proof credited to Claude; according to Aaronson, OpenAI released a separate proof the same day. The question, posed by Leslie Valiant in 1979, is considered the algebraic counterpart of P vs NP.
- **Other results:** Aaronson also lists OpenAI results on the matrix multiplication exponent and the Fourier transform, and a proof of the Riemann hypothesis by Anthropic's Levent Alpöge, carried out with Claude.

In a paper posted on November 10, Carmen Strassle of Stanford and Bernardo Subercaseaux of Carnegie Mellon built on the two labs' 3-SAT algorithms to prove a conjecture of Lipton's. The authors say they used AI models in the work.

## P ≠ NP is still open

None of these results settles P vs NP. Lance Fortnow, who called VP ≠ VNP "the most important computational complexity result of the year" on the Computational Complexity blog, notes that the algebraic-circuit result does not carry over directly to P vs NP, and writes that the question "remains far out of reach for man or machine." Anthropic and OpenAI also say their exponential time hypothesis results do not directly answer P vs NP.

The proofs were checked with the formal verification tool Lean. Humans still have to confirm that the Lean statements match the claims in the papers, and the VP ≠ VNP proofs had not been reviewed by independent experts when they were published. Aaronson says he treats proofs coming directly from the labs as correct "barring information to the contrary."

## The cryptography claim

In the same post, Aaronson wrote that he is "virtually certain, from multiple reliable sources," that AI labs are sitting on one or more "bombshells" in cryptography. He added that he is much less confident about what those results are and does not want to spread unverified rumors.

Aaronson says even a proof of P ≠ NP would not directly change everyday life; what matters more, in his view, is what AI capable of such work means for the economy and society.
