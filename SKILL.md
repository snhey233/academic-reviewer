---
name: academic-reviewer
description: 学术研究全流程工作套件，覆盖选题发现、研究方向生成、文献反向补插（Reverse Literature Interpolation）、文献综述写作。用于选题、找研究空白、根据框架补文献、分析论文文件夹、生成中英对照文献综述、全流程学术研究。触发词：academic-reviewer、学术评审、选题、研究方向、research gap、文献补插、文献综述、literature review、全流程、学术工作流、论文分析、研究空白、课题发现。
---

# ReviewCraft — 学术研究全流程工作套件

Use this skill as a single integrated academic workflow. It combines the former modules
`academic-workflow`, `research-direction-auto`, `research-direction-discovery`,
`reverse-literature-interpolation`, and `literature-review-v2`.

本 skill 专注于 **综述相关核心工作**：选题发现、文献分析与结构化提取、综述生成、Gap 挖掘。文献的**搜索与下载**委托给 `/academic-finder` skill。

## 目录结构

```
academic-reviewer/
├── SKILL.md                     # 任务目标、执行步骤、判断规则和输出格式
├── settings.json                # 服务、权限和浏览器调试端口
├── .gitignore
│
├── references/                  # 参考文档（按 mode 按需读取）
│   ├── pipeline.md              #   全流程编排
│   ├── topic-discovery.md       #   选题发现
│   ├── reverse-interpolation.md #   文献补插（委托 academic-finder 搜索）
│   ├── literature-review.md     #   文献综述（从本地论文文件夹）
│   ├── 12agent-pipeline.md      #   12-Agent 管线参考
│   ├── 13agent-pipeline.md      #   13-Agent 管线参考
│   │
│   ├── corpus/                  # 领域知识语料库
│   │   ├── README.md
│   │   ├── method-paradigms.md  #   方法范式定义
│   │   ├── domain-taxonomy.md   #   领域分类体系
│   │   ├── gap-templates.md     #   Gap 模板定义
│   │   └── evidence-levels.md   #   证据质量分级
│   │
│   ├── templates/               # 输出模板
│   │   ├── literature-review-template.md
│   │   ├── gap-analysis-template.md
│   │   ├── topic-discovery-template.md
│   │   └── interpolation-template.md
│   │
│   └── examples/                # 示例输出
│       └── README.md
│
└── scripts/                     # 执行解析、提取与格式转换
    ├── extract_papers.py        #   PDF 本地提取
    ├── agent12-pipeline.js      #   12-Agent 综述生成 Workflow
    └── agent13-pipeline.js      #   13-Agent Gap 挖掘 Workflow
```

## Operating Modes

Pick the narrowest mode that matches the user request:

| User intent | Mode | Read next |
|---|---|---|
| Wants the whole workflow from field to review | `auto-pipeline` or `interactive-pipeline` | `references/pipeline.md` |
| Wants research topics or research gaps | `direction-auto` or `direction-discovery` | `references/topic-discovery.md` |
| Has a framework/abstract and needs supporting literature | `interpolation` | `references/reverse-interpolation.md` |
| Has a folder of papers and needs a literature review | `review` | `references/literature-review.md` |
| Has extracted papers and wants a structured literature review draft | `12agent` | `references/12agent-pipeline.md` |
| Has extracted papers and wants research gap mining | `13agent` or `deep-research` | `references/13agent-pipeline.md` |

Accepted aliases:

- `auto-pipeline`, `全流程`, `一键工作流`
- `interactive-pipeline`, `交互式全流程`
- `direction-auto`, `选题-auto`, `自动选题`
- `direction-discovery`, `选题-interactive`, `交互选题`
- `interpolation`, `插补`, `文献插补`
- `review`, `综述`, `文献综述`
- `12agent`, `综述生成`, `literature-review-pipeline`
- `13agent`, `deep-research`, `Gap挖掘`, `研究空白`

If no mode is specified, infer it from the user's materials. If still ambiguous, present the
six choices above and ask the user to choose.

## Built-in Pipeline Capabilities

本 skill 已内置以下两条管线，不依赖外部 skill。均可通过 Workflow 脚本自动执行或交互式逐步执行。

### 12-Agent 综述生成管线

用于从已提取论文数据自动生成结构化综述草稿。详情见 `references/12agent-pipeline.md`，Workflow 脚本位于 `scripts/agent12-pipeline.js`。

**三个阶段:**
- **Phase 1 (7 Agents)**: 7维文献提取 — 元信息 / 方法贡献 / 摘要核心 / 引言要点 / 方法论细节 / 实验设计 / 术语与表达
- **Phase 2 (4 Agents)**: 四种组织逻辑 — 方法论式 / 主题式 / 历史演进式 / 对比式（可自动选择最佳）
- **Phase 3 (1 Agent)**: Gap构造 + 综述合成 — 六种Gap模板 (Blank / Missing / Conflict / Outdated / Unintegrated / Insufficient Evidence)

**触发**: `12agent` 模式或 `/academic-reviewer 12agent`
**执行**: `Workflow({scriptPath: "scripts/agent12-pipeline.js", args: {papers, language, organization_logic}})`

