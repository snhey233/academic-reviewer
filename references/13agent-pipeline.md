# 13-Agent Deep Research 管线（研究空白挖掘）

> 用于对已下载文献集进行系统性研究空白挖掘。
> 触发词: `13agent`, `deep-research`, `Gap挖掘`, `研究空白`

## 概述

该管线将研究空白挖掘分解为 **3 个阶段、13 个智能体**:

```
Phase 1 (6个Agent): S1-S6 功能链对比分析
  ↓
Phase 2 (5个Agent): 方法空间矩阵构建
  ↓
Phase 3 (2个Agent): Gap检测 + 报告合成
```

---

## Phase 1: S1-S6 功能链对比分析

将每篇文献的方法论分解为 **6 个功能环节**，对每个环节进行独立分析。每篇论文经过 6 个 Agen 的串行分析（可并行处理多篇论文）。

### Agent 1 — S1: 数据获取分析 (Data Acquisition)

**角色**: 分析文献的数据采集策略
**输出 (JSON Schema)**:
```json
{
  "function_step": "S1_Data_Acquisition",
  "data_sources": [{"type": "real_world|simulation|benchmark|synthetic", "name": "来源名称"}],
  "data_scale": "数据规模描述",
  "collection_method": "采集方法描述",
  "data_characteristics": ["特征1", "特征2"],
  "domain": "应用领域",
  "limitations": ["数据局限性"],
  "reproducibility": "数据可复现性评估"
}
```

### Agent 2 — S2: 预处理分析 (Preprocessing)

**角色**: 分析数据预处理和清洗方法
**输出 (JSON Schema)**:
```json
{
  "function_step": "S2_Preprocessing",
  "cleaning_methods": ["去噪方法1", "去噪方法2"],
  "normalization": "归一化/标准化方法",
  "augmentation": ["数据增强方法"],
  "sampling": "采样策略",
  "feature_selection": "特征选择方法",
  "tools_used": ["使用的工具/库"],
  "limitations": ["预处理局限性"]
}
```

### Agent 3 — S3: 特征工程分析 (Feature Engineering)

**角色**: 分析特征提取和表示学习方法
**输出 (JSON Schema)**:
```json
{
  "function_step": "S3_Feature_Engineering",
  "feature_extraction_method": "特征提取方法",
  "representation_type": "表示形式（向量/图/序列等）",
  "embedding_approach": "嵌入方法",
  "dimensionality": "特征维度",
  "handcrafted_features": ["手工特征列表"],
  "learned_features": "学习特征描述",
  "fusion_strategy": "特征融合策略（如有）",
  "limitations": ["特征工程局限性"]
}
```

### Agent 4 — S4: 模型构建分析 (Model Building)

**角色**: 分析核心模型架构和算法设计
**输出 (JSON Schema)**:
```json
{
  "function_step": "S4_Model_Building",
  "model_paradigm": "DL|RL|MH|Exact|Hybrid|Statistical|Other",
  "architecture": "架构描述",
  "theoretical_foundation": "理论基础",
  "key_novelty": "模型层面创新点",
  "model_complexity": "模型复杂度分析",
  "scalability": "可扩展性评估",
  "assumptions": ["模型假设"],
  "limitations": ["模型局限性"]
}
```

### Agent 5 — S5: 训练优化分析 (Training & Optimization)

**角色**: 分析训练策略、损失函数和优化方法
**输出 (JSON Schema)**:
```json
{
  "function_step": "S5_Training_Optimization",
  "loss_function": "损失函数描述",
  "optimizer": "优化器",
  "learning_rate_schedule": "学习率策略",
  "training_strategy": ["训练策略（早停/正则化等）"],
  "hyperparameter_tuning": "超参调优方法",
  "convergence": "收敛性分析",
  "computational_cost": "训练计算成本",
  "limitations": ["训练优化局限性"]
}
```

### Agent 6 — S6: 评估部署分析 (Evaluation & Deployment)

