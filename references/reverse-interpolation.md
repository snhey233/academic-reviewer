# Reverse Literature Interpolation

Use this reference when the user has a research framework, outline, abstract, title, or research
question and needs supporting literature.

## Input Analysis

Classify the input:

- Framework or outline: section headings and chapter-like structure.
- Abstract: objective, method, result, conclusion in paragraph form.
- Research question: explicit question or objective statement.
- Title only: too short; ask follow-up questions before searching.

## Dimension Extraction

Extract 3-6 literature-support dimensions:

| Type | Need |
|---|---|
| Theoretical basis | Foundational theories, definitions, concept origin |
| Current status | Recent progress from the last 3-5 years |
| Methodology | Method, model, algorithm, experiment design |
| Comparison | Competing views, methods, or mechanisms |
| Application scenario | Domain-specific evidence |
| Influencing factors | Empirical factor studies and relationships |

For each dimension, generate Chinese and English queries and assign priority.

## Search and Collection

For every confirmed dimension:

1. Search available databases/tools.
2. If CNKI/GS/WoS skills are unavailable, use accessible web search/fetch and mark the limitation.
3. Deduplicate by DOI first, then normalized exact title.
4. Prefer records with full text, DOI, abstract, and stable URL.
5. Try to obtain PDFs only through available legal/open links, user-provided files, or configured download tools.

## Output

Write `literature-interpolation-result.md`:

```markdown
# 文献逆向插补结果

**输入类型**:
**原始输入摘要**:
**维度数**:
**文献总数**:
**PDF 获取数**:
**链接数**:
**仅元数据数**:

## 维度总览

| # | 维度 | 类型 | 中文搜索词 | 英文搜索词 | 文献数 |

## 维度 1: <name>

| # | 标题 | 作者 | 年份 | 来源 | 状态 | 获取 |

**维度综述**:

## 证据质量与限制
```

## Short Input Handling

If the user only gives a title or phrase, ask:

1. What application scenario or discipline is this study about?
2. Which methods, theories, or data are involved?
3. What kind of output is expected: model, framework, empirical analysis, system, or review?
