export const meta = {
  name: '13agent-deep-research',
  description: '13-Agent research gap mining pipeline with S1-S6 function chain analysis and method space matrix',
  phases: [
    { title: 'Analyze', detail: 'S1-S6 function chain analysis per paper' },
    { title: 'Matrix', detail: 'Method space matrix construction across paradigms' },
    { title: 'Detect', detail: '5-type gap detection and final report synthesis' },
  ],
}

// ── JSON Schemas ──

const S1_SCHEMA = {
  type: 'object',
  properties: {
    function_step: { type: 'string' },
    data_sources: { type: 'array', items: { type: 'object', properties: { type: { type: 'string' }, name: { type: 'string' } } } },
    data_scale: { type: ['string', 'null'] },
    collection_method: { type: ['string', 'null'] },
    data_characteristics: { type: 'array', items: { type: 'string' } },
    domain: { type: 'string' },
    limitations: { type: 'array', items: { type: 'string' } },
    reproducibility: { type: ['string', 'null'] },
  },
  required: ['function_step', 'data_sources', 'domain'],
}

const S2_SCHEMA = {
  type: 'object',
  properties: {
    function_step: { type: 'string' },
    cleaning_methods: { type: 'array', items: { type: 'string' } },
    normalization: { type: ['string', 'null'] },
    augmentation: { type: 'array', items: { type: 'string' } },
    sampling: { type: ['string', 'null'] },
    feature_selection: { type: ['string', 'null'] },
    tools_used: { type: 'array', items: { type: 'string' } },
    limitations: { type: 'array', items: { type: 'string' } },
  },
  required: ['function_step', 'cleaning_methods'],
}

const S3_SCHEMA = {
  type: 'object',
  properties: {
    function_step: { type: 'string' },
    feature_extraction_method: { type: ['string', 'null'] },
    representation_type: { type: ['string', 'null'] },
    embedding_approach: { type: ['string', 'null'] },
    dimensionality: { type: ['string', 'null'] },
    handcrafted_features: { type: 'array', items: { type: 'string' } },
    learned_features: { type: ['string', 'null'] },
    fusion_strategy: { type: ['string', 'null'] },
    limitations: { type: 'array', items: { type: 'string' } },
  },
  required: ['function_step'],
}

const S4_SCHEMA = {
  type: 'object',
  properties: {
    function_step: { type: 'string' },
    model_paradigm: { type: 'string', enum: ['DL', 'RL', 'MH', 'Exact', 'Hybrid', 'Statistical', 'Other'] },
    architecture: { type: ['string', 'null'] },
    theoretical_foundation: { type: ['string', 'null'] },
    key_novelty: { type: ['string', 'null'] },
    model_complexity: { type: ['string', 'null'] },
    scalability: { type: ['string', 'null'] },
    assumptions: { type: 'array', items: { type: 'string' } },
    limitations: { type: 'array', items: { type: 'string' } },
  },
  required: ['function_step', 'model_paradigm'],
}

const S5_SCHEMA = {
  type: 'object',
  properties: {
    function_step: { type: 'string' },
    loss_function: { type: ['string', 'null'] },
    optimizer: { type: ['string', 'null'] },
    learning_rate_schedule: { type: ['string', 'null'] },
    training_strategy: { type: 'array', items: { type: 'string' } },
    hyperparameter_tuning: { type: ['string', 'null'] },
    convergence: { type: ['string', 'null'] },
    computational_cost: { type: ['string', 'null'] },
    limitations: { type: 'array', items: { type: 'string' } },
  },
  required: ['function_step'],
}