**角色**: 分析评估方法、验证策略和部署情况
**输出 (JSON Schema)**:
```json
{
  "function_step": "S6_Evaluation_Deployment",
  "evaluation_protocol": "评估协议（交叉验证/留出法等）",
  "primary_metrics": ["主要指标"],
  "secondary_metrics": ["次要指标"],
  "baseline_comparison": [{"baseline": "基线名", "result": "结果"}],
  "ablation_analysis": [{"component": "组件", "contribution": "贡献"}],
  "statistical_tests": "统计检验方法",
  "deployment_status": "部署状态（实验/原型/生产）",
  "real_world_validation": "真实世界验证情况",
  "limitations": ["评估部署局限性"]
}
```

---

## Phase 2: 方法空间矩阵构建

基于 Phase 1 的 S1-S6 分析结果，构建 **方法范式 × 应用领域** 的二维矩阵。

### Agent 7 — RL方法调查 (Reinforcement Learning Methods)

**角色**: 汇总所有文献中使用的强化学习方法
**输出 (JSON Schema)**:
```json
{
  "paradigm": "RL",
  "methods_found": [
    {"name": "方法名", "variants": ["变体"], "papers": ["文献引用"], "domains": ["应用领域"]}
  ],
  "method_diversity": "high|medium|low",
  "maturity_level": "成熟度评估",
  "trending_directions": ["热门方向"],
  "coverage_gaps": ["覆盖盲区"]
}
```

### Agent 8 — DL方法调查 (Deep Learning Methods)

**角色**: 汇总所有文献中使用的深度学习方法
**输出 (JSON Schema)**:
```json
{
  "paradigm": "DL",
  "methods_found": [
    {"name": "方法名", "variants": ["变体"], "papers": ["文献引用"], "domains": ["应用领域"]}
  ],
  "architectures": ["CNN", "RNN", "Transformer", "GNN", "AE", "GAN", "Diffusion", "Other"],
  "method_diversity": "high|medium|low",
  "maturity_level": "成熟度评估",
  "trending_directions": ["热门方向"],
  "coverage_gaps": ["覆盖盲区"]
}
```

### Agent 9 — MH方法调查 (Metaheuristic Methods)

**角色**: 汇总所有文献中使用的元启发式方法
**输出 (JSON Schema)**:
```json
{
  "paradigm": "MH",
  "methods_found": [
    {"name": "方法名", "variants": ["变体"], "papers": ["文献引用"], "domains": ["应用领域"]}
  ],
  "algorithm_types": ["GA", "PSO", "DE", "ACO", "SA", "TS", "ABC", "HS", "Other"],
  "method_diversity": "high|medium|low",
  "maturity_level": "成熟度评估",
  "trending_directions": ["热门方向"],
  "coverage_gaps": ["覆盖盲区"]
}
```

### Agent 10 — 精确方法及其他调查 (Exact & Other Methods)

**角色**: 汇总精确方法（数学规划、运筹学等）和其他未覆盖的方法范式
**输出 (JSON Schema)**:
```json
{
  "paradigm": "Exact|Other",
  "methods_found": [
    {"name": "方法名", "papers": ["文献引用"], "domains": ["应用领域"]}
  ],
  "technique_types": ["LP", "MILP", "CP", "DP", "MPC", "Bayesian", "Statistical", "Other"],
  "method_diversity": "high|medium|low",
  "maturity_level": "成熟度评估",
  "trending_directions": ["热门方向"],
  "coverage_gaps": ["覆盖盲区"]
}
```

### Agent 11 — 领域覆盖分析 (Domain Coverage Synthesizer)

**角色**: 整合 Agent 7-10 的结果，构建完整的方法空间矩阵
**输出**: 方法空间矩阵 + 跨范式覆盖分析

**方法空间矩阵**:
```
                领域A  领域B  领域C  领域D  领域E
RL              ████   ██     █     █████  ░░░░
DL              █████  ████   ███   ████   ██
MH              ██     █████  ██    █      ░░░░
Exact           █████  ██     ████  ██     ███
Hybrid          █      ██     █     ███    ░░░░
Statistical     ███    ░░░░   ██    █      ██

███ = 多篇文献覆盖  ██ = 中等覆盖  █ = 少量覆盖  ░░ = 无覆盖
```

