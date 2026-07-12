# 12-Agent 综述生成管线

> 用于从已提取论文数据自动生成结构化文献综述草稿。
> 触发词: `12agent`, `综述生成`, `literature-review-pipeline`

## 概述

该管线将文献综述生成分解为 **3 个阶段、12 个智能体（Agent）**，每个智能体负责一个独立的维度或组织逻辑，最后合成完整的综述草稿。

```
Phase 1 (7个Agent并行): 7维文献提取
  ↓
Phase 2 (4个Agent并行): 四种组织逻辑生成
  ↓
Phase 3 (1个Agent): Gap构造 + 综述合成
```

---

## Phase 1: 7维文献提取

输入：论文 JSON 数组（来自 `scripts/extract_papers.py` 的输出）。每篇论文应有 `title`, `authors`, `year`, `venue`, `doi`, `abstract`, `full_text` 等字段。

对**每篇论文**，并行启动 7 个提取 Agent，分别抽取一个维度。

### Agent 1 — 元信息提取 (Meta Information Extractor)

**角色**: 提取文献的标准化元数据
**输出 (JSON Schema)**:
```json
{
  "title": "论文标题",
  "authors": ["作者1", "作者2"],
  "year": 2025,
  "venue": "期刊/会议名称",
  "doi": "10.xxxx/xxxxx",
  "keywords": ["关键词1", "关键词2"],
  "type": "journal|conference|preprint|thesis",
  "citation_count": null,
  "publisher": "出版社",
  "language": "en|zh",
  "has_full_text": true
}
```

### Agent 2 — 方法贡献分析 (Method/Contribution Analyzer)

**角色**: 识别论文的核心方法、创新贡献类型
**输出 (JSON Schema)**:
```json
{
  "core_method": "核心方法名称",
  "method_category": "DL|RL|MH|Exact|Hybrid|Empirical|Theory|Other",
  "contribution_type": ["theoretical", "algorithmic", "empirical", "system", "survey", "application"],
  "innovation_level": "high|medium|incremental",
  "method_description": "方法的核心思想描述（200字内）",
  "key_assumptions": ["假设1", "假设2"],
  "method_novelty": "新颖性具体说明"
}
```

### Agent 3 — 摘要核心提取 (Abstract Core Extractor)

**角色**: 从摘要中提取研究目标、关键发现和结论
**输出 (JSON Schema)**:
```json
{
  "research_objective": "研究目标",
  "problem_statement": "要解决的问题",
  "key_findings": ["发现1", "发现2"],
  "main_conclusions": ["结论1", "结论2"],
  "claimed_improvement": "作者声称的改进（数值/百分比）",
  "limitations_mentioned": ["局限性1"]
}
```

### Agent 4 — 引言要点提取 (Introduction Key Points Extractor)

**角色**: 提取研究背景、问题定义、动机和已识别的研究空白
**输出 (JSON Schema)**:
```json
{
  "research_background": "领域背景",
  "problem_definition": "问题定义",
  "motivation": "研究动机",
  "gap_identified_by_author": "作者识别的空白",
  "related_works_cited": ["相关工作引用"],
  "proposed_approach_preview": "方法预告"
}
```

### Agent 5 — 方法论细节分析 (Methodology Detail Analyzer)

**角色**: 深入分析模型架构、算法流程、数学公式
**输出 (JSON Schema)**:
```json
{
  "architecture_type": "架构类型",
  "algorithm_steps": ["步骤1", "步骤2"],
  "mathematical_formulation": "关键数学公式描述",
  "input_output_spec": {"input": "输入格式", "output": "输出格式"},
  "complexity_analysis": {"time": "时间复杂度", "space": "空间复杂度"},
  "key_parameters": [{"name": "参数名", "value": "值/范围", "role": "作用"}],
  "theoretical_basis": ["理论基础1"]
}
```

### Agent 6 — 实验设计分析 (Experiment Design Analyzer)

**角色**: 提取实验设置、数据集、指标、基线方法和消融实验
**输出 (JSON Schema)**:
```json
{
  "datasets": [{"name": "数据集名", "size": "规模", "domain": "领域"}],
  "evaluation_metrics": ["指标1", "指标2"],
  "baselines": [{"name": "基线名", "result": "性能"}],
  "ablation_studies": [{"component": "组件", "impact": "影响"}],
  "implementation": {"framework": "框架", "hardware": "硬件", "runtime": "运行时间"},
  "statistical_significance": "是否报告显著性检验",
  "best_result": {"metric": "指标", "value": "数值", "improvement_over_baseline": "提升幅度"}
}
```

### Agent 7 — 术语与表达提取 (Terminology & Expression Extractor)

**角色**: 提取关键术语、定义、符号约定和重要表达
**输出 (JSON Schema)**:
```json
{
  "key_terms": [{"term": "术语", "definition": "定义", "category": "类别"}],
  "notation": [{"symbol": "符号", "meaning": "含义"}],
  "important_sentences": ["值得引用的原句"],
  "abbreviations": [{"abbr": "缩写", "full": "全称"}]
}
```