const S6_SCHEMA = {
  type: 'object',
  properties: {
    function_step: { type: 'string' },
    evaluation_protocol: { type: ['string', 'null'] },
    primary_metrics: { type: 'array', items: { type: 'string' } },
    secondary_metrics: { type: 'array', items: { type: 'string' } },
    baseline_comparison: { type: 'array', items: { type: 'object', properties: { baseline: { type: 'string' }, result: { type: ['string', 'null'] } } } },
    ablation_analysis: { type: 'array', items: { type: 'object', properties: { component: { type: 'string' }, contribution: { type: 'string' } } } },
    statistical_tests: { type: ['string', 'null'] },
    deployment_status: { type: ['string', 'null'] },
    real_world_validation: { type: ['string', 'null'] },
    limitations: { type: 'array', items: { type: 'string' } },
  },
  required: ['function_step', 'primary_metrics'],
}

const PARADIGM_SCHEMA = {
  type: 'object',
  properties: {
    paradigm: { type: 'string' },
    methods_found: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          variants: { type: 'array', items: { type: 'string' } },
          papers: { type: 'array', items: { type: 'string' } },
          domains: { type: 'array', items: { type: 'string' } },
        },
      },
    },
    method_diversity: { type: 'string', enum: ['high', 'medium', 'low'] },
    maturity_level: { type: 'string' },
    trending_directions: { type: 'array', items: { type: 'string' } },
    coverage_gaps: { type: 'array', items: { type: 'string' } },
  },
  required: ['paradigm', 'methods_found', 'method_diversity'],
}

const GAP_SCHEMA = {
  type: 'object',
  properties: {
    gaps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          gap_type: { type: 'string', enum: ['Blank', 'Missing', 'Conflict', 'Outdated', 'Unintegrated'] },
          paradigm: { type: 'string' },
          domain: { type: 'string' },
          confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
          evidence: { type: 'array', items: { type: 'string' } },
          supporting_papers: { type: 'array', items: { type: 'string' } },
          description: { type: 'string' },
          potential_significance: { type: 'string' },
        },
      },
    },
  },
  required: ['gaps'],
}

// ── Helpers ──

function truncate(text, maxLen) {
  if (!text) return ''
  return text.length > maxLen ? text.slice(0, maxLen) + '\n... [truncated]' : text
}

function paperPreview(p) {
  return 'Title: ' + (p.title || 'N/A') + '\n' +
    'Authors: ' + ((p.authors || []).join(', ') || 'N/A') + '\n' +
    'Year: ' + (p.year || 'N/A') + '  Venue: ' + (p.venue || 'N/A') + '\n' +
    'Keywords: ' + ((p.keywords || []).join(', ')) + '\n' +
    'Abstract: ' + truncate(p.abstract || '', 400) + '\n' +
    (p.full_text ? 'Full text: ' + truncate(p.full_text, 6000) : '[No full text available]')
}

// ── Main ──

var papers = args.papers
var lang = args.language || 'zh'

if (!papers || !papers.length) {
  throw new Error('No papers provided. Pass args.papers as array of paper objects.')
}

log('Starting 13-Agent Deep Research pipeline with ' + papers.length + ' papers')

// ════════════════════════════════════════════════════════════
// Phase 1: S1-S6 Function Chain Analysis (6 agents per paper)
// ════════════════════════════════════════════════════════════

phase('Analyze')
log('Phase 1: S1-S6 function chain analysis...')

