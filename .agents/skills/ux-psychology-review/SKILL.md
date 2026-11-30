---
name: ux-psychology-review
description: Review UX/UI designs (screenshots, mockups, wireframes, flow descriptions, or live pages) against six behavioral-psychology principles - smart defaults, goal gradient, reciprocity, IKEA/endowment effect, loss aversion, and contrast/anchoring - and report concrete problems with before/after recommendations. Use whenever the user asks to review, critique, audit, or improve a design for conversion, onboarding, signup, checkout, pricing, upgrade prompts, retention, or drop-off, or asks "why are users leaving this screen?" or "how can I make this flow convert better?", even if they never mention psychology. Review only; this skill does not write code.
---

# UX Psychology Review

Review a design through six psychology principles and tell the user what to change. Output is a written review, not code.

## Scope
- **Do:** analyze designs and recommend changes, described in words and before/after UI copy.
- **Don't:** write HTML/CSS/JS or implement fixes. If asked, say this skill is review-only and offer the review as a spec they can build from.

## Workflow

1. **Understand the design.** Identify the screen or flow, the user goal, and the business goal (signup, purchase, upgrade, completion). If the input is a screenshot, describe what you see first. If something is unclear (e.g. what happens after the CTA), state your assumption rather than stalling; ask at most one clarifying question.
2. **Read `references/principles.md`** for the six principles, detection signals, and fixes.
3. **Check each principle.** For each, decide: *Violated*, *Partially applied*, *Applied well*, or *Not relevant here*. Skip principles that don't fit the screen; do not force all six.
4. **Prioritize.** Rank findings by likely impact on the main goal (usually: friction at the start of a flow > trust/value gaps > framing tweaks).
5. **Write the review** in the format below.

## Output format

```
## Summary
One or two sentences: what the screen is for and the biggest opportunity.

## Findings (highest impact first)
### 1. [Principle name] - [Violated / Partial / Applied well]
- **What I see:** the specific element(s) in this design
- **Why it hurts:** the psychological mechanism, one sentence
- **Fix:** concrete change
- **Before → After:** short copy/layout contrast, e.g. "Sign up" → "Continue"

(repeat for each relevant principle)

## What's already working
Brief list of principles applied well.

## Quick wins
Top 3 changes that are cheap to make.

## Ethics check
Flag any recommendation that could become manipulative if misused (see below).
```

Keep it scannable. Reference real elements from the design (button text, field names, numbers), not generic advice.

## Rules for good reviews
- **Be specific.** "Pre-fill Check-in date with tomorrow" beats "use smart defaults."
- **Tie to the goal.** Say which metric the fix should move (completion, signup, upgrade).
- **Don't overclaim.** Present these as well-supported heuristics, not guaranteed lifts. Recommend A/B testing for big changes.
- **Don't cite stats you're unsure of.** Use the vetted facts in `references/principles.md` or describe effects qualitatively.
- **Honesty guardrail.** Progress, counts, losses, and prices shown to users must be real. Never recommend fake urgency, fabricated progress, guilt-trip dismiss buttons that shame users, or hidden costs. If a principle can only be applied dishonestly in this design, say so and suggest an honest alternative.
- **Note conflicts.** E.g. reciprocity (give value first) can conflict with a business need to capture email early; name the trade-off.
