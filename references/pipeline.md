# End-to-End Academic Workflow

Use this reference for `auto-pipeline` and `interactive-pipeline`.

## Pipeline

1. Topic discovery
   - Auto mode: follow `topic-discovery.md` without confirmation stops.
   - Interactive mode: pause after hotspot scan, dimension planning, literature list, and gap ranking.
   - Output: `research-direction-report.md`.
2. Reverse literature interpolation
   - Extract research questions, topic suggestions, keywords, and dimensions from `research-direction-report.md`.
   - Follow `reverse-interpolation.md`.
   - Output: `literature-interpolation-result.md` and any paper files/links found.
3. Literature review
   - If PDFs/text files exist, follow `literature-review.md`.
   - If only links/metadata exist, write a metadata-aware review and mark evidence quality.
   - Output: `literature-review-summary.md`.
4. Workflow summary
   - Write `academic-workflow-report.md` with phase results, blockers, outputs, and next actions.

## State Tracking

For long workflows, maintain `.academic-workflow-state.json`:

```json
{
  "mode": "auto-pipeline",
  "phase": "phase_2",
  "research_area": "...",
  "outputs": {
    "phase1_report": "research-direction-report.md",
    "phase2_report": "literature-interpolation-result.md",
    "phase3_report": "literature-review-summary.md"
  },
  "blockers": []
}
```

If resuming, inspect the state file and existing outputs before repeating work.

## Failure Handling

| Failure | Continue by |
|---|---|
| Topic discovery yields weak directions | Ask the user for field, method, data, and desired contribution; then retry dimension planning |
| Search tools unavailable | Use web search/fetch where allowed, user-provided papers, DOI/title searches, and manual follow-up notes |
| Too few papers | Continue with evidence-quality warnings and propose additional search terms |
| No full text | Write abstract/metadata-limited synthesis and label it clearly |
| Literature review cannot be generated | Produce a structured evidence inventory and list missing inputs |