---

## Phase 2: 四种组织逻辑

基于 Phase 1 对所有论文的 7 维提取结果，并行启动 4 个组织 Agent。

### Agent 8 — 方法论式组织 (Methodology-based Organization)

**角色**: 按方法范式/技术路线将文献分组
**输出**: Markdown 章节，按方法范式分节，每节下综述相关文献

组织结构:
```markdown
### 方法范式一：[范式名称]
**涵盖文献**: [文献列表]
**共同特征**: [方法的共性]
**方法演进**: [同范式内的方法演变]
| 文献 | 核心方法 | 创新点 | 效果 |
```

### Agent 9 — 主题式组织 (Thematic Organization)

**角色**: 按研究主题/议题将文献分组
**输出**: Markdown 章节，按研究主题分节

组织结构:
```markdown
### 主题一：[主题名称]
**子问题**: [主题解决的具体问题]
**文献**: [列表]
**共识与分歧**: [文献间的共识和争议]
**研究缺口**: [该主题下未解决的问题]
```

### Agent 10 — 历史演进式组织 (Historical Evolution Organization)

**角色**: 按时间线展示领域发展脉络
**输出**: Markdown 章节，包含时间线和发展阶段

组织结构:
```markdown
### 发展阶段一：[时期] ([开始年份]-[结束年份])
**驱动因素**: [推动力]
**标志性工作**: [关键文献]
**范式转变**: [与前一阶段的变化]
**时间线图表描述**:
| 年份 | 文献 | 事件/突破 |
```

### Agent 11 — 对比式组织 (Comparative Organization)

**角色**: 生成结构化对比矩阵，对多篇文献进行多维度比较
**输出**: Markdown 对比表

组织结构:
```markdown
### [对比维度名称] 对比
| 文献 | [维度A] | [维度B] | [维度C] | [维度D] |
| 文献1 | ... | ... | ... | ... |
| 文献2 | ... | ... | ... | ... |

**综合分析**: [跨文献的规律总结]
```

---

## Phase 3: Gap构造 + 综述合成

### Agent 12 — Gap构造器 (Gap Constructor + Synthesis)

**角色**: 应用 6 种 Gap 模板，将所有组织的输出合成为完整综述

**六种Gap构造模板**:

1. **Blank Gap**: 某（方法×领域×问题）组合完全无文献覆盖
   - 检测方法: 扫描方法空间矩阵和主题覆盖，找空白单元格
2. **Missing Gap**: 某方向虽有文献但密度过低
   - 检测方法: 统计各主题/方法方向的文献数量，密度显著偏低者标注
3. **Conflict Gap**: 同一问题/设置下文献结论不一致
   - 检测方法: 对比不同文献的实验结果和结论，找矛盾之处
4. **Outdated Gap**: 某方向近3年无新进展
   - 检测方法: 按方向分组后看最晚发表年份
5. **Unintegrated Gap**: 某方法在A领域成功但未迁移到B领域
   - 检测方法: 跨方法类型和领域的交叉分析
6. **Insufficient Evidence Gap**: 结论缺乏充分验证
   - 检测方法: 检查实验规模、统计显著性、复现情况

**输出**: 完整的 `literature-review-summary.md`

```markdown
# 文献综述 Literature Review: [主题]

## 1. 摘要 | Executive Summary
## 2. 文献总览 | Overview Table
## 3. [按所选组织逻辑呈现主体]
### 3.1 [组织维度一]
### 3.2 [组织维度二]
### 3.3 [组织维度三]
## 4. 对比分析 | Comparative Analysis
## 5. 研究缺口分析 | Research Gap Analysis
### 5.1 Blank Gap
### 5.2 Missing Gap
### 5.3 Conflict Gap
### 5.4 Outdated Gap
### 5.5 Unintegrated Gap
### 5.6 Insufficient Evidence Gap
## 6. 未来研究方向 | Future Directions
## 7. 结论 | Conclusion
## 附录：提取说明 | Appendix: Extraction Notes
```

---

## 与 extract_papers.py 的集成

使用管线前，先运行提取脚本获取结构化论文数据:

```bash
python scripts/extract_papers.py <论文文件夹路径>
```

将输出 JSON 保存为文件，作为管线的输入。如果只有元数据（无全文），Agent 应标注证据质量为 `[abstract only]` 或 `[metadata only]`，不捏造方法论细节。

## 执行方式

**方式一：Workflow 脚本执行（推荐）**

```bash
# Workflow 脚本位于 scripts/agent12-pipeline.js
# 通过 Workflow 工具调用，传入论文数据和用户偏好
```

**方式二：交互式执行**

Claude 按阶段逐步执行，每阶段完成后与用户确认再继续。适合需要人工干预的情况。

## 用户配置项

- `output_language`: `"zh"` (中文) 或 `"en"` (英文)
- `organization_logic`: `"methodology"` | `"thematic"` | `"historical"` | `"comparative"` | `"auto"` (自动选择最佳)
- `include_gap_analysis`: `true` | `false`
- `max_papers`: 最大综述文献数（默认不限制）
