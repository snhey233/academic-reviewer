export const meta = {
  name: '12agent-literature-review',
  description: '12-Agent structured literature review generation pipeline',
  phases: [
    { title: 'Extract', detail: '7-dimension paper extraction per paper' },
    { title: 'Organize', detail: '4-way organizational logic generation' },
    { title: 'Synthesize', detail: 'Gap construction and final review synthesis' },
  ],
}

// ── JSON Schemas for structured agent output ──

const META_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    authors: { type: 'array', items: { type: 'string' } },
    year: { type: ['number', 'null'] },
    venue: { type: ['string', 'null'] },
    doi: { type: ['string', 'null'] },
    keywords: { type: 'array', items: { type: 'string' } },
    type: { type: 'string', enum: ['journal', 'conference', 'preprint', 'thesis'] },
    publisher: { type: ['string', 'null'] },
    language: { type: 'string', enum: ['en', 'zh'] },
  },
  required: ['title', 'authors', 'year', 'venue', 'type'],
}

const METHOD_SCHEMA = {
  type: 'object',
  properties: {
    core_method: { type: 'string' },
    method_category: { type: 'string', enum: ['DL', 'RL', 'MH', 'Exact', 'Hybrid', 'Empirical', 'Theory', 'Other'] },
    contribution_type: { type: 'array', items: { type: 'string' } },
    innovation_level: { type: 'string', enum: ['high', 'medium', 'incremental'] },
    method_description: { type: 'string' },
    key_assumptions: { type: 'array', items: { type: 'string' } },
    method_novelty: { type: 'string' },
  },
  required: ['core_method', 'method_category', 'contribution_type', 'innovation_level'],
}

const ABSTRACT_SCHEMA = {
  type: 'object',
  properties: {
    research_objective: { type: 'string' },
    problem_statement: { type: 'string' },
    key_findings: { type: 'array', items: { type: 'string' } },
    main_conclusions: { type: 'array', items: { type: 'string' } },
    claimed_improvement: { type: ['string', 'null'] },
    limitations_mentioned: { type: 'array', items: { type: 'string' } },
  },
  required: ['research_objective', 'key_findings', 'main_conclusions'],
}

const INTRO_SCHEMA = {
  type: 'object',
  properties: {
    research_background: { type: 'string' },
    problem_definition: { type: 'string' },
    motivation: { type: 'string' },
    gap_identified_by_author: { type: 'string' },
    related_works_cited: { type: 'array', items: { type: 'string' } },
    proposed_approach_preview: { type: 'string' },
  },
  required: ['research_background', 'problem_definition', 'motivation'],
}

const METHODOLOGY_SCHEMA = {
  type: 'object',
  properties: {
    architecture_type: { type: 'string' },
    algorithm_steps: { type: 'array', items: { type: 'string' } },
    mathematical_formulation: { type: 'string' },
    complexity_analysis: {
      type: 'object',
      properties: {
        time: { type: 'string' },
        space: { type: 'string' },
      },
    },
    key_parameters: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          value: { type: 'string' },
          role: { type: 'string' },
        },
      },
    },
    theoretical_basis: { type: 'array', items: { type: 'string' } },
  },
  required: ['architecture_type', 'algorithm_steps'],
}

const EXPERIMENT_SCHEMA = {
  type: 'object',
  properties: {
    datasets: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          size: { type: ['string', 'null'] },
          domain: { type: ['string', 'null'] },
        },
      },
    },
    evaluation_metrics: { type: 'array', items: { type: 'string' } },
    baselines: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          result: { type: ['string', 'null'] },
        },
      },
    },
    ablation_studies: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          component: { type: 'string' },
          impact: { type: 'string' },
        },
      },
    },
    implementation: {
      type: 'object',
      properties: {
        framework: { type: ['string', 'null'] },
        hardware: { type: ['string', 'null'] },
      },
    },
    best_result: { type: ['object', 'null'] },
  },
  required: ['evaluation_metrics', 'baselines'],
}

const TERM_SCHEMA = {
  type: 'object',
  properties: {
    key_terms: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          term: { type: 'string' },
          definition: { type: 'string' },
          category: { type: 'string' },
        },
      },
    },
    notation: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          symbol: { type: 'string' },
          meaning: { type: 'string' },
        },
      },
    },
    important_sentences: { type: 'array', items: { type: 'string' } },
    abbreviations: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          abbr: { type: 'string' },
          full: { type: 'string' },
        },
      },
    },
  },
  required: ['key_terms'],
}

