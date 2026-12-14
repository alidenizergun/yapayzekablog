---
ref: "2026-12-14-anthropic-claude-un-matematikte-acik-bir-soruyu-cozdugunu-soyluyor"
slug: "anthropic-says-claude-solved-an-open-math-problem"
title: "Anthropic says Claude solved an open math problem, with no peer review yet"
spot: "Anthropic says an internal Claude model has answered in the negative a decades-old \"invariant subspace problem\" in mathematics. The paper has not yet undergone peer review, and Terence Tao says he is reviewing the proof."
whyItMatters: "The ability of AI to produce original mathematical results and write them in formal notation marks a new stage in research. But the result remains a claim until independent experts verify it."
keyPoints:
  - "Anthropic says an internal Claude model answered the invariant subspace problem in the negative."
  - "The paper and Lean proof were uploaded on December 2, 2026, and there is no peer review."
  - "Terence Tao is reviewing the proof and calls the counterexample \"surprisingly simple.\""
byNumbers:
  - value: "December 2, 2026"
    label: "Date the paper and Lean proof were uploaded"
  - value: "November 14"
    label: "Date the proof was produced by the model"
---

Anthropic announced that an internal Claude model in its own lab has solved the invariant subspace problem, a basic open question in mathematics. The answer is "no." On December 2, 2026, the company uploaded a paper listing "Claude (Anthropic)" as the author, along with a Lean proof, to an official mathematics repository.

In finite dimensions, every matrix leaves behind a smaller subspace that it does not change. The question is whether this also holds for bounded operators on the infinite-dimensional Hilbert space. Claude's paper constructs an operator whose only closed invariant subspaces are the zero subspace and the entire space. The operator is defined as the limit of small finite-dimensional pieces. Per Enflo and Charles Read had found similar operators on Banach spaces decades ago, but the Hilbert space case had remained open.

According to the AI use statement in the paper, the proof was produced on November 14 by an internal research model running inside Claude Tag. Anthropic researchers read the argument and verified it, while Claude wrote the Lean formalization. The code is also checked by a second, independently written verifier. UCLA's Terence Tao told Quanta that the counterexample is "surprisingly simple" and that he is still reviewing the proof.

The work has not gone through peer review. There is no machine check confirming that the Lean statement matches the claim in the paper, and the places where the Lean route departs from the paper are listed in a separate file. Preprints by Enflo and Neville from 2023 had argued the opposite result for Hilbert spaces.