var S_AGENTS = [
  { key: 'S1', label: 'S1: Data Acquisition', schema: S1_SCHEMA, prompt: 'Analyze the DATA ACQUISITION (S1) step of this paper. Extract: data sources (real-world/simulation/benchmark/synthetic), data scale, collection method, data characteristics, domain, limitations, and reproducibility.' },
  { key: 'S2', label: 'S2: Preprocessing', schema: S2_SCHEMA, prompt: 'Analyze the PREPROCESSING (S2) step. Extract: cleaning methods, normalization, augmentation, sampling, feature selection, tools used, and limitations.' },
  { key: 'S3', label: 'S3: Feature Engineering', schema: S3_SCHEMA, prompt: 'Analyze the FEATURE ENGINEERING (S3) step. Extract: feature extraction method, representation type, embedding approach, dimensionality, handcrafted vs learned features, fusion strategy, limitations.' },
  { key: 'S4', label: 'S4: Model Building', schema: S4_SCHEMA, prompt: 'Analyze the MODEL BUILDING (S4) step. Extract: model paradigm (DL/RL/MH/Exact/Hybrid/Statistical/Other), architecture, theoretical foundation, key novelty, complexity, scalability, assumptions, limitations.' },
  { key: 'S5', label: 'S5: Training & Optimization', schema: S5_SCHEMA, prompt: 'Analyze the TRAINING & OPTIMIZATION (S5) step. Extract: loss function, optimizer, learning rate schedule, training strategies, hyperparameter tuning, convergence, computational cost, limitations.' },
  { key: 'S6', label: 'S6: Evaluation & Deployment', schema: S6_SCHEMA, prompt: 'Analyze the EVALUATION & DEPLOYMENT (S6) step. Extract: evaluation protocol, primary/secondary metrics, baselines, ablation studies, statistical tests, deployment status, real-world validation, limitations.' },
]

var functionChainResults = await pipeline(
  papers,
  // Stage 1: Run all 6 S-agents for each paper
  async function (paper) {
    var pv = paperPreview(paper)
    var results = await parallel(
      S_AGENTS.map(function (s) {
        return function () {
          return agent(
            'You are a research methodology analyst specializing in the ' + s.label + ' functional step.\n\n' +
            'Analyze the following paper for step ' + s.key + ':\n\n' +
            pv + '\n\n' +
            s.prompt + '\n\n' +
            'Output ONLY a valid JSON object matching the schema.',
            { label: s.key + ': ' + (paper.title || '').slice(0, 40), phase: 'Analyze', schema: s.schema }
          )
        }
      })
    )

    var chain = {}
    S_AGENTS.forEach(function (s, i) { chain[s.key] = results[i] })
    return {
      title: paper.title,
      authors: paper.authors,
      year: paper.year,
      venue: paper.venue,
      doi: paper.doi,
      keywords: paper.keywords,
      chain: chain,
      paradigm: (chain.S4 || {}).model_paradigm || 'Unknown',
      domain: (chain.S1 || {}).domain || 'Unknown',
    }
  }
)

log('Phase 1 complete: ' + functionChainResults.length + ' papers analyzed across S1-S6')

// ════════════════════════════════════════════════════════════
// Phase 2: Method Space Matrix (5 paradigm survey agents)
// ════════════════════════════════════════════════════════════

phase('Matrix')
log('Phase 2: Building method space matrix...')

var allParadigms = {}
functionChainResults.forEach(function (p) {
  var paradigm = p.paradigm || 'Other'
  if (!allParadigms[paradigm]) allParadigms[paradigm] = []
  allParadigms[paradigm].push(p)
})

var paradigmKeys = Object.keys(allParadigms)
log('Paradigms found: ' + paradigmKeys.join(', '))

// Build a summary for each paradigm group
var paradigmSummaries = paradigmKeys.map(function (key) {
  var group = allParadigms[key]
  return '=== Paradigm: ' + key + ' (' + group.length + ' papers) ===\n' +
    group.map(function (p, i) {
      return 'Paper ' + (i + 1) + ': ' + p.title + ' | Domain: ' + p.domain + ' | S4: ' + ((p.chain.S4 || {}).architecture || 'N/A')
    }).join('\n')
}).join('\n\n')

// Run up to 5 paradigm survey agents (RL, DL, MH, Exact, Other/Hybrid)
var PARADIGM_SURVEYS = [
  { key: 'RL', name: 'Reinforcement Learning Methods', desc: 'RL (reinforcement learning, MDP, Q-learning, policy gradient, deep RL, multi-agent RL)' },
  { key: 'DL', name: 'Deep Learning Methods', desc: 'DL (CNN, RNN, Transformer, GNN, AE, GAN, Diffusion, attention mechanisms, representation learning)' },
  { key: 'MH', name: 'Metaheuristic Methods', desc: 'MH (GA, PSO, DE, ACO, SA, TS, ABC, evolutionary algorithms, swarm intelligence)' },
  { key: 'Exact', name: 'Exact & Optimization Methods', desc: 'Exact methods (LP, MILP, CP, DP, convex optimization, numerical methods)' },
  { key: 'Hybrid', name: 'Hybrid & Other Methods', desc: 'Hybrid / Statistical / Other approaches (ensemble, hybrid models, Bayesian, causal inference)' },
]

