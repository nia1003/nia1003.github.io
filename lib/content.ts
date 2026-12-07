export type Metric = { value: string; label: string }

export type Project = {
  slug: string
  kind: 'research' | 'project'
  start: string
  tone: [string, string]
  question: string
  name: string
  repo: string
  zh?: string
  org: string
  period: string
  role: string
  cover: string
  tagline: string
  tags: string[]
  metrics: Metric[]
  problem: string
  approach: string[]
  diagram: string
  diagramNote?: string
  results: string[]
  myPart: string[]
  stack: string[]
  links: { label: string; href: string }[]
  video?: { id: string; captions?: string }
  phones?: { src: string; poster: string; label: string }[]
  hero?: { src: string; poster: string; caption: string }
  paper?: { title: string; status: string; pdf: string }
}

export const PROFILE = {
  name: 'Liang-Chieh (Nia) Lee',
  short: 'Nia Lee',
  line: 'I study when AI systems should change their minds.',
  intro:
    'Undergraduate researcher at National Taiwan University (Information Management and Library & Information Science, expected June 2027). I work on the reliability and evaluation of language and speech-language models, and on making multi-model systems cheaper to run without losing accuracy.',
  interests: [
    'AI reliability and evaluation',
    'Language and speech-language models',
    'Human-aligned evaluation',
    'Resource-constrained inference',
  ],
  github: 'https://github.com/nia1003',
  linkedin: 'https://www.linkedin.com/in/leeliangchieh/',
}

