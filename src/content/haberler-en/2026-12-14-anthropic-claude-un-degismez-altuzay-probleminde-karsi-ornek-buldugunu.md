---
ref: "2026-12-14-anthropic-claude-un-degismez-altuzay-probleminde-karsi-ornek-buldugunu"
slug: "anthropic-says-claude-found-a-counterexample-to-the"
title: "Anthropic says Claude found a counterexample to the invariant subspace problem"
spot: "Anthropic says an in-house Claude model solved the invariant subspace problem, one of mathematics' fundamental open questions, with a \"no\" answer. The paper has not yet been peer reviewed, and experts are examining the proof."
whyItMatters: "If verified, it would mean a decades-old problem has been closed with AI. For now, the result is not considered settled because the paper has not passed peer review."
keyPoints:
  - "According to Anthropic, a Claude model showed that the answer to the invariant subspace problem is \"no.\""
  - "The paper and a Lean proof were uploaded to a formal mathematics repository on December 2."
  - "The paper has not passed peer review; Terence Tao is still examining the proof."
byNumbers:
  - value: "November 14"
    label: "Date the proof was generated inside Claude Tag"
  - value: "December 2"
    label: "Date the paper and Lean proof were published"
---

Anthropic has announced that an in-house Claude model solved the invariant subspace problem, one of mathematics' fundamental open questions. The answer to the problem is "no." According to The Next Web, the paper was published with "Claude (Anthropic)" listed as the author.

Anthropic uploaded the paper and a Lean proof to a formal mathematics repository on December 2. According to the paper's AI use disclosure, the proof was generated inside Claude Tag on November 14. Anthropic researchers checked the argument, while Claude wrote the Lean formalization.

The counterexample the paper proposes is an operator defined on the ℓ² Hilbert space. The operator's only closed invariant subspaces are the zero subspace and the whole space. The operator is constructed as the limit of small finite-dimensional pieces. Per Enflo and Charles Read had previously found similar operators on Banach spaces; the Hilbert space case had remained open.

## Verification ongoing

The paper has not passed peer review. Lean is checking the logical steps, and a second independent checker is also working. However, there is no automated tool to confirm that the statement in Lean matches the paper exactly; points where the two diverge are listed in a separate file. Enflo and Neville's 2023 preprints claimed the opposite for Hilbert space.

UCLA's Terence Tao told Quanta that the counterexample was "surprisingly simple" and that he is still reviewing the proof. The proof's brevity makes it easier for experts to read.