var surveyResults = await parallel(
  PARADIGM_SURVEYS.map(function (survey) {
    return function () {
      return agent(
        'You are a research methodology surveyor. Based on the following paper analysis data, ' +
        'survey the "' + survey.name + '" (' + survey.desc + ') across the paper set.\n\n' +
        'Paper data:\n' + paradigmSummaries + '\n\n' +
        'For each method found under this paradigm: list method name, variants, which papers use it, which domains it appears in.\n' +
        'Assess: method_diversity (high/medium/low), maturity_level, trending_directions, coverage_gaps.\n\n' +
        'If NO papers use this paradigm, return an object with empty methods_found, method_diversity="low", and coverage_gaps explaining the absence.\n\n' +
        'Output ONLY a valid JSON object matching the schema.',
        { label: 'Survey: ' + survey.key, phase: 'Matrix', schema: PARADIGM_SCHEMA }
      )
    }
  })
)

// Build the method space matrix
var matrixRows = []
surveyResults.forEach(function (survey, i) {
  if (!survey) return
  var paradigmName = PARADIGM_SURVEYS[i].key
  var domains = {}
  ;(survey.methods_found || []).forEach(function (m) {
    ;(m.domains || []).forEach(function (d) {
      if (!domains[d]) domains[d] = 0
      domains[d] += m.papers ? m.papers.length : 1
    })
  })
  matrixRows.push({ paradigm: paradigmName, methods: survey.methods_found || [], diversity: survey.methods_found ? survey.method_diversity : 'none', domains: domains })
})

// Collect all unique domains
var allDomains = []
matrixRows.forEach(function (row) {
  Object.keys(row.domains).forEach(function (d) {
    if (allDomains.indexOf(d) === -1) allDomains.push(d)
  })
})

log('Phase 2 complete: matrix built with ' + matrixRows.length + ' paradigms x ' + allDomains.length + ' domains')

// ════════════════════════════════════════════════════════════
// Phase 3: Gap Detection + Report Synthesis
// ════════════════════════════════════════════════════════════

phase('Detect')
log('Phase 3: Detecting research gaps...')

// Build matrix text for gap detection agent
var matrixText = 'Method Space Matrix:\n\n'
matrixRows.forEach(function (row) {
  matrixText += row.paradigm + ' (diversity: ' + row.diversity + '):\n'
  allDomains.forEach(function (d) {
    var count = row.domains[d]
    if (count === undefined) count = 0
    var bar = count === 0 ? '░░░░' : (count <= 2 ? '█' : (count <= 5 ? '███' : '█████'))
    matrixText += '  ' + d + ': ' + bar + ' (' + count + ' papers)\n'
  })
  matrixText += '\n'
})

// Add function chain weakness analysis
// Build chain weakness tracking dynamically from S_AGENTS
var chainWeakness = {}
S_AGENTS.forEach(function (s) {
  var key = s.key + '_' + s.label.split(':')[1].trim().replace(/[ &]+/g, '_')
  chainWeakness[key] = { strong: 0, weak: 0 }
})

function chainKey(s) {
  return s.key + '_' + s.label.split(':')[1].trim().replace(/[ &]+/g, '_')
}

functionChainResults.forEach(function (p) {
  S_AGENTS.forEach(function (s) {
    var step = p.chain[s.key]
    if (step && step.limitations && step.limitations.length > 0) {
      chainWeakness[chainKey(s)].weak++
    } else {
      chainWeakness[chainKey(s)].strong++
    }
  })
})

