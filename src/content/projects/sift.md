---
name: "SIFT"
tagline: "An AI code audit tool that tries to disprove its own findings."
kind: open-source
status: building
order: 4
tech: ["Go", "CLI", "AI agents"]
links:
  - label: "github.com/olddognewflex/sift"
    url: "https://github.com/olddognewflex/sift"
related: ["tkt", "ai-native-software-development"]
writingTags: ["ai-agents", "responsible-ai"]
---

## What it is

Run `sift audit .` in a Git repository and a team of AI agents reviews a
read-only snapshot of the code. One looks at architecture, another at
correctness. A separate agent called Pruv takes each finding and looks for
evidence that the reviewer got it wrong.

## Why it exists

Say a reviewer flags a function because it'll crash on an empty list. Fair
enough. Can an empty list actually get there? If every caller checks first,
I'd like to know that before I spend an afternoon fixing it.

That's the part of a code review I want help with. SIFT traces the path through
the code, checks for safeguards, and keeps confirmed bugs separate from risks
that still need investigation.

## Current state

I'm building it in Go. You can already export confirmed findings to Markdown
or turn them into TKT tickets. Once you've made a fix, `sift verify` checks
the finding again against the updated code.