---

## Phase 3: Gap检测 + 报告合成

### Agent 12 — 五种Gap检测器 (5-Type Gap Detector)

**角色**: 基于方法空间矩阵和 S1-S6 分析结果，系统检测五类研究空白
**输出 (JSON Schema)**:
```json
{
  "gaps": [
    {
      "gap_type": "Blank|Missing|Conflict|Outdated|Unintegrated",
      "paradigm": "RL|DL|MH|Exact|Hybrid",
      "domain": "应用领域",
      "confidence": "high|medium|low",
      "evidence": ["证据1", "证据2"],
      "supporting_papers": ["支撑文献"],
      "description": "空白描述",
      "potential_significance": "填补此空白的潜在价值"
    }
  ]
}
```

**五种Gap检测逻辑**:

1. **Blank Gap** — 方法空间矩阵中某（范式×领域）单元格无文献
   - 条件: 覆盖率 = 0，且相邻单元格有覆盖
2. **Missing Gap** — 某单元格文献密度显著偏低
   - 条件: 文献数 ≤ 2，且相邻单元格平均密度 ≥ 5
3. **Conflict Gap** — 同一单元格内文献结论矛盾
   - 条件: 同（范式×领域）下，文献在关键指标或结论上存在直接矛盾
4. **Outdated Gap** — 某方向近3年无新进展
   - 条件: 该方向最新文献 ≤ 当前年份-3
5. **Unintegrated Gap** — 某范式在A领域成功但未用于B领域
   - 条件: 范式在A领域有≥3篇成功应用，在B领域为0

### Agent 13 — Gap报告合成器 (Gap Report Synthesizer)

**角色**: 将所有分析结果合成为最终的研究空白挖掘报告
**输出**: 完整的 `research-gap-analysis.md`

```markdown
# 研究空白挖掘报告 Research Gap Analysis

## 1. 摘要 | Executive Summary
## 2. 方法空间总览 | Method Space Overview
   - 方法空间矩阵
   - 各范式覆盖统计
   - 各领域覆盖统计
## 3. S1-S6 功能链分析 | Function Chain Analysis
   - 各功能环节的方法分布
   - 薄弱环节识别
   - 功能链完整性评估
## 4. 研究空白详析 | Research Gap Detailed Analysis
### 4.1 Blank Gaps
   - 列表 + 证据链 + 置信度 + 推荐方向
### 4.2 Missing Gaps
   - 列表 + 证据链 + 置信度 + 推荐方向
### 4.3 Conflict Gaps
   - 矛盾详情 + 可能的解释 + 验证建议
### 4.4 Outdated Gaps
   - 过时方向列表 + 复兴可能性评估
### 4.5 Unintegrated Gaps
   - 跨领域迁移机会 + 可行性评估
## 5. 推荐研究方向 | Recommended Research Directions
   - 按优先级排序
   - 每个方向含: 研究问题 + 方法建议 + 预期贡献 + 难度评估
## 6. 证据质量说明 | Evidence Quality Notes
```

---

## 执行方式

**方式一：Workflow 脚本执行（推荐）**

```bash
# Workflow 脚本位于 scripts/agent13-pipeline.js
# 通过 Workflow 工具调用，传入论文数据和配置
```

**方式二：交互式执行**

Claude 按阶段逐步执行，每阶段完成后展示中间结果供用户审核。

## 与 extract_papers.py 的集成

```bash
python scripts/extract_papers.py <论文文件夹路径>
```

上述命令的输出 JSON 作为本管线的输入。对于无全文的文献，标注 `[abstract only]` 并仅基于摘要进行分析。

## 用户配置项

- `output_language`: `"zh"` (中文) 或 `"en"` (英文)
- `gap_types`: 要检测的空白类型列表，默认全选
- `min_confidence`: 报告包含的最低置信度 (`high` / `medium` / `low`)
- `dimensions`: 自定义方法范式列表和领域列表（覆盖默认值）