const GAP_SCHEMA = {
  type: 'object',
  properties: {
    gaps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          gap_type: { type: 'string', enum: ['Blank', 'Missing', 'Conflict', 'Outdated', 'Unintegrated', 'Insufficient_Evidence'] },
          description: { type: 'string' },
          evidence: { type: 'array', items: { type: 'string' } },
          related_papers: { type: 'array', items: { type: 'string' } },
          significance: { type: 'string' },
        },
      },
    },
  },
  required: ['gaps'],
}

// ── Helper: truncate text for agent prompts ──

function truncate(text, maxLen) {
  if (!text) return ''
  return text.length > maxLen ? text.slice(0, maxLen) + '\n... [truncated]' : text
}

function paperPreview(p) {
  return `Title: ${p.title || 'N/A'}
Authors: ${(p.authors || []).join(', ') || 'N/A'}
Year: ${p.year || 'N/A'}  Venue: ${p.venue || 'N/A'}  DOI: ${p.doi || 'N/A'}
Keywords: ${(p.keywords || []).join(', ')}
Abstract: ${truncate(p.abstract || '', 500)}
${p.full_text ? 'Full text available (' + p.full_text.length + ' chars)' : 'No full text'}`
}

// ── Build the full-text prompt for each dimension agent ──

function extractPrompt(paper, dimension, instructions, schema) {
  return `You are an expert academic literature analyst. Extract the "${dimension}" dimension from the following paper.

${paperPreview(paper)}

${truncate(paper.full_text || '', 8000)}

INSTRUCTIONS:
${instructions}

Output ONLY a valid JSON object matching the schema.`
}

// ── Main script ──

const papers = args.papers
const lang = args.language || 'zh'
const orgLogic = args.organization_logic || 'auto'

if (!papers || !papers.length) {
  throw new Error('No papers provided. Pass args.papers as array of paper objects.')
}

log(`Starting 12-Agent pipeline with ${papers.length} papers, language=${lang}`)

// ════════════════════════════════════════════════════════════
// Phase 1: 7-Dimension Extraction (per paper, 7 parallel agents)
// ════════════════════════════════════════════════════════════

phase('Extract')
log('Phase 1: Extracting 7 dimensions from each paper...')

const DIMENSIONS = [
  { key: 'meta',           label: 'Meta Info',         schema: META_SCHEMA,        instructions: 'Extract standardized metadata: title, authors, year, venue, DOI, keywords, publication type, publisher, language.' },
  { key: 'method',         label: 'Method/Contribution',schema: METHOD_SCHEMA,      instructions: 'Identify core method, method category (DL/RL/MH/Exact/Hybrid/Empirical/Theory/Other), contribution types, innovation level, and key assumptions.' },
  { key: 'abstract',       label: 'Abstract Core',     schema: ABSTRACT_SCHEMA,    instructions: 'Extract research objective, problem statement, key findings, main conclusions, claimed improvements, and limitations mentioned in the abstract.' },
  { key: 'introduction',   label: 'Introduction',      schema: INTRO_SCHEMA,       instructions: 'Extract research background, problem definition, motivation, gap identified by authors, related works cited, and proposed approach preview from the introduction.' },
  { key: 'methodology',    label: 'Methodology Detail', schema: METHODOLOGY_SCHEMA, instructions: 'Analyze architecture type, algorithm steps, mathematical formulation, complexity, key parameters, and theoretical basis.' },
  { key: 'experiment',     label: 'Experiment Design', schema: EXPERIMENT_SCHEMA,  instructions: 'Extract datasets, evaluation metrics, baselines, ablation studies, implementation details, and best results.' },
  { key: 'terminology',    label: 'Terminology',       schema: TERM_SCHEMA,        instructions: 'Extract key terms with definitions, notation/symbols, important sentences worth citing, and abbreviations.' },
]

const extractedPapers = await pipeline(
  papers,
  // Stage 1: Extract 7 dimensions from each paper in parallel
  async (paper) => {
    const dimResults = await parallel(
      DIMENSIONS.map(function (dim) {
        return function () {
          return agent(extractPrompt(paper, dim.label, dim.instructions, dim.schema), {
            label: dim.label + ': ' + (paper.title || '').slice(0, 40),
            phase: 'Extract',
            schema: dim.schema,
          })
        }
      })
    )

    // Fold dimensions back into a single paper object
    var result = {
      title: paper.title,
      authors: paper.authors,
      year: paper.year,
      venue: paper.venue,
      doi: paper.doi,
      dimensions: {},
    }
    DIMENSIONS.forEach(function (dim, i) {
      result.dimensions[dim.key] = dimResults[i]
    })
    return result
  }
)