### 13-Agent Deep Research 管线

用于对已下载文献集进行系统性研究空白挖掘。详情见 `references/13agent-pipeline.md`，Workflow 脚本位于 `scripts/agent13-pipeline.js`。

**三个阶段:**
- **Phase 1 (6 Agents)**: S1-S6功能链对比分析 — 数据获取 → 预处理 → 特征工程 → 模型构建 → 训练优化 → 评估部署
- **Phase 2 (5 Agents)**: 方法空间矩阵 — RL / DL / MH / Exact / Hybrid 五范式 × 多领域交叉分析
- **Phase 3 (2 Agents)**: 五种Gap检测 (Blank / Missing / Conflict / Outdated / Unintegrated) + 报告合成

**触发**: `13agent` / `deep-research` 模式或 `/academic-reviewer 13agent`
**执行**: `Workflow({scriptPath: "scripts/agent13-pipeline.js", args: {papers, language}})`

## 外部 skill 调用

文献的搜索与下载不由本 skill 直接执行，而是委托给专门的 skill：

| 需求 | 调用目标 | 说明 |
|------|---------|------|
| 文献搜索与 PDF 下载 | `/academic-finder` | 支持 Springer / IEEE / CNKI / Sci-Hub 等 11 个数据库 |
| 用户已有 PDF 文件夹 | 本 skill `review` 模式 | 通过 `extract_papers.py` 本地提取 |

**委托规则**:
- 在 `interpolation`（文献补插）模式下，搜索维度确定后，调用 `/academic-finder` 执行实际搜索
- 在 `direction-auto` / `direction-discovery`（选题）模式下，如需补充文献，同样委托 `/academic-finder`
- 如果 `/academic-finder` 不可用，使用 web search/fetch 作为备选
- 所有搜索结果的证据质量必须标注

## Capability Boundaries

This integrated skill is self-contained for:
- Workflow orchestration
- Topic discovery and gap-analysis
- Reverse literature interpolation planning
- Literature review writing from existing papers
- 12-Agent structured review generation (via Workflow)
- 13-Agent gap mining (via Workflow)
- Local PDF extraction (`scripts/extract_papers.py`)

It does **not** include:
- Browser/database automation for CNKI, Google Scholar, or Web of Science
- PDF downloading from external databases
- Academic search engine access

These are delegated to `/academic-finder` when available.

## Common Workflow Rules

Always:

- Save substantial outputs as Markdown files in the working directory unless the user requests another format.
- Mark evidence quality for every claim: full text, abstract only, metadata only, web search snippet, or user-provided.
- Follow the evidence level definitions in `references/corpus/evidence-levels.md`.
- Distinguish generated analysis from extracted facts.
- Keep Chinese and English terminology side by side for headings and important research concepts.
- Continue with partial results when one database, paper, or download path fails.
- Summarize blockers explicitly instead of silently skipping them.
- Use templates from `references/templates/` for output formatting.

Never:

- Claim CNKI/Google Scholar/WoS was searched unless a real tool or browser action actually performed it.
- Claim a PDF was downloaded unless a file exists.
- Infer detailed methodology or numerical findings from title-only metadata.
- Treat publisher HTML saved as `.pdf` as full text unless `extract_papers.py` actually extracts body text.
- Fabricate search results, citation counts, abstracts, methods, findings, or downloaded PDFs.

## Local Paper Extraction

For `review` mode, run:

```bash
python scripts/extract_papers.py <folder_path>
```

The script supports:

- `pdf_real`: real PDF with `%PDF` header.
- `pdf_html`: HTML page saved with `.pdf` extension.
- `metadata_text`: `KEY=VALUE` metadata text.
- `plain_text`: plain text paper or extracted text.
- `unsupported`: skipped with warning.

Use the JSON output as the evidence base for the review. If `pdftotext` is unavailable, the
script falls back to PyMuPDF when installed.

## Output Files

Use these canonical filenames:

| Output | Filename |
|--------|----------|
| Topic discovery | `research-direction-report.md` |
| Reverse literature interpolation | `literature-interpolation-result.md` |
| Literature review (from folder) | `literature-review-summary.md` |
| 12-Agent pipeline output | `literature-review-summary.md` |
| 13-Agent pipeline output | `research-gap-analysis.md` |
| End-to-end workflow summary | `academic-workflow-report.md` |
| Optional state file | `.academic-workflow-state.json` |

## Reference Loading

Read only the reference file needed for the selected mode:

- Full pipeline: `references/pipeline.md`
- Topic discovery: `references/topic-discovery.md`
- Reverse interpolation: `references/reverse-interpolation.md`
- Literature review from papers: `references/literature-review.md`
- 12-Agent pipeline: `references/12agent-pipeline.md`
- 13-Agent pipeline: `references/13agent-pipeline.md`
- Corpus (method/domain/gap definitions): referenced by the pipelines as needed, from `references/corpus/`
- Templates: `references/templates/` for output formatting

If the task crosses modes, read the files in execution order.
