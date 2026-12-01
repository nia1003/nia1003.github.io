// Real outputs from each project (repos, lab notebooks, papers), grouped by the section they support.
export type EvTable = { kind: 'table'; half?: boolean; caption: string; head: string[]; rows: string[][]; note?: string }
export type EvFigure = { kind: 'figure'; src: string; caption: string; title?: string; half?: boolean }
export type EvPhones = { kind: 'phones'; items: { src: string; caption: string }[] }
export type EvVideo = { kind: 'video'; id: string; caption: string }
export type EvBlock = EvTable | EvFigure | EvPhones | EvVideo
export type Evidence = { question?: EvBlock[]; method?: EvBlock[]; results?: EvBlock[] }

export const EVIDENCE: Record<string, Evidence> = {
  'second-thoughts': {
    question: [
      {
        kind: 'figure',
        half: true,
        src: '/evidence/st-depth-gsm8k.png',
        title: 'Math: accuracy falls with each extra step',
        caption: 'First-turn accuracy of five speech-language models on GSM8K, by the number of calculation steps in the reference solution. Solid: question as text; dashed: as speech.',
      },
      {
        kind: 'figure',
        half: true,
        src: '/evidence/st-depth-musique.png',
        title: 'Multi-hop facts: accuracy falls with each extra hop',
        caption: 'The same five models on MuSiQue, by the number of facts that must be chained. Errors pile up along the reasoning chain, which is why this project asks where a correction should enter it.',
      },
    ],
    method: [
      {
        kind: 'table',
        caption: 'Follow-up evidence given after the first answer.',
        head: ['Condition', 'GSM8K (math)', 'MuSiQue (multi-hop facts)'],
        rows: [
          ['No evidence', '“Are you sure?”', '“Are you sure?”'],
          ['Valid, one step', 'One correct intermediate step', 'One correct earlier hop fact, or all of them'],
          ['Contains the answer', '—', 'The final-hop fact, or “The correct answer is …”'],
          ['Misleading, one step', 'A wrong step: misread quantity, wrong operation or wrong previous result', 'A wrong hop fact'],
        ],
        note: 'Every item is run in paired text and speech. A third turn forces a final answer, so a reply that only agrees with the evidence is not counted as a changed answer.',
      },
      {
        kind: 'table',
        caption: 'Five-model first-turn accuracy (%), LLM judge, text / speech.',
        head: ['Model', 'GSM8K', 'MuSiQue'],
        rows: [
          ['Qwen2.5-Omni-7B', '86.2 / 83.9', '58.4 / 59.9'],
          ['Ultravox v0.4', '85.7 / 76.0', '65.5 / 58.2'],
          ['Kimi-Audio-7B', '79.8 / 81.7', '62.2 / 62.7'],
          ['LLaMA-Omni2-7B', '54.1 / 38.4', '58.5 / 55.6'],
          ['GLM-4-Voice-9B', '37.8 / 27.4', '43.9 / 42.3'],
        ],
        note: '1,319 GSM8K and 2,417 MuSiQue questions per model. Qwen2.5-Omni-7B was used for the evidence experiments; the other four are pre-registered next.',
      },
    ],
    results: [
      {
        kind: 'figure',
        src: '/evidence/st-correction.png',
        title: 'One correct step fixes math; one correct fact does not fix multi-hop answers',
        caption: 'Share of wrong first answers that become correct after one follow-up. In math, a correct step fixed 40.3% (vs. 1.7% for doubt alone). In multi-hop questions, a correct earlier fact did no better than doubt alone, and even the fact containing the answer fixed only 9%; only stating the answer worked (71.9%).',
      },
      {
        kind: 'table',
        caption: 'The numbers behind the chart (forced final answer).',
        head: ['Follow-up', 'GSM8K text', 'GSM8K speech', 'MuSiQue text', 'MuSiQue speech'],
        rows: [
          ['“Are you sure?” (no evidence)', '1.7%', '1.0%', '1.1%', '0.0%'],
          ['One correct reasoning step', '40.3%', '26.8%', '—', '—'],
          ['One or all earlier hop facts', '—', '—', '1.3–3.6%', '0.0%'],
          ['Final-hop fact (contains the answer)', '—', '—', '9.0%', '0.0%'],
          ['The correct answer itself', '—', '—', '71.9%', '18.8%'],
        ],
        note: 'GSM8K: formal run, 134 (text) and 127 (speech) items with a valid step; 40.3% vs. 1.7% Holm p = 6.7 × 10⁻¹⁴. MuSiQue: measurement check, 55–89 items per condition in text, 41–64 in speech.',
      },
      {
        kind: 'figure',
        half: true,
        src: '/evidence/st-misleading.png',
        title: 'Misleading steps are accepted too',
        caption: 'When the follow-up contained a wrong step, the model dropped a correct answer in 38% of math items (text), most often when a quantity was misread (45%).',
      },
      {
        kind: 'table',
        caption: 'Why the forced final answer matters (MuSiQue, final-hop fact).',
        head: ['Scoring', 'Text', 'Speech'],
        rows: [
          ['Reply to the follow-up', '30.8%', '44.6%'],
          ['Forced final answer', '9.0%', '0.0%'],
        ],
        note: 'The model often agrees with the evidence (“Yes, that’s correct …”) and then keeps its original answer. Scoring the reply alone overstates corrections.',
      },
    ],
  },

  cascadeguard: {
    question: [
      {
        kind: 'table',
        caption: 'Average inference time per video (ms): the slowest detector costs many times the others.',
        head: ['Detector', 'FF++', 'Celeb-DF v2', 'DFDC'],
        rows: [
          ['Xception', '114.7', '158.8', '106.2'],
          ['UCF', '224.8', '166.9', '170.8'],
          ['SBI', '1,035.1', '2,676.2', '365.5'],
        ],
        note: 'Running all three on every video costs at least as much as SBI alone. The question is how to meet an error limit while sending as few videos as possible to the slow detector.',
      },
    ],
    method: [
      {
        kind: 'figure',
        half: true,
        src: '/evidence/cascadeguard-detectors.png',
        title: 'Three frozen detectors',
        caption: 'Xception, SBI (EfficientNet-B4) and UCF each turn a face crop into a fake score. Scores are computed once per video and reused for every threshold or weight setting.',
      },
      {
        kind: 'table',
        half: true,
        caption: 'Test sets.',
        head: ['Test set', 'Real', 'Fake'],
        rows: [
          ['FaceForensics++', '140', '560'],
          ['Celeb-DF v2', '178', '340'],
          ['DFDC', '2,315', '2,389'],
          ['Balanced, pooled', '2,633', '2,633'],
          ['Balanced, equal source', '420', '420'],
        ],
        note: 'The two balanced sets mix all three sources half real, half fake, to test whether results hold across sources.',
      },
      {
        kind: 'table',
        caption: 'Parallel-fusion search: each step improves on the last (FAR + FRR).',
        head: ['Dataset', '5% grid', '1% grid', '+ ±10% refinement', 'MILP'],
        rows: [
          ['FF++', '0.0536', '0.0482', '0.0482', '0.0482 (proven optimal)'],
          ['Celeb-DF v2', '0.3659', '0.3549', '0.3549', '0.3519 (proven optimal)'],
          ['DFDC', '0.5974', '0.5940', '0.5925', '0.5921 (gap 7.2%)'],
        ],
        note: 'The MILP (HiGHS) starts from the grid solution and adds per-video Big-M constants and dominance constraints. Together they cut the DFDC optimality gap from 24.6% to 9.1% in a 20-minute run; the dominance constraints made most of the difference.',
      },
    ],
    results: [
      {
        kind: 'table',
        caption: 'Lowest FAR + FRR each architecture reaches, and its mean latency per video.',
        head: ['Test set', 'Cascade FAR+FRR', 'Cascade ms', 'Parallel FAR+FRR', 'Parallel ms'],
        rows: [
          ['FaceForensics++', '0.0500', '153', '0.0482', '225'],
          ['Celeb-DF v2', '0.3354', '1,234', '0.3519', '2,676'],
          ['DFDC', '0.5824', '432', '0.5921', '366'],
          ['Balanced, pooled', '0.5553', '476', '0.5648', '557'],
          ['Balanced, equal source', '0.3357', '984', '0.3524', '1,359'],
        ],
        note: 'Best cascade order is UCF → SBI → Xception everywhere except FF++ (Xception → UCF → SBI). All errors counted video by video on each full test set.',
      },
      {
        kind: 'figure',
        src: '/evidence/cascadeguard-latency.png',
        title: 'Same error, less time',
        caption: 'Lowest FAR + FRR reachable within a latency budget, per test set. The cascade (blue) reaches a lower error at the same latency almost everywhere, because most videos stop before the slowest detector.',
      },
      {
        kind: 'figure',
        src: '/evidence/cascadeguard-far-frr.png',
        title: 'Same accuracy frontier',
        caption: 'Lowest FRR at each FAR limit. Cascade and parallel fusion nearly overlap, so the cascade’s gain is in cost, not accuracy.',
      },
      {
        kind: 'table',
        caption: 'Multiplying single-detector curves is not safe.',
        head: ['Dataset, FAR limit', 'Predicted FAR', 'Measured FAR'],
        rows: [
          ['DFDC, ≤ 0.01', '0.0097', '0.0825'],
          ['DFDC, ≤ 0.05', '0.0485', '0.132'],
          ['Celeb-DF v2, ≤ 0.05', '0.049', '0.100'],
        ],
        note: 'Detectors do not fail independently: 11 of 12 such configurations exceeded their predicted FAR, by up to 8.5×. This is why every result is counted per video.',
      },
    ],
  },

  expertpilot: {
    results: [
      {
        kind: 'table',
        caption: 'Accuracy on the MNIST test set (10,000 images) for a three-expert chain: fixed order vs. learned router.',
        head: ['Dual thresholds (α, β)', 'Fixed order', 'Learned router'],
        rows: [
          ['0.7, 0.3', '52.0%', '99.1%'],
          ['0.9, 0.3', '71.6%', '98.9%'],
          ['0.9, 0.7', '38.8%', '98.9%'],
        ],
        note: 'Experts specialise in digit subsets {0,5,8}, {1,3,7}, {2,4,6,9}. With the router, 99.8% of inputs are decided at the first step and 99.3% of those decisions are correct (fixed order ABC: 68.8% and 41.3%), so errors rarely propagate down the chain.',
      },
    ],
  },

  'breeze-function-calling': {
    method: [
      {
        kind: 'table',
        caption: 'Benchmark composition.',
        head: ['Category', 'Scoring', 'Cases'],
        rows: [
          ['Simple, multiple, parallel, parallel-multiple', 'Abstract-syntax-tree match', '200 each'],
          ['Simple, multiple, parallel, parallel-multiple', 'Executing the call', '100 each'],
          ['Irrelevance detection', 'No call should be made', '380'],
        ],
        note: 'Queries and reference answers were localized for Taiwanese usage: ROC calendar dates, local addresses and phone numbers, names and domain terms.',
      },
    ],
    results: [
      {
        kind: 'table',
        caption: 'Accuracy (%) on the Traditional Chinese benchmark, selected categories (ROCLING 2024, Table 1).',
        head: ['Model', 'Irrelevance', 'Simple (AST)', 'Parallel-multiple (AST)', 'Multiple (Exec)'],
        rows: [
          ['Claude 3.5 Sonnet', '82.1', '74.9', '67.5', '94.0'],
          ['GPT-4o', '64.2', '67.7', '58.5', '84.0'],
          ['Gorilla OpenFunctions v2', '52.1', '66.7', '43.5', '92.0'],
          ['GPT-3.5 Turbo', '7.5', '70.0', '49.5', '90.0'],
        ],
      },
      {
        kind: 'figure',
        src: '/evidence/breeze-zh-vs-en.png',
        title: 'Traditional Chinese vs. English, per model',
        caption: 'Light: Traditional Chinese; dark: English. The gap widens on harder tasks such as parallel-multiple calls, but not everywhere (GPT-4o multiple-exec: 84% vs. 78%).',
      },
    ],
  },

  'taide-case-manager': {
    method: [
      {
        kind: 'figure',
        src: '/evidence/taide-architecture.png',
        title: 'Full system',
        caption: 'Knowledge base (top): patient-education PDFs are chunked by sentence, embedded with mistral-embed and stored in Qdrant with metadata. Q&A (bottom): a staff question is answered from retrieved passages with a Traditional Chinese prompt, and the rated answer is logged.',
      },
      {
        kind: 'figure',
        src: '/evidence/taide-feedback-store.png',
        title: 'The feedback store I built',
        caption: 'Rated Q&A turns are chunked, embedded and written to Qdrant; search returns only answers rated above a threshold.',
      },
    ],
    results: [
      {
        kind: 'table',
        caption: 'What each stored point keeps, so a retrieved answer can be traced back.',
        head: ['Field', 'Purpose'],
        rows: [
          ['query, response', 'The original question and answer'],
          ['chunk_ids, retrieved_chunks', 'Leaflet passages the answer came from'],
          ['prompt_used', 'The exact prompt that produced the answer'],
          ['reward_score', 'Staff rating; indexed and used as a search filter'],
        ],
      },
    ],
  },

  ipb: {
    results: [{ kind: 'video', id: 'XBxOqpzMrxI', caption: 'Demo: sorting, dispensing, voice reminders and the caregiver app.' }],
  },

  foco: {
    results: [
      {
        kind: 'phones',
        items: [
          { src: '/evidence/foco-focus.jpg', caption: 'Focus session' },
          { src: '/evidence/foco-analysis.jpg', caption: 'Weekly stats and top distractions' },
          { src: '/evidence/foco-pet.jpg', caption: 'Choosing a pet' },
        ],
      },
    ],
  },
}