var chainText = 'S1-S6 Function Chain Weakness Analysis:\n'
S_AGENTS.forEach(function (s) {
  var key = chainKey(s)
  var stats = chainWeakness[key] || { strong: 0, weak: 0 }
  chainText += s.key + ' (' + s.label.split(':')[1].trim() + '): ' + stats.strong + ' strong, ' + stats.weak + ' weak\n'
})

var gapResult = await agent(
  'You are a research gap detection specialist. Analyze the following method space matrix and S1-S6 function chain analysis to identify research gaps.\n\n' +
  matrixText + '\n' + chainText + '\n\n' +
  'DETECT 5 TYPES OF GAPS:\n' +
  '1. Blank Gap: (paradigm x domain) cell has ZERO papers. Check the matrix for empty cells.\n' +
  '2. Missing Gap: cell has only 1-2 papers (shown as "█"). Need more coverage.\n' +
  '3. Conflict Gap: papers in same cell reach contradictory conclusions. Check S6 metrics and S4 approaches.\n' +
  '4. Outdated Gap: a direction has no recent work (check paper years from the data).\n' +
  '5. Unintegrated Gap: a paradigm succeeds in one domain but is absent in another (check asymmetric cells).\n\n' +
  'For each detected gap, provide: gap_type, paradigm, domain, confidence (high/medium/low), evidence, supporting_papers, description, potential_significance.\n\n' +
  'Output ONLY a valid JSON object matching the schema.',
  { label: 'Gap Detection', phase: 'Detect', schema: GAP_SCHEMA }
)

log('Phase 3 complete: ' + (gapResult.gaps || []).length + ' gaps detected')

// ════════════════════════════════════════════════════════════
// Synthesize Final Report
// ════════════════════════════════════════════════════════════

var gaps = gapResult.gaps || []

// Build report
var matrixVisual = '| Paradigm |'
allDomains.forEach(function (d) { matrixVisual += ' ' + d + ' |' })
matrixVisual += '\n|----------|'
allDomains.forEach(function () { matrixVisual += '--------|' })
matrixVisual += '\n'
matrixRows.forEach(function (row) {
  matrixVisual += '| ' + row.paradigm + ' |'
  allDomains.forEach(function (d) {
    var c = row.domains[d] || 0
    var sym = c === 0 ? '░░' : (c <= 2 ? '█' : (c <= 5 ? '███' : '█████'))
    matrixVisual += ' ' + sym + ' (' + c + ') |'
  })
  matrixVisual += '\n'
})

var gapSections = gaps.map(function (g, i) {
  return '### ' + g.gap_type + ' Gap #' + (i + 1) + '\n' +
    '- **Paradigm**: ' + g.paradigm + '\n' +
    '- **Domain**: ' + g.domain + '\n' +
    '- **Confidence**: ' + g.confidence + '\n' +
    '- **Description**: ' + g.description + '\n' +
    '- **Evidence**: ' + (g.evidence || []).join('; ') + '\n' +
    '- **Supporting Papers**: ' + (g.supporting_papers || []).join(', ') + '\n' +
    '- **Potential Significance**: ' + g.potential_significance + '\n'
}).join('\n')

var chainSection = S_AGENTS.map(function (s) {
  var key = chainKey(s)
  var stats = chainWeakness[key] || { strong: 0, weak: 0 }
  return '### ' + s.label + '\n' +
    '- Papers with strong methodology: ' + stats.strong + '\n' +
    '- Papers with limitations noted: ' + stats.weak + '\n' +
    '- Weakness ratio: ' + (stats.strong + stats.weak > 0 ? (stats.weak / (stats.strong + stats.weak) * 100).toFixed(0) + '%' : 'N/A') + '\n'
}).join('\n')