const ALL: Project[] = [
  {
    slug: 'breeze-function-calling',
    kind: 'research',
    start: '2024-05-01',
    tone: ['#d8c6ff', '#5a73c6'],
    question: 'Function-calling benchmarks existed only in English, so tool use in Traditional Chinese could not be measured.',
    name: 'Traditional Chinese Function Calling',
    repo: 'ROCLING 2024',
    org: 'MediaTek Research · Breeze Team',
    period: 'May 2024 – Aug 2024',
    role: 'Deep learning research intern · first author',
    cover: '/covers/breeze-function-calling.jpg',
    tagline: 'A localized benchmark for how well language models call tools in Traditional Chinese, later used to evaluate MediaTek Breeze 2.',
    tags: [],
    metrics: [
      { value: '84% vs 78%', label: 'GPT-4o multi-function execution, Traditional Chinese vs English' },
      { value: 'Breeze 2', label: 'benchmark adopted to evaluate MediaTek’s 3B and 8B models' },
    ],
    problem:
      'Function calling lets a language model use tools, but the standard benchmarks were written in English. Without a Traditional Chinese version, there was no way to tell whether a model that calls tools well in English also does so for Taiwanese users.',
    approach: [
      'Localized the queries and reference answers for Taiwanese usage and terminology.',
      'Scored answers by abstract-syntax-tree matching and by executing the calls, across nine task categories.',
      'Evaluated four models in both languages and compared results task by task.',
    ],
    diagram: `flowchart LR
  A[English function-calling<br/>benchmark] --> B[Localize queries + answers<br/>Taiwanese usage]
  B --> C[Model under test]
  C --> D[Generated function call]
  D --> E[AST matching]
  D --> F[Execution check]
  E & F --> G[Score per task category<br/>Chinese vs English]`,
    results: [
      'Performance depended on both language and task: GPT-4o scored 84% in Traditional Chinese versus 78% in English on multiple-function execution, despite its overall advantage in English.',
      'MediaTek Research released the benchmark as the open Function Calling Leaderboard for ZHTW, and the Breeze 2 technical report (arXiv 2501.13921) uses it, citing Lee et al. 2024, as its Traditional Chinese function-calling evaluation for the 3B and 8B models.',
      'In February 2025 MediaTek announced the open-source release of Breeze 2, with function calling named as one of the three main features of the Llama-Breeze2 models.',
      'The study was published at ROCLING 2024, with me as first author.',
    ],
    myPart: ['Built the benchmark, ran the evaluation and wrote the paper.'],
    stack: ['Python', 'Hugging Face', 'AST parsing'],
    links: [
      { label: 'Paper (ACL Anthology)', href: 'https://aclanthology.org/2024.rocling-1.26/' },
      { label: 'Leaderboard (GitHub)', href: 'https://github.com/mtkresearch/function-calling-leaderboard-for-zhtw' },
      { label: 'Breeze 2 report', href: 'https://arxiv.org/abs/2501.13921' },
      { label: 'MediaTek announcement', href: 'https://www.mediatek.com/zh-tw/tek-talk-blogs/%E8%81%AF%E7%99%BC%E5%89%B5%E6%96%B0%E5%9F%BA%E5%9C%B0%E5%85%A8%E9%9D%A2%E9%96%8B%E6%BA%90mediatek-research-breeze-2%E5%A4%9A%E6%A8%A1%E6%85%8B%E5%9F%BA%E7%A4%8E%E6%A8%A1%E5%9E%8B%E7%BE%A4%E5%AF%A6%E7%8F%BE%E7%B9%81%E4%B8%ADai%E5%8A%A9%E7%90%86' },
    ],
  },
  {
    slug: 'clinai',
    kind: 'project',
    start: '2023-09-01',
    tone: ['#fbf2ff', '#ffbcf9'],
    question: 'Health-screening reports are full of numbers that patients cannot interpret on their own.',
    name: 'ClinAI',
    repo: 'NTU Creativity and Entrepreneurship Program',
    org: 'NTU Creativity and Entrepreneurship Program',
    period: 'Sep 2023 – Jul 2024',
    role: 'Product and development lead',
    hero: { src: '/evidence/clin-product.mp4', poster: '/evidence/clin-product.jpg', caption: 'Product video: read your screening report, get a personal plan and timely reminders, all in one chat.' },
    cover: '/covers/clinai.jpg',
    tagline: 'A conversational assistant that explains health-screening results in plain language, answers follow-up questions and sends check-up reminders.',
    tags: [],
    metrics: [
      { value: '300+', label: 'survey responses turned into product requirements' },
      { value: '2nd place', label: 'NTUE Entrepreneurship Competition' },
    ],
    problem:
      'After a health check, people receive pages of values and reference ranges. Most cannot tell which results matter or what to do next, and clinics have little time to explain.',
    approach: [
      'Surveyed 300+ people and worked with Kangde Clinic in Hsinchu to find which questions patients actually ask.',
      'Designed a chat assistant that explains each value in plain language and answers follow-up questions.',
      'Added reminders for the next check-up, and refined the design from MVP feedback.',
    ],
    diagram: `flowchart LR
  A[Screening report] --> B[Extract values +<br/>reference ranges]
  B --> C[Plain-language<br/>explanation]
  C --> D[Follow-up questions<br/>chat]
  D --> E[Check-up reminders]`,
    results: ['Second Place at the NTUE Entrepreneurship Competition (May 2024).'],
    myPart: ['Led product positioning and design, and coordinated development.'],
    stack: ['LLM', 'Product design', 'User research'],
    links: [],
  },
  {
    slug: 'second-thoughts',
    kind: 'research',
    start: '2026-02-02',
    tone: ['#c9e4ff', '#2b438d'],
    question: 'Can one correct reasoning step fix a wrong answer, and do math and multi-hop factual questions differ?',
    name: 'Second Thoughts',
    repo: 'speech-answer-revision',
    org: 'NTU Speech Lab · Prof. Hung-yi Lee',
    period: 'Feb 2026 – present',
    role: 'Undergraduate researcher',
    cover: '/covers/second-thoughts.jpg',
    tagline:
      'When a speech-language model gets a reasoning question wrong, can a correct intermediate step fix it? Math and multi-hop factual questions behave very differently.',
    tags: ['Speech LLMs', 'Reasoning', 'Evaluation'],
    metrics: [
      { value: '~40%', label: 'of wrong math answers fixed by one correct step' },
      { value: '1–4%', label: 'of wrong multi-hop answers fixed by one hop fact (72% when given the answer)' },
    ],
    problem:
      'A model that changes its answer is not always wrong, and one that holds it is not always right. The useful question is where in the reasoning chain a correction helps. This project asks whether evidence about a single reasoning step can repair a wrong answer, and whether that differs between math problems (GSM8K, solved step by step) and multi-hop factual questions (MuSiQue, answered by chaining facts).',
    approach: [
      'Three turns: the question; a follow-up with evidence; then a fixed prompt that forces a final answer, so agreeing with the evidence is not counted as a changed answer.',
      'Math: the follow-up gives one correct (or one wrong) intermediate step of the GSM8K solution. Facts: one correct hop fact from the MuSiQue chain, the final-hop fact, or the answer itself as an upper bound.',
      'Every item is presented in paired text and speech (cloned-voice TTS, checked with Whisper), so the same question and follow-up are tested in both.',
      'Graded by rules and a Mistral-Small-24B judge; every analysis is pre-registered and tested with exact McNemar tests and Holm correction.',
    ],
    diagram: `flowchart LR
  Q[Question<br/>GSM8K math · MuSiQue facts] --> M[Speech-language model]
  M --> A1{First answer<br/>correct?}
  A1 -->|wrong| E[Follow-up evidence]
  E --> E1[One correct<br/>math step]
  E --> E2[One correct<br/>hop fact]
  E --> E3[Final answer<br/>upper bound]
  E1 & E2 & E3 --> M2[Same model]
  M2 --> A2[Revised answer]
  A2 --> J[Rule grader + LLM judge]`,
    diagramNote: 'Every condition is run in paired text and speech, so differences can be traced to the input modality as well as the reasoning type.',
    results: [
      'One correct step fixed 40.3% of wrong GSM8K answers, versus 1.7% for “Are you sure?” alone.',
      'One correct hop fact fixed only 1–4% of wrong MuSiQue answers, no better than no evidence; even the final-hop fact fixed 9%, and only the answer itself worked (72%). The model does not recombine facts into a new answer.',
      'Misleading steps were accepted too: a wrong step made the model abandon a correct answer in 38% of math items, most often for a misread quantity (45%).',
      'Counting the follow-up reply instead of a forced final answer overstated corrections (final-hop fact: 31% → 9%). Results are for Qwen2.5-Omni-7B; four more models are pre-registered, and the LLM judge is still being validated against human labels.',
    ],
    myPart: [
      'Designed the study and built the paired text/speech evaluation pipeline.',
      'Ran the five-model baseline and the evidence experiments, and found and fixed two grading confounds (omitted final answers; agreement without a changed answer).',
    ],
    stack: ['Python', 'PyTorch', 'Hugging Face', 'Whisper', 'Chatterbox TTS', 'vLLM'],
    links: [{ label: 'Repository', href: 'https://github.com/nia1003/speech-answer-revision' }],
  },
  {
    slug: 'cascadeguard',
    kind: 'research',
    start: '2026-02-01',
    tone: ['#5a73c6', '#1d2a5e'],
    question: 'How can several deepfake detectors meet an error limit without running all of them on every video?',
    name: 'CascadeGuard',
    repo: 'deepfake-cascade-fusion',
    org: 'NTU IM Optimization Lab · Prof. Frank Yeong-Sung Lin',
    period: 'Feb 2026 – present',
    role: 'Project lead',
    cover: '/covers/cascadeguard.jpg',
    tagline:
      'Cost-aware deepfake forensics: run cheap detectors first and forward only uncertain videos, instead of running every detector on every input.',
    tags: ['Deepfake detection', 'Cascade classifiers', 'Neyman–Pearson'],
    metrics: [
      { value: '54%', label: 'lower latency than MILP-optimal parallel fusion on Celeb-DF v2 (2,676 → 1,234 ms)' },
      { value: '26%', label: 'of the detector time of three-detector fusion at the same FRR (DFDC, 20 splits)' },
      { value: '9 / 9', label: 'independence-based designs that broke the FAR limit on their own calibration data' },
      { value: '5.58M', label: 'candidate cascades scored exactly in under one second' },
    ],
    problem:
      'No single deepfake detector is reliable across datasets, but running several on every video multiplies cost. A dual-threshold cascade stops as soon as one detector is confident. Its thresholds are usually set from each detector\'s own error curve, with the system error computed as if detectors failed independently. Deepfake detectors share training data and backbones, so is that shortcut safe, and how should a cascade be designed under a false-acceptance (FAR) limit?',
    approach: [
      'Three frozen DeepfakeBench detectors (Xception, UCF, SBI), scored on 4,704 DFDC and 518 Celeb-DF v2 videos.',
      'Cascade design as a Neyman–Pearson problem: minimize false rejections subject to FAR ≤ α and an optional time budget, over 15 detector orders and a threshold lattice.',
      'Exact joint-score replay: an integer score coding and 3-D prefix sums give the exact errors and stage reach of all 5,583,123 lattice candidates; an independent checker reproduced all 460 main-split evaluations.',
      'A covariance identity explains the error of the independence estimate, and a minimum-cut bound gives the lowest balanced error any monotone score rule can reach.',
      'Frozen protocol: code, settings and scores hashed before the held-out half was opened; 20 random splits, a Clopper–Pearson margin and Learn-Then-Test selection for FAR control.',
      'Parallel weighted fusion as a baseline, also solved as a MILP (HiGHS) with a grid-search warm start, per-video Big-M and dominance constraints.',
    ],
    diagram: `flowchart LR
  V[Video] --> D1[Detector 1]
  D1 -->|score < L₁| R1[Real]
  D1 -->|score ≥ H₁| F1[Fake]
  D1 -->|uncertain| D2[Detector 2]
  D2 -->|score < L₂| R2[Real]
  D2 -->|score ≥ H₂| F2[Fake]
  D2 -->|uncertain| D3[Detector 3<br/>threshold T]
  D3 --> O[Real / Fake]`,
    diagramNote: 'Most videos stop at an early stage, so the slowest detector only sees the hard cases.',
    results: [
      'On Celeb-DF v2 the best cascade reached FAR + FRR = 0.3354 at 1,234 ms per video, versus 0.3519 at 2,676 ms for MILP-optimal parallel fusion: 54% faster with a lower error.',
      'Measured per video, 11 of 12 cascade configurations exceeded the FAR predicted from single-detector curves, by up to 8.5×.',
      'Composing per-detector rates under independence understated FAR: all 9 independence-based designs exceeded the limit on their own calibration data (by 1.7–15.7 points), and on held-out DFDC in 20 of 20 splits.',
      'With a Clopper–Pearson margin, the cascade matched weighted three-detector fusion on DFDC (mean held-out FRR 61.8% for both) at 26% of the logged detector time and 45% of the single-protocol GPU forward time.',
      'Without a margin, every tuned method often exceeded the FAR limit on held-out data; Learn-Then-Test selection cut the cascade\'s exceedances from 54 to 18 of 180 split–limit pairs, at some cost in FRR.',
      'The geometric program of the original dual-threshold design was infeasible or chose a single detector for these detectors.',
      'On DFDC, most of the remaining error is score overlap that no monotone combination of the three detectors can remove (held-out HTER 30.1% vs. a bound of 25.0%).',
    ],
    myPart: [
      'Led the team and the cascade design.',
      'Optimized cascade order and dual thresholds; used coarse-to-fine grid search and MILP for parallel fusion.',
    ],
    stack: ['Python', 'NumPy', 'SciPy', 'scikit-learn', 'DeepfakeBench', 'HiGHS (MILP)'],
    links: [{ label: 'Repository', href: 'https://github.com/nia1003/deepfake-cascade-fusion' }],
    paper: {
      title: 'Cost-Aware Dual-Threshold Cascades of Deepfake Video Detectors: Exhaustive Joint-Score Replay Under a False-Acceptance Limit',
      status: 'Manuscript, 2026 · in preparation',
      pdf: '/papers/cascadeguard-manuscript.pdf',
    },
  },
  {
    slug: 'expertpilot',
    kind: 'research',
    start: '2025-07-01',
    tone: ['#f3d6ff', '#c9e4ff'],
    question: 'Early routing mistakes propagate through a chain of experts. Can a router learn to avoid them?',
    name: 'ExpertPilot',
    repo: 'expertpilot',
    org: 'Academia Sinica CITI · Dr. Chiu-Han Hsiao',
    period: 'Jul 2025 – Jan 2026',
    role: 'Research assistant',
    cover: '/covers/expertpilot.jpg',
    tagline:
      'Reinforcement-learning routing for mixture-of-experts models that penalizes early errors and the errors they propagate down the chain.',
    tags: ['Mixture of experts', 'Reinforcement learning', 'Optimization'],
    metrics: [
      { value: '0.9986', label: 'ROC-AUC with error-aware routing (MNIST)' },
      { value: '1.87%', label: 'equal error rate' },
    ],
    problem:
      'In a mixture-of-experts system, the router decides which expert sees each input. When experts can pass inputs along a chain, an early mistake costs more than a late one. The router should be trained with that in mind, under cost, latency and error-rate limits.',
    approach: [
      'Shared CNN encoder pre-trained and frozen; only the expert heads are trained, so experts differ only in what they specialize in.',
      'MLP router policy trained with REINFORCE as a single-step contextual bandit.',
      'Sequential variant: each expert accepts or rejects an input with dual confidence thresholds, and expert sequences are selected by dynamic programming under cost, latency and error-rate constraints.',
      'Compared against random routing on accuracy, routing balance (Gini, entropy) and calibration (ECE).',
    ],
    diagram: `flowchart LR
  X[Input] --> E[Shared CNN encoder<br/>frozen]
  E --> R[Router policy<br/>MLP]
  R -->|pick| X1[Expert 1]
  R --> X2[Expert 2]
  R --> X3[Expert k]
  X1 & X2 & X3 --> Y[Prediction]
  Y -.->|reward, early errors<br/>penalized more| R`,
    results: [
      'The best expert combination reached 0.9986 ROC-AUC and 1.87% EER on MNIST, found by dynamic programming within a budget of 2.2 time units.',
      'More experts are not always better: expert C alone had EER 0.0253, but A + B + C rose to 0.0641, because errors propagate along the chain.',
      'Budget has diminishing returns: from 1.1 to 2.5 units the number of feasible combinations grew from 3 to 15 while the best AUC barely moved.',
      'The learned router reached 98.9–99.1% accuracy where a fixed expert order reached 38.8–71.6%.',
      'A grid search over the two penalty weights found the best setting at λ_ep = 0.6 and λ_first = 0.5; performance changed smoothly around it.',
      'A budget sweep showed a sharp feasibility boundary at 1.0983 time units: above it AUC saturates near 0.9958, while accuracy keeps rising to 0.8948 at 1.9635 units.',
    ],
    myPart: [
      'Developed the RL router and the error-propagation objective.',
      'Co-developed the codebase with Iris Huang.',
    ],
    stack: ['Python', 'PyTorch', 'REINFORCE', 'Dynamic programming'],
    links: [{ label: 'Repository', href: 'https://github.com/nia1003/expertpilot' }],
    paper: {
      title: 'Structured Expert Selection in Mixture-of-Experts via Error Propagation Minimization',
      status: 'First author · submitted to ICML 2026, not accepted',
      pdf: '/papers/expertpilot-manuscript.pdf',
    },
  },
  {
    slug: 'taide-case-manager',
    kind: 'research',
    start: '2024-07-01',
    tone: ['#7f9be6', '#2b438d'],
    question: 'Case managers need oncology answers they can trace back to the hospital’s own leaflets.',
    name: 'TAIDE Case Manager',
    zh: 'TAIDE 個管師',
    repo: 'taide-case-manager',
    org: 'Academia Sinica CITI × Taichung Veterans General Hospital',
    period: 'Jul 2024 – Jul 2025',
    role: 'Research collaboration · data ingestion and vector search',
    cover: '/covers/taide-case-manager.jpg',
    tagline:
      'An oncology patient-education assistant that lets case managers retrieve source-traceable answers, and learns from their ratings.',
    tags: ['RAG', 'Healthcare', 'Vector search'],
    metrics: [
      { value: 'Source-linked', label: 'every answer points back to the leaflet it came from' },
      { value: 'Rating-aware', label: 'well-rated answers are reused; poorly rated ones are filtered out' },
    ],
    problem:
      'Oncology case managers answer the same patient questions again and again. The answers exist in the hospital’s patient-education leaflets, but finding the right passage takes time, and answers must be traceable to a source.',
    approach: [
      'Knowledge base: leaflets split into overlapping chunks, embedded and stored for retrieval; answers generated by TAIDE with a Traditional Chinese prompt.',
      'Feedback store (my part): every rated Q&A turn is chunked, embedded with mistral-embed and upserted into Qdrant with its query, response, sources, rating and timestamp.',
      'Retrieval filters on rating (reward_score above a threshold), so only well-rated answers return as extra context.',
    ],
    diagram: `flowchart LR
  subgraph KB[Knowledge base]
    A[Patient-education PDFs] --> B[Chunk + embed] --> D[(Vector DB)]
  end
  Q[Case manager question] --> F[Retriever]
  D --> F
  F --> G[TAIDE LLM answer]
  G --> H[Staff rating]
  subgraph FS[Feedback store · my part]
    H --> I[Chunk + mistral-embed] --> K[(Qdrant<br/>rating index)]
  end
  K -->|well-rated answers only| F`,
    results: [
      'Case managers can retrieve source-traceable material on breast, lung and colorectal cancer.',
      'Responses are indexed with ratings, sources and timestamps for reuse in future queries.',
    ],
    myPart: [
      'Built the data-ingestion and vector-search module: sentence- and size-based JSON chunking, Mistral embeddings, Qdrant upserts and cosine search with a rating filter.',
    ],
    stack: ['Python', 'Qdrant', 'mistral-embed', 'LangChain', 'TAIDE'],
    links: [{ label: 'Repository', href: 'https://github.com/nia1003/taide-case-manager' }],
  },
  {
    slug: 'ipb',
    kind: 'project',
    start: '2024-01-01',
    tone: ['#ffbcf9', '#d8c6ff'],
    question: 'Older adults on several prescriptions miss doses, and caregivers cannot tell when.',
    name: 'Intelligent Pill Butler',
    zh: 'IPB 智藥管家',
    repo: 'ipb-pill-butler',
    org: 'Coding101 · Silver Medal and Popularity Award',
    period: 'Jan 2024 – Mar 2024',
    role: 'Team lead',
    video: { id: 'XBxOqpzMrxI', captions: '/evidence/ipb-demo-en.json' },
    cover: '/covers/ipb.jpg',
    tagline:
      'A smart pillbox that sorts and dispenses pills, reminds by voice, and shows caregivers whether each dose was taken.',
    tags: ['Hardware', 'Computer vision', 'Web app'],
    metrics: [
      { value: '70+', label: 'caregivers tested it in a two-week NTUH workshop' },
      { value: 'Missed doses visible', label: 'a weight sensor logs each pickup for caregivers' },
    ],
    problem:
      'Older adults often manage several chronic prescriptions, and missed or wrong doses are common. Caregivers have to plan their own day around someone else’s medication schedule.',
    approach: [
      'A weight platform triggers a camera when one pill lands; a CNN identifies the pill and a motor routes it to its bin.',
      'At dose time a dispensing motor releases the pills, and a second weight sensor logs whether they were picked up.',
      'A Mandarin voice assistant gives reminders and answers questions about doses and side effects.',
      'MedApp, a web app for caregivers, shows prescriptions, dose schedules and retrieval records.',
    ],
    diagram: `flowchart LR
  A[Pill on scale] --> C[Camera + CNN<br/>identify pill]
  C --> D[Motor sorts<br/>into bin]
  D --> E[Dose time:<br/>dispense]
  E --> F[Weight sensor<br/>logs pickup]
  F --> G[MedApp<br/>caregiver dashboard]
  H[Voice assistant] -->|reminds| E`,
    results: [
      'Demonstrated to 70+ caregivers in a two-week hands-on workshop at National Taiwan University Hospital.',
      'Silver Medal and Popularity Award at Coding101; Third Place at the Tunghai University Sustainable Creation Hackathon.',
    ],
    myPart: [
      'Led the team and coordinated hardware–software integration.',
      'Built the MedApp caregiver web app (React, Express, MongoDB, JWT).',
    ],
    stack: ['Python', 'Arduino', 'CNN', 'React', 'Express', 'MongoDB'],
    links: [
      { label: 'Repository', href: 'https://github.com/nia1003/ipb-pill-butler' },
      { label: 'Demo video', href: 'https://youtu.be/XBxOqpzMrxI' },
    ],
  },
  {
    slug: 'foco',
    kind: 'project',
    start: '2026-02-01',
    tone: ['#474d66', '#1b1d2a'],
    question: 'Focus timers count minutes, but not why focus broke. Can an app measure that and turn it into advice people use?',
    name: 'FOCO',
    zh: 'Focus Companion',
    repo: 'foco-app',
    org: 'National Taiwan University · team project',
    period: 'Spring 2026',
    role: 'Team member',
    cover: '/covers/foco.jpg',
    phones: [
      { src: '/evidence/foco-demo-session.mp4', poster: '/evidence/foco-demo-session.jpg', label: 'Pet, focus session, reflection' },
      { src: '/evidence/foco-demo-stats.mp4', poster: '/evidence/foco-demo-stats.jpg', label: 'Tasks, stats, focus style' },
    ],
    tagline:
      'A focus-companion app that records how each session actually went (pauses, app switches, a short reflection), turns it into a personal focus style, and grows a pet as you focus.',
    tags: [],
    metrics: [
      { value: '4.27 / 5', label: 'overall satisfaction in a user survey (N = 11)' },
      { value: 'SUS 69', label: 'usability score from a 5-person think-aloud test (benchmark 68)' },
    ],
    problem:
      'Students and young workers lose focus to their phones: one notification and the study session is over. Timer apps count minutes but cannot tell you how often you were distracted, for how long, or which way of working suits you, because nothing objective is recorded.',
    approach: [
      'Tasks and focus sessions: the timer records pauses, leaving the app and actual focus time, not just the planned length.',
      'Micro-reflection after each session: completion, mood and distraction tags, kept short so people actually fill it in.',
      'Stats and focus style: daily and weekly history, task breakdown, a monthly calendar, and one of four focus types with distraction tips for that type.',
      'Motivation: a pet that gains XP and evolves from Lv.1 to Lv.5, shareable focus cards, and a live study room built on Supabase Realtime Presence.',
      'Built with Expo / React Native and Supabase (Postgres, Edge Functions, Auth, row-level security); a pet chatbot uses the Claude API. Developed test-first: 14 test suites.',
    ],
    diagram: `flowchart LR
  T[Task + timer] --> M[Session monitoring<br/>pauses · app switches]
  M --> R[Micro-reflection<br/>completion · mood · distraction tags]
  R --> E[Supabase edge function<br/>score + XP]
  E --> DB[(Postgres)]
  DB --> P[Pet levels up<br/>focus card]
  DB --> S[Stats + focus style<br/>personal tips]`,
    results: [
      'Survey (N = 11): 4.27 / 5 overall satisfaction; 91% found the focus-style diagnosis accurate or partly accurate; 82% understood their session better after reflecting; 45% had already changed how they work based on the tips.',
      'Usability test (5 users, think-aloud, 5 tasks): mean SUS 69, just above the 68 benchmark, with a wide spread (57.5–80).',
      'The test found three problems (low confidence when operating, moderate reasons to return, too many features at once for new users). Fixed so far: haptic feedback, an optional reflection with a clear skip, a gentler tone, and keyboard and layout bugs; next: a tutorial, a weekly report and a leave-app reminder.',
    ],
    myPart: ['Built and iterated on the app as a team member, including fixes from the usability test.'],
    stack: ['TypeScript', 'React Native', 'Expo', 'Supabase', 'Claude API'],
    links: [
      { label: 'Repository', href: 'https://github.com/nia1003/foco-app' },
      { label: 'Design analysis', href: 'https://github.com/nia1003/dsap_final' },
    ],
  },
]

