// Real outputs from each project (repos, lab notebooks, papers), grouped by the section they support.
export type EvTable = { kind: 'table'; half?: boolean; caption: string; head: string[]; rows: string[][]; note?: string }
export type EvFigure = { kind: 'figure'; src: string; caption: string; title?: string; half?: boolean }
export type EvPhones = { kind: 'phones'; half?: boolean; items: { src: string; caption: string }[] }
export type EvVideo = { kind: 'video'; id: string; caption: string }
export type EvGallery = { kind: 'gallery'; title?: string; caption?: string; items: { src: string; caption: string }[] }
export type EvDeck = { kind: 'deck'; half?: boolean; title?: string; caption?: string; slides: { src: string; caption: string }[] }
export type EvClip = { kind: 'clip'; src: string; poster: string; title?: string; caption: string; half?: boolean }
export type EvBlock = EvTable | EvFigure | EvPhones | EvVideo | EvGallery | EvDeck | EvClip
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
    question: [
      {
        kind: 'table',
        half: true,
        caption: 'Four limits of current MoE and cascade routing.',
        head: ['Problem', 'What goes wrong'],
        rows: [
          ['Irrevocable errors', 'An early expert that is confidently wrong ends the chain; later experts never see the input'],
          ['Expert collapse', 'A few experts take most of the traffic and the rest stay under-trained'],
          ['Rigid thresholds', 'A single accept/escalate cutoff cannot handle the uncertain middle zone'],
          ['No global view', 'Routing is decided locally per input, not as a whole path under a budget'],
        ],
      },
      {
        kind: 'figure',
        half: true,
        src: '/evidence/ep-expert-roc.png',
        title: 'No single expert is reliable on its own',
        caption: 'ROC curves of the three binary experts, each specialised in a subset of digits ({0,5,8}, {1,3,7}, {2,4,6,9}): AUC 0.68, 0.59 and 0.64 on the whole test set. Which expert sees an input, and in what order, decides the outcome.',
      },
    ],
    method: [
      {
        kind: 'table',
        caption: 'Formulation: expert selection as a constrained optimization problem.',
        head: ['Part', 'Design'],
        rows: [
          ['Objective', 'Minimise estimated error propagation along the expert sequence, together with expected error and resource cost'],
          ['Gating', 'Each expert i has a high threshold αᵢ (accept) and a low threshold βᵢ; inputs in between are passed to the next expert'],
          ['Solver', 'Dynamic programming over expert sequences, analogous to a multi-constrained knapsack, within a time budget'],
          ['Decoupling', 'Expert reliability is estimated during training; routing at inference is a deterministic optimisation, so budgets change without retraining'],
        ],
      },
      {
        kind: 'table',
        half: true,
        caption: 'Three experiments.',
        head: ['Experiment', 'Question'],
        rows: [
          ['Cost sensitivity', 'Given different expert costs, does the orchestrator prefer cheaper combinations?'],
          ['Error-propagation penalty', 'Raising the penalty λ_ep: does EER fall and AUC rise?'],
          ['Budget sweep', 'Shrinking the total budget: where do feasible solutions run out?'],
        ],
      },
    ],
    results: [
      {
        kind: 'table',
        half: true,
        caption: 'Key findings from the experiments.',
        head: ['Finding', 'Evidence'],
        rows: [
          ['Best combination', 'ROC-AUC 0.9986, EER 0.0187, found within 2.2 time units'],
          ['More experts can hurt', 'Expert C alone: EER 0.0253; A + B + C: EER 0.0641'],
          ['Budget has diminishing returns', 'Budget 1.1 → 2.5: feasible combinations 3 → 15, best AUC almost unchanged'],
          ['The penalty shapes routing', 'With a higher error penalty the orchestrator avoids high-EER experts such as A'],
        ],
        note: 'MNIST testbed. Once the core expert fits in the budget it supplies most of the performance; extra budget mainly adds redundant combinations.',
      },
      {
        kind: 'table',
        caption: 'Accuracy on the MNIST test set (10,000 images) for a three-expert chain: fixed order vs. learned router.',
        head: ['Dual thresholds (α, β)', 'Fixed order', 'Learned router'],
        rows: [
          ['0.7, 0.3', '52.0%', '99.1%'],
          ['0.9, 0.3', '71.6%', '98.9%'],
          ['0.9, 0.7', '38.8%', '98.9%'],
        ],
        note: 'With the router, 99.8% of inputs are decided at the first step and 99.3% of those decisions are correct (fixed order ABC: 68.8% and 41.3%), so errors rarely propagate down the chain.',
      },
      {
        kind: 'figure',
        src: '/evidence/ep-cm-fixed.png',
        title: 'Fixed order: errors pile up at the first expert',
        caption: 'Per-expert confusion matrices with a fixed order (α = 0.7, β = 0.3). Expert A accepts 4,036 inputs it should have passed on, and these errors propagate down the chain.',
      },
      {
        kind: 'figure',
        src: '/evidence/ep-cm-router.png',
        title: 'Learned router: almost every input reaches the right expert first',
        caption: 'Same thresholds with the learned router: false accepts drop to 24, 27 and 23 per expert.',
      },
      {
        kind: 'figure',
        half: true,
        src: '/evidence/ep-order-dist.png',
        title: 'The router uses all six orders',
        caption: 'Expert order chosen by the router for the 10,000 test inputs. It does not collapse to one fixed order: each order is used for 10–20% of inputs, depending on the input.',
      },
    ],
  },

  'breeze-function-calling': {
    question: [
      {
        kind: 'table',
        half: true,
        caption: 'Share of the pretraining corpus by language (cited in the paper).',
        head: ['Language', 'Share'],
        rows: [
          ['English', '89.7%'],
          ['Chinese', '0.13%'],
        ],
        note: 'With so little Chinese training data, a model that calls tools well in English may not do so in Traditional Chinese, and no benchmark could check.',
      },
    ],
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
        note: 'Built on Gorilla’s APIBench methodology. Queries and reference answers were localized for Taiwanese usage: ROC calendar dates, local addresses and phone numbers, names and domain terms.',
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
        src: '/evidence/breeze-radar.png',
        title: 'All nine categories at a glance',
        caption: 'Paper Figure 1: per-category accuracy of the four models on the Traditional Chinese benchmark (left) and the English Berkeley Function Calling Leaderboard (right). The Chinese shapes are smaller and less even.',
      },
      {
        kind: 'figure',
        src: '/evidence/breeze-zh-vs-en.png',
        title: 'Traditional Chinese vs. English, per model',
        caption: 'Paper Figure 2. Light: Traditional Chinese; dark: English. The gap widens on harder tasks such as parallel-multiple calls, but not everywhere (GPT-4o multiple-exec: 84% vs. 78%).',
      },
      {
        kind: 'table',
        caption: 'Used to evaluate MediaTek Breeze 2: results on the Function Calling Leaderboard for ZHTW, reproduced from the Breeze 2 technical report (arXiv 2501.13921, Table 7). Accuracy in %.',
        head: ['Model', 'Overall', 'AST simple', 'AST parallel-multiple', 'Exec simple', 'Relevance'],
        rows: [
          ['Breeze2 8B', '80', '84', '67', '89', '76'],
          ['Breeze2 3B', '76', '82', '66', '89', '65'],
          ['Gorilla OpenFunctions v2 (7B)', '76', '85', '68', '92', '54'],
          ['GPT-4o-mini', '81', '86', '78', '88', '67'],
        ],
        note: 'The report cites the leaderboard as Lee et al. (2024) and concludes that Breeze2 8B is comparable to GPT-4o-mini in Traditional Chinese.',
      },
      {
        kind: 'figure',
        src: '/evidence/breeze2-press.jpg',
        title: 'MediaTek’s announcement (Feb 14, 2025)',
        caption: 'MediaTek Research open-sourced the Breeze 2 models (3B for phones, 8B for PCs), a Taiwanese-accent TTS model and an Android app. Function calling, the capability my benchmark measures, is one of the three headline features. Source: MediaTek blog, linked above.',
      },
    ],
  },

  'taide-case-manager': {
    question: [
      {
        kind: 'figure',
        half: true,
        src: '/evidence/taide-title.jpg',
        title: 'The project',
        caption: 'Title slide of the project briefing by Dr. Chiu-Han Hsiao, Academia Sinica CITI (March 2025): advanced applications of the TAIDE trustworthy generative-AI dialogue engine in medical health education.',
      },
      {
        kind: 'figure',
        half: true,
        src: '/evidence/taide-twin-title.jpg',
        title: 'Case Manager Twin',
        caption: 'Earlier project slide from Academia Sinica CITI with Taichung Veterans General Hospital: a TAIDE assistant acting as a digital twin of the case manager for major-illness patients.',
      },
    ],
    method: [
      {
        kind: 'figure',
        src: '/evidence/taide-rag-flow.png',
        title: 'Modified RAG flow (my design)',
        caption: 'Seven steps: read and extract the leaflet PDFs, chunk them, embed, build the vector store; embed the user query, retrieve related chunks by cosine similarity or MMR, generate the answer with TAIDE, then show it and log the user’s feedback as JSON.',
      },
      {
        kind: 'figure',
        src: '/evidence/taide-schedule.jpg',
        title: 'System flow and 2025 plan',
        caption: 'Official system flow from Dr. Hsiao’s lab: user input → data retrieval (embeddings, vector store) over external reference data → prompt injection → TAIDE → output. Boxes show the 2025 plan: traditional Chinese medicine data, algorithm optimization, a mobile app with end-to-end encryption, RLHF, speech-to-text and field validation. My work was in the retrieval stage.',
      },
      {
        kind: 'figure',
        src: '/evidence/taide-feedback-store.png',
        title: 'The feedback store I built',
        caption: 'Rated Q&A turns are chunked, embedded and written to Qdrant; search returns only answers rated above a threshold.',
      },
      {
        kind: 'deck',
        title: 'Turning hospital leaflets into retrievable text',
        caption: 'From our team’s system integration report to Academia Sinica (Dec 2024). Leaflet PDFs are parsed with Azure Document Intelligence’s layout model into Markdown, split by headings, and then chunked. Chunking was refined from 500 characters with no overlap to 1,000 with 200 overlap, so neighbouring chunks keep their context.',
        slides: [
          { src: '/evidence/taide-azure-layout.jpg', caption: 'Azure Document Intelligence Studio: a hospital patient leaflet parsed by the layout model, with the Markdown output on the right.' },
          { src: '/evidence/taide-chunk-output.jpg', caption: 'The parsed leaflet split into chunks with page and header metadata, ready for embedding into Chroma.' },
          { src: '/evidence/taide-feedback-loop.jpg', caption: 'Planned loop: queries and answers from ask_with_prompt.py are logged to feedback_log.json; once enough rated pairs are collected they are used to train TAIDE (RLHF).' },
        ],
      },
    ],
    results: [
      {
        kind: 'deck',
        title: 'The chatbot answering patient questions',
        caption: 'Test cases from the report: patients’ questions after breast-cancer surgery and during chemotherapy, answered by TAIDE from the retrieved leaflet passages (Streamlit interface).',
        slides: [
          { src: '/evidence/taide-qa-1.jpg', caption: 'The surgical drain is blocked and the insertion site is red: what should I do?' },
          { src: '/evidence/taide-qa-2.jpg', caption: 'After surgery my breast feels hard and tight: what should I do?' },
          { src: '/evidence/taide-qa-3.jpg', caption: 'After breast-cancer surgery, can I eat sesame-oil chicken, mutton stew or ginger duck?' },
          { src: '/evidence/taide-qa-4.jpg', caption: 'How should I handle diarrhoea after chemotherapy?' },
          { src: '/evidence/taide-qa-5.jpg', caption: 'How do I deal with poor appetite during chemotherapy?' },
          { src: '/evidence/taide-qa-6.jpg', caption: 'I feel very tired after chemotherapy: what should I do?' },
        ],
      },
      {
        kind: 'table',
        caption: 'Feedback from case managers at Taichung Veterans General Hospital after the demo on Nov 19, 2024 (summarized from the report).',
        head: ['Area', 'What the case managers asked for'],
        rows: [
          ['Accuracy', 'Answer only from the leaflets; if unsure, say “I don’t know” and refer the patient to the right unit'],
          ['Knowledge base', 'Expand it, update it yearly, and draw on more roles (ward nurses, anaesthesia nurses, recovery specialists)'],
          ['Terminology', 'Keep medical terms such as “radiation therapy” as one concept; suggest corrections for misspelled names'],
          ['Conversation', 'Follow multi-turn context (e.g. “Can I eat fish?” after “eat high-protein food”)'],
          ['Usability', 'Fast interface, adjustable font size for older patients, a quick-help guide, voice input'],
          ['Scope', 'Avoid questions that depend on changing policy, such as insurance coverage or eligibility for specific surgery'],
        ],
        note: 'The request to let staff rate answers and feed them back to the model is what the rated feedback store (Method) addresses.',
      },
      {
        kind: 'figure',
        src: '/evidence/taide-mmr-vs-cosine.jpg',
        title: 'Retrieval strategies compared',
        caption: 'Development screenshot: the passages returned for the same question by MMR retrieval (left) and by cosine-similarity retrieval (right), used to choose the retrieval strategy.',
      },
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
    question: [
      {
        kind: 'figure',
        half: true,
        src: '/evidence/ipb-why.jpg',
        title: 'Why medication management',
        caption: 'From the team’s Coding101 deck: medication safety affects patients directly, adds to caregivers’ load, and drives up healthcare costs.',
      },
    ],
    method: [
      {
        kind: 'deck',
        half: true,
        title: 'How the pillbox works',
        caption: 'Five slides from the team’s Coding101 deck: the three parts, the prototype, both halves of the box, and MedApp.',
        slides: [
          { src: '/evidence/ipb-features.jpg', caption: 'Three parts: automatic sorting and dispensing; an AI voice assistant; MedApp for caregivers.' },
          { src: '/evidence/ipb-prototype.jpg', caption: 'Working prototype: image recognition and weight sensing sort each pill; the box dispenses on a computer command and logs each dose.' },
          { src: '/evidence/ipb-box-top.jpg', caption: 'Top half: a funnel drops one pill onto a weighing platform; an image model identifies it and a push motor routes it to its bin.' },
          { src: '/evidence/ipb-box-bottom.jpg', caption: 'Bottom half: at dose time a dispensing motor releases the pills; a weight sensor in the tray records each dose taken.' },
          { src: '/evidence/ipb-medapp.jpg', caption: 'MedApp (my part), built with React, Express and MongoDB: current time, active prescriptions, and the medicines and doses due in each time slot.' },
        ],
      },
    ],
    results: [
      {
        kind: 'deck',
        title: 'At Coding101, March 2024',
        caption: 'The working pillbox, MedApp and the team’s poster at the exhibition, and the award ceremony.',
        slides: [
          { src: '/evidence/ipb-booth-demo.jpg', caption: 'The exhibition table: the pillbox on the left, MedApp running on the laptop, the project deck on the tablet.' },
          { src: '/evidence/ipb-booth.jpg', caption: 'The booth with the project poster: smart pillbox, AI voice assistant and MedApp.' },
          { src: '/evidence/ipb-demo.jpg', caption: 'Demonstrating the pillbox and the app to visitors.' },
          { src: '/evidence/ipb-award.jpg', caption: 'The team receiving the Silver Medal (NT$20,000).' },
        ],
      },
      {
        kind: 'figure',
        half: true,
        src: '/evidence/ipb-cert-silver.jpg',
        title: 'Certificate: Silver Medal',
        caption: '2024 Coding101 University Programming Competition, Silver Medal for “IPB Intelligent Pill Butler: smart pillbox and generative-AI application”, 16 March 2024.',
      },
      {
        kind: 'figure',
        half: true,
        src: '/evidence/ipb-cert-popularity.jpg',
        title: 'Certificate: Popularity Award',
        caption: 'The same competition’s Popularity Award for the IPB team (Liang-Chieh Lee and five teammates), 16 March 2024.',
      },
      {
        kind: 'figure',
        src: '/evidence/cert-tunghai-third.jpg',
        title: 'Third Place, Sustainable Creation Hackathon',
        caption: 'Tunghai University Sustainable Creation Hackathon, Smart Healthcare track: Third Place prize (NT$10,000), December 2023.',
      },
    ],
  },

  foco: {
    question: [
      {
        kind: 'deck',
        half: true,
        title: 'The problem',
        caption: 'From the team’s Milestone 3 deck: phone distractions, focus that cannot be measured, and no objective record to adjust by.',
        slides: [
          { src: '/evidence/foco-s-problem.jpg', caption: 'Background: three problems, the target users (students and workers aged 18–35) and the value proposition.' },
        ],
      },
    ],
    method: [
      {
        kind: 'deck',
        half: true,
        title: 'Features and architecture',
        caption: 'Five slides: tasks and session monitoring, stats and focus types, the live study room, the pet, and the system architecture.',
        slides: [
          { src: '/evidence/foco-s-task.jpg', caption: 'Tasks and focus: the timer records pauses, leaving the app and actual focus time.' },
          { src: '/evidence/foco-s-stats.jpg', caption: 'Stats: totals, daily and weekly history, breakdown by task, ranking, a monthly calendar, and four focus types with tailored tips.' },
          { src: '/evidence/foco-s-room.jpg', caption: 'Study room: see who else is focusing right now, built on Supabase Realtime Presence with no stored history.' },
          { src: '/evidence/foco-s-pet.jpg', caption: 'Pet and focus card: focus turns into XP, the pet evolves from Lv.1 to Lv.5, and sessions become shareable cards.' },
          { src: '/evidence/foco-s-arch.jpg', caption: 'Architecture: Expo / React Native frontend; Supabase Postgres, Edge Functions, Auth, Realtime and row-level security; Claude API pet chatbot and focus-style analysis.' },
        ],
      },
      {
        kind: 'table',
        half: true,
        caption: 'Test-first development: 14 test suites in six groups.',
        head: ['Group', 'What is tested'],
        rows: [
          ['Backend · API contracts', 'Session service, session-complete contract, session tracking'],
          ['Stores · Auth', 'App stores, auth profile'],
          ['Analytics', 'Focus personality, focus-tracking read model'],
          ['UI · Timer', 'Components, theme, timer pause'],
          ['Reflection', 'Reflection submit flow'],
        ],
      },
    ],
    results: [
      {
        kind: 'table',
        half: true,
        caption: 'User survey (N = 11, university students aged 20–25).',
        head: ['Measure', 'Result'],
        rows: [
          ['Overall satisfaction', '4.27 / 5'],
          ['Focus-style diagnosis accurate or partly accurate', '91%'],
          ['Understood the session better after reflecting', '82%'],
          ['Already changed how they work from the tips', '45%'],
        ],
        note: '10 questions (8 multiple choice, 2 open), shared on social media and among friends.',
      },
      {
        kind: 'table',
        half: true,
        caption: 'Usability test: System Usability Scale (5 users, think-aloud, 5 tasks).',
        head: ['User', 'SUS'],
        rows: [
          ['User 1', '62.5'],
          ['User 2', '75'],
          ['User 3', '57.5'],
          ['User 4', '80'],
          ['User 5', '70'],
          ['Mean (benchmark 68)', '69'],
        ],
        note: 'Tasks: first use, pause and resume, reflection and reward, pet interaction, reviewing stats. Five users find about 85% of usability problems (Nielsen).',
      },
      {
        kind: 'table',
        caption: 'After the tests: what was fixed, and what is planned.',
        head: ['Fixed from user reports', 'Planned next'],
        rows: [
          ['Haptic feedback on buttons', 'Tutorial for first use'],
          ['Reflection made optional, with a clear skip', 'Pet emotional feedback'],
          ['Gentler, encouraging tone in the app', 'Basic weekly report'],
          ['Keyboard dismiss on the timer; task form no longer hidden by the keyboard', 'Reminder when leaving the app'],
          ['Debounced pet swipe on the home screen', 'Pet evolution, social features, low-pressure mode'],
        ],
        note: 'The test showed three problems: users understood screens but were unsure their actions worked, reasons to come back were moderate, and many features at once weighed on new users.',
      },
    ],
  },

  clinai: {
    question: [
      {
        kind: 'deck',
        half: true,
        title: 'The gap ClinAI addresses',
        caption: 'Three slides from the team’s final pitch on why screening results go unused.',
        slides: [
          { src: '/evidence/clin-stat-abnormal.jpg', caption: 'Over 70% of adults aged 45+ show an abnormal result in a health check each year.' },
          { src: '/evidence/clin-stat-preventive.jpg', caption: 'Only 27% use government preventive care and have their report explained.' },
          { src: '/evidence/clin-stat-7min.jpg', caption: 'A doctor has about 7 minutes per patient: too little to plan personal improvements.' },
        ],
      },
    ],
    method: [
      {
        kind: 'deck',
        title: 'Partner clinic: Kangde Clinic, Hsinchu',
        caption: 'A family-medicine clinic that offers health screening and report consultations; the team worked with it to learn which questions patients actually ask about their reports.',
        slides: [
          { src: '/evidence/clin-kangde-1.jpg', caption: 'Kangde Clinic (康德診所), a family clinic in Hsinchu that offers screening-report follow-up consultations.' },
          { src: '/evidence/clin-kangde-2.jpg', caption: 'The clinic front, listing its screening and follow-up services.' },
          { src: '/evidence/clin-kangde-app.jpg', caption: 'The clinic’s own patient app.' },
        ],
      },
      {
        kind: 'deck',
        half: true,
        title: 'Product design',
        caption: 'The chatbot flow on Breeze-7B and the three main app screens.',
        slides: [
          { src: '/evidence/clin-flow.jpg', caption: 'Flow: the user’s question and documents (screening report, prescription) are parsed for keywords, combined with a user database and a health-knowledge database, and answered by the Breeze-7B language model.' },
          { src: '/evidence/clin-app-qa.jpg', caption: 'Health questions answered instantly.' },
          { src: '/evidence/clin-app-plan.jpg', caption: 'A personal health plan from prescription details after a visit.' },
          { src: '/evidence/clin-app-report.jpg', caption: 'A complex screening report explained, with ongoing follow-up.' },
        ],
      },
    ],
    results: [
      {
        kind: 'deck',
        half: true,
        title: 'Validation',
        caption: 'MVP feedback from test users and interviews that shaped the business model.',
        slides: [
          { src: '/evidence/clin-mvp.jpg', caption: 'MVP feedback: test users aged 48 and 51 found the analysis personal and the questions helpful, and said the chatbot made healthy living feel easier.' },
          { src: '/evidence/clin-validation.jpg', caption: 'Interview quotes: an HR lead at a foreign bank sees employee health as the basis of sustained productivity; a hospital screening doctor needs to answer patients’ questions within limited consultation time.' },
        ],
      },
      {
        kind: 'phones',
        half: true,
        items: [{ src: '/evidence/clin-chat-demo.mp4', caption: 'MVP: a real conversation with the ClinAI chatbot (screen recording)' }],
      },
      {
        kind: 'figure',
        half: true,
        src: '/evidence/clin-ntue-award.jpg',
        title: '2024 NTUE Innovation & Entrepreneurship Competition',
        caption: 'Receiving the team’s prize (NT$20,000) at National Taipei University of Education, 25 May 2024.',
      },
      {
        kind: 'phones',
        half: true,
        items: [{ src: '/evidence/clin-ntue-award.mp4', caption: 'At the award ceremony' }],
      },
      {
        kind: 'deck',
        half: true,
        title: 'D-Day exhibition and the team',
        caption: 'The ClinAI poster at the NTU Creativity and Entrepreneurship Program D-Day, with visitors’ sticky-note feedback, and the team.',
        slides: [
          { src: '/evidence/clin-dday-1.jpg', caption: 'The ClinAI poster at D-Day (spring 2024), with sticky notes from visitors: “Better than ChatGPT”, “health-report analysis”, “LINE AI bot”, “personalized advice”.' },
          { src: '/evidence/clin-dday-me-1.jpg', caption: 'With the poster at the exhibition.' },
          { src: '/evidence/clin-dday-me-2.jpg', caption: 'Presenting ClinAI to visitors.' },
          { src: '/evidence/clin-dday-2.jpg', caption: 'The exhibition floor.' },
          { src: '/evidence/clin-team.jpg', caption: 'The ClinAI team.' },
        ],
      },
      {
        kind: 'figure',
        half: true,
        src: '/evidence/cert-cep-merit.jpg',
        title: 'Certificate of Merit, NTU Creativity and Entrepreneurship Program',
        caption: 'Merit award for the ClinAI final presentation, academic year 2023–24, signed by the program director (4 June 2024).',
      },
    ],
  },

}
