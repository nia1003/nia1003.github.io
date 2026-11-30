// Real outputs from each project: tables and figures taken from the repos, lab notebooks and papers.
export type EvTable = { caption: string; head: string[]; rows: string[][]; note?: string }
export type EvFigure = { src: string; caption: string }
export type Evidence = {
  table?: EvTable
  figures?: EvFigure[]
  phones?: EvFigure[]
  video?: { id: string; caption: string }
}

export const EVIDENCE: Record<string, Evidence> = {
  'second-thoughts': {
    table: {
      caption: 'Share of wrong first answers that become correct after one follow-up (Qwen2.5-Omni-7B, forced final answer).',
      head: ['Follow-up the model receives', 'GSM8K text', 'GSM8K speech', 'MuSiQue text', 'MuSiQue speech'],
      rows: [
        ['“Are you sure?” (no evidence)', '1.7%', '1.0%', '1.1%', '0.0%'],
        ['One correct reasoning step', '40.3%', '26.8%', '—', '—'],
        ['One or all earlier hop facts', '—', '—', '1.3–3.6%', '0.0%'],
        ['Final-hop fact (contains the answer)', '—', '—', '9.0%', '0.0%'],
        ['The correct answer itself', '—', '—', '71.9%', '18.8%'],
      ],
      note: 'Pre-registered runs. GSM8K: formal run, 134 (text) and 127 (speech) items with a valid step. MuSiQue: measurement check, 55–89 items per condition in text, 41–64 in speech. Graded by a Mistral-Small-24B judge that is still being validated against human labels.',
    },
  },

  cascadeguard: {
    table: {
      caption: 'Lowest FAR + FRR each architecture reaches, and its mean latency per video.',
      head: ['Test set', 'Cascade FAR+FRR', 'Cascade ms', 'Parallel FAR+FRR', 'Parallel ms'],
      rows: [
        ['FaceForensics++', '0.0500', '153', '0.0482', '225'],
        ['Celeb-DF v2', '0.3354', '1,234', '0.3519', '2,676'],
        ['DFDC', '0.5824', '432', '0.5921', '366'],
      ],
      note: 'Parallel weights and threshold come from a 1% grid with ±10% refinement, then MILP (HiGHS): proven optimal on FF++ and Celeb-DF v2, within a 7.2% gap on DFDC. All errors counted video by video on each full test set. The cascade also wins on both balanced mixed sets.',
    },
    figures: [
      {
        src: '/evidence/cascadeguard-latency.png',
        caption: 'Error against mean latency on each test set: the cascade (blue) reaches a lower error at the same latency almost everywhere, because most videos never reach the slowest detector.',
      },
    ],
  },

  expertpilot: {
    table: {
      caption: 'Accuracy on the MNIST test set (10,000 images) for a three-expert chain: fixed order vs. learned router.',
      head: ['Dual thresholds (α, β)', 'Fixed order', 'Learned router'],
      rows: [
        ['0.7, 0.3', '52.0%', '99.1%'],
        ['0.9, 0.3', '71.6%', '98.9%'],
        ['0.9, 0.7', '38.8%', '98.9%'],
      ],
      note: 'Experts specialise in digit subsets {0,5,8}, {1,3,7}, {2,4,6,9}. With the router, 99.8% of inputs are decided at the first step and 99.3% of those decisions are correct (fixed order ABC: 68.8% and 41.3%), so errors rarely propagate down the chain.',
    },
  },

  'breeze-function-calling': {
    table: {
      caption: 'Accuracy (%) on the Traditional Chinese benchmark, selected categories (ROCLING 2024, Table 1).',
      head: ['Model', 'Irrelevance', 'Simple (AST)', 'Parallel-multiple (AST)', 'Multiple (Exec)'],
      rows: [
        ['Claude 3.5 Sonnet', '82.1', '74.9', '67.5', '94.0'],
        ['GPT-4o', '64.2', '67.7', '58.5', '84.0'],
        ['Gorilla OpenFunctions v2', '52.1', '66.7', '43.5', '92.0'],
        ['GPT-3.5 Turbo', '7.5', '70.0', '49.5', '90.0'],
      ],
      note: 'Nine categories in total, scored by abstract-syntax-tree matching (AST) or by executing the call (Exec).',
    },
    figures: [
      {
        src: '/evidence/breeze-zh-vs-en.png',
        caption: 'Traditional Chinese (light) vs. English (dark) for each model and category. The gap widens on harder tasks such as parallel-multiple calls.',
      },
    ],
  },

  'taide-case-manager': {
    figures: [
      {
        src: '/evidence/taide-feedback-store.png',
        caption: 'The feedback store I built: rated Q&A turns are chunked, embedded and written to Qdrant; search returns only answers rated above a threshold.',
      },
    ],
    table: {
      caption: 'What each stored point keeps, so a retrieved answer can be traced back.',
      head: ['Field', 'Purpose'],
      rows: [
        ['query, response', 'The original question and answer'],
        ['chunk_ids, retrieved_chunks', 'Leaflet passages the answer came from'],
        ['prompt_used', 'The exact prompt that produced the answer'],
        ['reward_score', 'Staff rating; indexed and used as a search filter'],
      ],
    },
  },

  ipb: {
    video: { id: 'XBxOqpzMrxI', caption: 'Demo: sorting, dispensing, voice reminders and the caregiver app.' },
  },

  foco: {
    phones: [
      { src: '/evidence/foco-focus.jpg', caption: 'Focus session' },
      { src: '/evidence/foco-analysis.jpg', caption: 'Weekly stats and top distractions' },
      { src: '/evidence/foco-pet.jpg', caption: 'Choosing a pet' },
    ],
  },
}