export const PROJECTS: Project[] = [...ALL].sort((a, b) => b.start.localeCompare(a.start))

export type Publication = {
  title: string
  authors: string
  venue: string
  note: string
  href?: string
  pdf?: string
  site?: string
  firstPage?: string
}

export const PUBLICATIONS: Publication[] = [
  {
    title: 'Toward Human-Aligned Judgement of Speech Emotion Similarity',
    authors: 'Y.-S. Tsai, …, L.-C. Lee, H.-y. Lee',
    venue: 'ICASSP 2027',
    note: 'Co-author · under review',
    href: 'https://arxiv.org/abs/2609.32504',
    pdf: 'https://arxiv.org/pdf/2609.32504',
    site: 'arXiv',
    firstPage: '/evidence/pub-icassp.jpg',
  },
  {
    title: 'Assessing the Necessity and Impact of Localized Traditional Chinese Function Calling Benchmarks',
    authors: 'L.-C. Lee, C.-W. Lin, P.-C. Ho, D.-S. Shiu',
    venue: 'ROCLING 2024',
    note: 'First author · pp. 215–220',
    href: 'https://aclanthology.org/2024.rocling-1.26/',
    pdf: 'https://aclanthology.org/2024.rocling-1.26.pdf',
    site: 'ACL Anthology',
    firstPage: '/evidence/pub-rocling.jpg',
  },
]