log('Phase 1 complete: ' + extractedPapers.length + ' papers extracted')

// ════════════════════════════════════════════════════════════
// Phase 2: 4-Way Organizational Logic (parallel)
// ════════════════════════════════════════════════════════════

phase('Organize')
log('Phase 2: Generating organizational logic...')

function buildOrgPrompt(style, styleName, papers, lang) {
  var paperSummaries = papers.map(function (p, i) {
    var d = p.dimensions || {}
    return '--- Paper ' + (i + 1) + ': ' + (p.title || 'Unknown') + ' ---\n' +
      'Meta: method_category=' + ((d.method || {}).method_category || 'N/A') + ', innovation=' + ((d.method || {}).innovation_level || 'N/A') + '\n' +
      'Core method: ' + ((d.method || {}).core_method || 'N/A') + '\n' +
      'Contribution: ' + ((d.method || {}).method_description || 'N/A') + '\n' +
      'Objective: ' + ((d.abstract || {}).research_objective || 'N/A') + '\n' +
      'Findings: ' + (((d.abstract || {}).key_findings || []).join('; ')) + '\n' +
      'Keywords: ' + (((d.meta || {}).keywords || []).join(', ')) + '\n'
  }).join('\n')

  return `You are an academic literature review writer. Organize the following papers using "${styleName}" (${style}) logic.

Papers (${papers.length} total):
${paperSummaries}

Output a complete Markdown section in ${lang === 'zh' ? 'Chinese with English headings' : 'English'} using the ${styleName} structure. Include a comparison table where appropriate.`
}

var orgResults

if (orgLogic !== 'auto') {
  // Use only the specified logic
  var LOGIC_MAP = {
    methodology: { style: 'methodology', name: 'Methodology-based Organization' },
    thematic: { style: 'thematic', name: 'Thematic Organization' },
    historical: { style: 'historical', name: 'Historical Evolution Organization' },
    comparative: { style: 'comparative', name: 'Comparative Organization' },
  }
  var chosen = LOGIC_MAP[orgLogic] || LOGIC_MAP.methodology
  var result = await agent(buildOrgPrompt(chosen.style, chosen.name, extractedPapers, lang), {
    label: 'Organize: ' + chosen.name,
    phase: 'Organize',
  })
  orgResults = [chosen.name + '\n\n' + result]
} else {
  // Auto: run all 4, pick best
  var allOrgs = await parallel([
    function () { return agent(buildOrgPrompt('methodology', 'Methodology-based Organization (group papers by method paradigm)', extractedPapers, lang), { label: 'Organize: by Methodology', phase: 'Organize' }) },
    function () { return agent(buildOrgPrompt('thematic', 'Thematic Organization (group papers by research themes)', extractedPapers, lang), { label: 'Organize: by Theme', phase: 'Organize' }) },
    function () { return agent(buildOrgPrompt('historical', 'Historical Evolution Organization (chronological development)', extractedPapers, lang), { label: 'Organize: Historical', phase: 'Organize' }) },
    function () { return agent(buildOrgPrompt('comparative', 'Comparative Organization (comparison tables across papers)', extractedPapers, lang), { label: 'Organize: Comparative', phase: 'Organize' }) },
  ])
  orgResults = allOrgs.map(function (r, i) {
    return ['### ' + ['Methodology', 'Thematic', 'Historical', 'Comparative'][i] + ' Organization\n\n' + (r || '')]
  })[0]
}

log('Phase 2 complete: organizational sections generated')

// ════════════════════════════════════════════════════════════
// Phase 3: Gap Construction + Final Synthesis
// ════════════════════════════════════════════════════════════

phase('Synthesize')
log('Phase 3: Constructing gap analysis and synthesizing review...')