var report = '# 研究空白挖掘报告 Research Gap Analysis\n\n' +
  '## 1. 摘要 | Executive Summary\n\n' +
  'Analyzed ' + functionChainResults.length + ' papers across ' + Object.keys(allParadigms).length + ' method paradigms and ' + allDomains.length + ' application domains. ' +
  'Detected ' + gaps.length + ' research gaps of ' + gaps.map(function (g) { return g.gap_type }).filter(function (v, i, a) { return a.indexOf(v) === i }).length + ' types.\n\n' +
  '## 2. 方法空间总览 | Method Space Overview\n\n' +
  matrixVisual + '\n\n' +
  '### Coverage Summary\n' +
  '- Paradigms covered: ' + Object.keys(allParadigms).join(', ') + '\n' +
  '- Domains covered: ' + allDomains.join(', ') + '\n' +
  '- Total (paradigm x domain) cells: ' + (matrixRows.length * allDomains.length) + '\n' +
  '- Non-empty cells: ' + matrixRows.reduce(function (sum, row) {
    return sum + allDomains.filter(function (d) { return (row.domains[d] || 0) > 0 }).length
  }, 0) + '\n\n' +
  '## 3. S1-S6 功能链分析 | Function Chain Analysis\n\n' +
  chainSection + '\n' +
  '### Weakest Links\n' +
  S_AGENTS.map(function (s) {
    var key = chainKey(s)
    var stats = chainWeakness[key] || { strong: 0, weak: 0 }
    var ratio = stats.strong + stats.weak > 0 ? stats.weak / (stats.strong + stats.weak) : 0
    return { name: s.label, ratio: ratio }
  }).sort(function (a, b) { return b.ratio - a.ratio }).slice(0, 2).map(function (w) {
    return '- **' + w.name + '**: highest weakness ratio (' + (w.ratio * 100).toFixed(0) + '%) — potential improvement target\n'
  }).join('') + '\n' +
  '## 4. 研究空白详析 | Research Gap Detailed Analysis\n\n' +
  gapSections + '\n' +
  '## 5. 推荐研究方向 | Recommended Research Directions\n\n' +
  gaps.filter(function (g) { return g.confidence === 'high' || g.confidence === 'medium' }).slice(0, 5).map(function (g, i) {
    return '### Direction ' + (i + 1) + ': ' + g.description.slice(0, 80) + '\n' +
      '- **Gap Type**: ' + g.gap_type + '\n' +
      '- **Paradigm × Domain**: ' + g.paradigm + ' × ' + g.domain + '\n' +
      '- **Research Question**: How to effectively apply ' + g.paradigm + ' methods to ' + g.domain + ' problems?\n' +
      '- **Method Suggestion**: Leverage successful approaches from adjacent domains, adapt to ' + g.domain + '-specific constraints\n' +
      '- **Expected Contribution**: Fill a ' + g.gap_type + ', potentially opening a new research direction\n' +
      '- **Difficulty**: Medium-High\n'
  }).join('\n') + '\n' +
  '## 6. 证据质量说明 | Evidence Quality Notes\n\n' +
  '- Analysis based on ' + functionChainResults.length + ' papers\n' +
  '- S1-S6 function chain extracted by specialized analysts per functional step\n' +
  '- Method space matrix built from cross-paper aggregation\n' +
  '- Gaps detected via systematic comparison across paradigms and domains\n' +
  '- Confidence levels: high = strong evidence, medium = reasonable inference, low = speculative\n' +
  '- Generated by academic-reviewer 13-Agent Deep Research pipeline\n'

return {
  report: report,
  num_papers: papers.length,
  paradigms_covered: Object.keys(allParadigms),
  domains_covered: allDomains,
  gaps_found: gaps.length,
  gap_type_breakdown: gaps.reduce(function (acc, g) {
    acc[g.gap_type] = (acc[g.gap_type] || 0) + 1
    return acc
  }, {}),
  weakest_function_chain: functionChainResults.length > 0 ? 'See report for details' : null,
  language: lang,
}