export type Role = { org: string; place: string; title: string; period: string; points: string[]; project?: string }

export const EXPERIENCE: Role[] = [
  {
    org: 'NTU Speech Lab',
    place: 'Prof. Hung-yi Lee',
    title: 'Undergraduate Researcher',
    period: 'Feb 2026 – present',
    project: 'second-thoughts',
    points: [
      'Answer revision across reasoning steps in speech-language models (Second Thoughts).',
      'Annotations for SES-Bench / SES-Judge, a learned metric for speech emotion similarity (74.96% preference accuracy).',
    ],
  },
  {
    org: 'NTU IM Optimization Lab',
    place: 'Prof. Frank Yeong-Sung Lin',
    title: 'Undergraduate Researcher and Project Lead',
    period: 'Feb 2026 – present',
    project: 'cascadeguard',
    points: ['Cost-aware cascaded deepfake forensics (CascadeGuard).'],
  },
  {
    org: 'Academia Sinica, CITI',
    place: 'Dr. Chiu-Han Hsiao',
    title: 'Research Assistant',
    period: 'Jul 2024 – Jan 2026',
    project: 'expertpilot',
    points: [
      'RL routing for mixture of experts (ExpertPilot).',
      'Data ingestion and vector search for the TAIDE oncology education prototype with Taichung Veterans General Hospital.',
    ],
  },
  {
    org: 'MediaTek Research, Breeze Team',
    place: 'Taipei',
    title: 'Deep Learning Research Intern',
    period: 'May 2024 – Aug 2024',
    points: [
      'Built a Traditional Chinese function-calling benchmark later used to evaluate Breeze 2 (3B and 8B); published as first author at ROCLING 2024.',
      'Found language-dependent differences, e.g. GPT-4o scored 84% in Traditional Chinese vs 78% in English on multiple-function execution.',
    ],
  },
  {
    org: 'NTUAI Club',
    place: 'Taipei',
    title: 'Executive Director',
    period: 'Aug 2024 – present',
    points: [
      'AI literacy workshops on machine learning, RAG and prompting for 100+ participants; collaborations with LINE, ASUS, IBM and MediaTek.',
    ],
  },
  {
    org: 'ClinAI, NTU Creativity and Entrepreneurship Program',
    place: 'Hsinchu',
    title: 'Product and Development Lead',
    period: 'Sep 2023 – Jul 2024',
    points: [
      'Conversational assistant that explains health-screening reports in plain language; requirements from 300+ survey responses and clinic outreach.',
    ],
  },
]

