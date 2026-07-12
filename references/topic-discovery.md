# Topic Discovery

Use this reference for `direction-auto`, `direction-discovery`, and the first phase of a pipeline.

## Inputs

The user may provide:

- Broad field, such as `情感计算`.
- Specific technical direction, such as `基于深度强化学习的炼油调度优化`.
- Existing research basis, such as method + domain + data.

If the input is too short or underspecified, ask for application scenario, method/technology,
expected output, and available data.

## Workflow

1. Hotspot scan
   - Search for recent surveys, reviews, hot topics, challenges, opportunities, and future directions.
   - Prefer 2024-2026 sources when current research fronts matter.
   - Record source title, year, venue/source, and relevance.
2. Dimension planning
   - Split the field into 3-5 dimensions.
   - For each dimension, create Chinese and English search terms.
   - Classify dimension type: theoretical basis, method/technology, application scenario, frontier direction.
3. Literature landscape
   - Search each dimension with available tools.
   - If CNKI/GS/WoS automation is unavailable, use web search/fetch and record that specialized databases were not directly searched.
   - Extract title, authors, year, venue, source, URL/DOI, and evidence quality.
4. Analysis
   - Build research progress timeline.
   - Compare domestic and international research only when sources support the comparison.
   - Cluster hotspots into 3-5 themes.
   - Identify method evolution.
5. Gap discovery
   - Scan for methodological gaps, application gaps, theory-integration gaps, validation gaps, and timeliness gaps.
   - Verify top candidate gaps with recent searches when possible.
6. Research questions and topics
   - Convert the best gaps into research questions.
   - Generate 2-4 thesis or paper topics per research question.
   - Include research idea, core method, expected contribution, difficulty, and possible venues.

## Auto vs Interactive

Auto mode:

- Proceed without confirmation after each phase.
- Show concise progress updates.
- Choose top dimensions and gaps automatically.

Interactive mode:

- Pause after hotspot scan, dimension planning, literature list, and gap ranking.
- Ask the user what to add/remove/change before continuing.

## Output

Write `research-direction-report.md`:

```markdown
# 研究方向发现报告：<field>

## 一、前沿热点扫描
## 二、维度拆解与检索策略
## 三、文献全景
## 四、综合分析
## 五、研究缺口
## 六、研究问题与选题建议
## 七、证据质量与限制
```