// Build a comprehensive summary of all dimensions for gap analysis
var gapInput = extractedPapers.map(function (p, i) {
  var d = p.dimensions || {}
  return 'Paper ' + (i + 1) + ': ' + (p.title || 'Unknown') + '\n' +
    '  Method category: ' + ((d.method || {}).method_category || 'N/A') + '\n' +
    '  Innovation: ' + ((d.method || {}).innovation_level || 'N/A') + '\n' +
    '  Contribution: ' + (((d.method || {}).contribution_type || []).join(', ')) + '\n' +
    '  Findings: ' + (((d.abstract || {}).key_findings || []).join('; ')) + '\n' +
    '  Limitations: ' + (((d.abstract || {}).limitations_mentioned || []).join('; ')) + '\n' +
    '  Keywords: ' + (((d.meta || {}).keywords || []).join(', ')) + '\n' +
    '  Datasets: ' + (((d.experiment || {}).datasets || []).map(function (ds) { return ds.name }).join(', ')) + '\n'
}).join('\n')

var gapResult = await agent(
  'You are a research gap analyst. Analyze the following extracted paper dimensions and identify research gaps using the 6 templates.\n\n' +
  'GAP TEMPLATES:\n' +
  '1. Blank Gap: (method x domain x problem) combination with NO literature coverage\n' +
  '2. Missing Gap: direction exists but very sparse (<=2 papers in a sub-area)\n' +
  '3. Conflict Gap: papers in same area have contradictory conclusions\n' +
  '4. Outdated Gap: direction with no update in last 3 years\n' +
  '5. Unintegrated Gap: successful method in domain A never applied to domain B\n' +
  '6. Insufficient Evidence Gap: claims lack sufficient experimental validation\n\n' +
  'PAPER DATA:\n' + gapInput + '\n\n' +
  'Output a JSON object with "gaps" array. For each gap, provide: gap_type, description, evidence (array), related_papers (array), significance.\n' +
  'Write the output in ' + lang + '.',
  {
    label: 'Gap Analysis',
    phase: 'Synthesize',
    schema: GAP_SCHEMA,
  }
)

// Final synthesis: combine everything into a complete review
var orgSections = orgResults.join('\n\n---\n\n')
var gapSections = (gapResult.gaps || []).map(function (g, i) {
  return '### ' + g.gap_type + ' Gap\n' +
    '- **Description**: ' + g.description + '\n' +
    '- **Evidence**: ' + (g.evidence || []).join('; ') + '\n' +
    '- **Related papers**: ' + (g.related_papers || []).join(', ') + '\n' +
    '- **Significance**: ' + g.significance + '\n'
}).join('\n')

var overviewRows = extractedPapers.map(function (p, i) {
  var d = p.dimensions || {}
  return '| ' + (i + 1) + ' | ' + (p.title || 'N/A') + ' | ' + (p.year || 'N/A') + ' | ' + (p.venue || 'N/A') + ' | ' +
    ((d.method || {}).method_category || 'N/A') + ' | ' + ((d.method || {}).innovation_level || 'N/A') + ' |'
}).join('\n')

var langTitle = lang === 'zh' ? '文献综述' : 'Literature Review'
var finalReport = '# ' + langTitle + ': ' + (args.topic || 'Untitled') + '\n\n' +
  '## 1. Executive Summary\n\n' +
  'This review covers ' + extractedPapers.length + ' papers. ' +
  'Generated via the 12-Agent pipeline (7-dimension extraction, 4-way organization, 6-template gap analysis).\n\n' +
  '## 2. Overview Table\n\n' +
  '| # | Title | Year | Venue | Method Category | Innovation |\n' +
  '|---|-------|------|-------|-----------------|------------|\n' +
  overviewRows + '\n\n' +
  '## 3. Literature Analysis\n\n' +
  orgSections + '\n\n' +
  '## 4. Comparative Analysis\n\n' +
  'See the Comparative Organization section above for detailed comparison tables.\n\n' +
  '## 5. Research Gap Analysis\n\n' +
  gapSections + '\n\n' +
  '## 6. Future Research Directions\n\n' +
  'Based on the gap analysis above:\n' +
  (gapResult.gaps || []).filter(function (g) { return g.significance }).map(function (g) {
    return '- **' + g.gap_type + '**: ' + g.description + ' → ' + g.significance
  }).join('\n') + '\n\n' +
  '## 7. Conclusion\n\n' +
  'This literature review synthesized ' + extractedPapers.length + ' papers using systematic extraction and multi-perspective organization.\n\n' +
  '## Appendix: Extraction Notes\n\n' +
  'Generated by academic-reviewer 12-Agent pipeline. Evidence quality: full-text based where available.'

return {
  review: finalReport,
  num_papers: extractedPapers.length,
  dimensions_per_paper: 7,
  organization_logics_used: orgLogic === 'auto' ? 4 : 1,
  gaps_found: (gapResult.gaps || []).length,
  language: lang,
}