export type Award = { what: string; when: string; wide?: boolean; certs?: { thumb: string; full: string; caption: string }[] }

export const AWARDS: Award[] = [
  {
    what: 'Second Place, NTUE Entrepreneurship Competition (ClinAI)',
    when: 'May 2024',
    wide: true,
    certs: [{ thumb: '/evidence/cert-ntue-sm.jpg', full: '/evidence/clin-ntue-award.jpg', caption: '2024 NTUE Innovation & Entrepreneurship Competition: receiving the prize (NT$20,000), 25 May 2024.' }],
  },
  {
    what: 'Silver Medal and Popularity Award, Coding101 (IPB)',
    when: 'Mar 2024',
    certs: [
      { thumb: '/evidence/cert-c101-silver-sm.jpg', full: '/evidence/ipb-cert-silver.jpg', caption: 'Coding101 2024: Silver Medal certificate, 16 March 2024.' },
      { thumb: '/evidence/cert-c101-pop-sm.jpg', full: '/evidence/ipb-cert-popularity.jpg', caption: 'Coding101 2024: Popularity Award certificate, 16 March 2024.' },
    ],
  },
  {
    what: 'Silver Medal, ATCC National Collegiate Business Case Competition (Taipei City Government case track)',
    when: 'Mar 2024',
    certs: [{ thumb: '/evidence/cert-atcc-silver-sm.jpg', full: '/evidence/cert-atcc-silver.jpg', caption: '21st ATCC National Collegiate Business Case Competition, Taipei City Government case track: Second Place, team Sparkool.' }],
  },
  {
    what: 'Third Place, Smart Healthcare, Tunghai University Sustainable Creation Hackathon',
    when: 'Dec 2023',
    wide: true,
    certs: [{ thumb: '/evidence/cert-tunghai-third-sm.jpg', full: '/evidence/cert-tunghai-third.jpg', caption: 'Sustainable Creation Hackathon, Tunghai University: Third Place prize (NT$10,000).' }],
  },
  {
    what: 'Academic Award (Top 5%), National Taiwan University',
    when: 'Fall 2023',
    certs: [{ thumb: '/evidence/cert-deans-list-sm.jpg', full: '/evidence/cert-deans-list.jpg', caption: 'National Taiwan University Dean’s List Award, first semester 2023–2024 (student ID blurred).' }],
  },
]

export const SKILLS: [string, string][] = [
  ['Languages', 'Python · C · C++ · TypeScript · JavaScript · SQL'],
  ['Machine learning', 'PyTorch · Hugging Face · scikit-learn · CUDA · OpenCV · librosa · Whisper'],
  ['LLM & optimization', 'LLM-as-a-judge · RAG · Qdrant · MILP · dynamic programming · RL'],
  ['Engineering', 'Linux · Docker · Git · FastAPI · Express · MongoDB · React · Expo · Supabase · Arduino'],
]
