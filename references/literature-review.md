# Literature Review From Papers

Use this reference when the user provides a folder of papers or asks for a literature review.

## Local Extraction

Run the bundled script:

```bash
python scripts/extract_papers.py <folder_path>
```

Review the JSON output. Remove unsupported or non-paper files before synthesis.

Classification meanings:

| Classification | Meaning |
|---|---|
| `pdf_real` | Genuine PDF; full text extraction attempted |
| `pdf_html` | Publisher page saved as `.pdf`; usually metadata/abstract only |
| `metadata_text` | Key-value metadata text |
| `plain_text` | Plain text or pre-extracted text |
| `unsupported` | Skip with warning |

## Completeness Assessment

For each paper, note:

- Title
- Authors
- Year
- Venue
- DOI/URL
- Abstract
- Full text availability
- Extraction method
- Extraction error, if any

Evidence labels:

- `[full text]`
- `[abstract only]`
- `[metadata only]`
- `[online enhanced]`
- `[failed extraction]`

## Optional Online Enhancement

Only when tools/network are available:

1. DOI lookup via `https://doi.org/<DOI>`.
2. Title + first author search.
3. Publisher page fetch.
4. Recent research search for 2025-2026 context.

Do not invent missing abstracts or methods. If enhancement fails, continue with extracted data.

## Synthesis Structure

Write `literature-review-summary.md`:

```markdown
# 文献综述 Literature Review: <topic>

## 1. 摘要 | Executive Summary
## 2. 文献总览 | Overview Table
## 3. 各文献详细摘要 | Individual Paper Summaries
## 4. 主题分析 | Thematic Analysis
## 5. 研究缺口 | Research Gaps
## 6. 最新研究动态 | Latest Research Context
## 7. 未来研究方向 | Future Research Directions
## 8. 结论 | Conclusion
## 附录：数据提取说明 | Appendix: Extraction Notes
```

Guidelines:

- Base factual claims on extracted or fetched content.
- Note when a summary is based only on an abstract.
- Use short-name citation style, such as `Li et al. (2025)`.
- Connect papers to each other explicitly where evidence supports it.
- Provide Chinese headings with English equivalents.
