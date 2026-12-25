export const site = {
  name: 'Sachiv Chandramohan',
  role: 'AI Engineer',
  tagline: 'I trust a model when it holds up on real data, not when it tops the benchmark.',
  bio: "I'm Sachiv Chandramohan, an AI engineer working across medical AI and accelerated compute — from acoustic screening and multimodal TB systems to CUDA kernels and on-device inference. Previously founding engineer at Mednoia; I also freelance on production RAG and agent systems.",
  location: 'Bengaluru, India',
  email: 'sachiv.csv@gmail.com',
  socials: [
    { label: 'github', href: 'https://github.com/SACHokstack' },
    { label: 'linkedin', href: 'https://linkedin.com/in/sachiv-c' },
    { label: 'huggingface', href: 'https://huggingface.co/sach3v' },
    { label: 'email', href: 'mailto:sachiv.csv@gmail.com' },
  ],
  stats: [
    { value: '9', label: 'merged PRs in LMCache & vLLM-Omni' },
    { value: '$20K', label: 'hackathon winnings' },
    { value: '23', label: 'languages in eval bench' },
    { value: '1,400+', label: 'manuscripts in RAG' },
  ],
}

export type Post = {
  slug: string
  title: string
  date: string
  excerpt: string
}

export type Project = {
  slug: string
  title: string
  category: string
  /** Lead with what I did: the homepage only shows the first two lines. */
  description: string
  tradeoff: string
  award?: { text: string; href: string }
  year: string
  tech: string[]
  github?: string
  link?: string
  extraLinks?: { label: string; href: string }[]
}

export type JobKind = 'fulltime' | 'freelance' | 'research' | 'opensource' | 'education'

export type Job = {
  company: string
  role: string
  period: string
  location: string
  summary: string
  kind: JobKind
  link?: string
  prs?: { label: string; href: string }[]
}

export const jobGroups: { kind: JobKind; label: string }[] = [
  { kind: 'fulltime', label: 'Experience' },
  { kind: 'freelance', label: 'Freelance' },
  { kind: 'research', label: 'Research' },
  { kind: 'opensource', label: 'Open Source' },
  { kind: 'education', label: 'Education' },
]

// Source of truth: resume (Oct 2026).
export const jobs: Job[] = [
  {
    company: 'Zentinel',
    role: 'AI Engineer (Freelance)',
    period: 'Oct 2026 — Present',
    location: 'Remote',
    summary:
      'Shipping camera-based vitals for a patient app: a 30-second face scan processed with rPPG signal analysis extracts heart rate, HRV, and breathing rate — no band, no clip, just the phone. Built wellness score and stress-level indicators from the measured readings, and shipped blood pressure and oxygen saturation as honestly-labeled directional trends rather than clinical readings.',
    kind: 'freelance',
  },
  {
    company: 'Mednoia',
    role: 'Founding Engineer',
    period: 'Jun 2026 — Sep 2026',
    location: 'Seattle, WA',
    summary:
      'Owned the full experimentation pipeline for acoustic screening on Google HeAR embeddings + PyTorch classifier. Built a robustness pipeline (event isolation, codec/noise/gain augmentation) and shipped inference via a Flask API.',
    kind: 'fulltime',
  },
  {
    company: 'Timmins Consulting',
    role: 'AI Engineer (Freelance)',
    period: 'May 2026 — Aug 2026',
    location: 'Malaysia · Remote',
    summary:
      'Built a WhatsApp lead automation and conversational AI system for a Malaysian training company: hybrid RAG (semantic + BM25) over course content with grounded, source-cited answers; FastAPI webhook ingestion with conversation-state tracking and rule-based intent routing; safety filtering blocking unsupported claims and invalid pricing. Automated lead import from Meta Ads/Sheets and status-based outreach with send-window and retry controls.',
    kind: 'freelance',
    link: 'https://timmins-consulting.com/',
  },
  {
    company: 'ISSG & SpineDAO',
    role: 'AI Engineer (Freelance)',
    period: 'Sep 2025 — Dec 2025',
    location: 'France · Remote',
    summary:
      'Built production AI systems combining retrieval + generation over 1,400+ biomedical manuscripts, and automated research bots with Gemini File Search and the ElizaOS agent framework.',
    kind: 'freelance',
  },
  {
    company: 'Breast Cancer Prediction (DCE-MRI)',
    role: 'Research Intern, Medical Imaging',
    period: 'Jul 2025 — Sep 2025',
    location: 'Remote',
    summary:
      'Cut accelerator memory for a large 3D nnU-Net segmentation model by redesigning multi-channel inputs as single-channel, improving GPU training efficiency.',
    kind: 'research',
  },
  {
    company: 'LMCache',
    role: 'Contributor',
    period: 'Nov 2026 — Present',
    location: 'Open source',
    summary:
      'Seven merged PRs. In the CLI: cache hit rates in describe engine and describe kvcache, per-L1 status maps, API keys for authenticated servers, and correct fallback between the completions and chat endpoints. In the multiprocess server: recovery after lost KV cache events.',
    kind: 'opensource',
    link: 'https://github.com/LMCache/LMCache/pulls?q=is%3Apr+author%3ASACHokstack+is%3Amerged',
    prs: [
      { label: '#7599', href: 'https://github.com/LMCache/LMCache/pull/7599' },
      { label: '#7071', href: 'https://github.com/LMCache/LMCache/pull/7071' },
      { label: '#7042', href: 'https://github.com/LMCache/LMCache/pull/7042' },
      { label: '#6987', href: 'https://github.com/LMCache/LMCache/pull/6987' },
      { label: '#6592', href: 'https://github.com/LMCache/LMCache/pull/6592' },
      { label: '#6563', href: 'https://github.com/LMCache/LMCache/pull/6563' },
      { label: '#6349', href: 'https://github.com/LMCache/LMCache/pull/6349' },
    ],
  },
  {
    company: 'vLLM-Omni',
    role: 'Contributor',
    period: 'Dec 2026',
    location: 'Open source',
    summary:
      'Two merged PRs: Stable Audio 3 now loads from its Hugging Face ID alone, and garbage collection no longer breaks CUDA graph capture.',
    kind: 'opensource',
    link: 'https://github.com/vllm-project/vllm-omni/pulls?q=is%3Apr+author%3ASACHokstack+is%3Amerged',
    prs: [
      { label: '#11430', href: 'https://github.com/vllm-project/vllm-omni/pull/11430' },
      { label: '#11038', href: 'https://github.com/vllm-project/vllm-omni/pull/11038' },
    ],
  },
  {
    company: 'OpenMed',
    role: 'Contributor',
    period: 'Jun 2026',
    location: 'Open source',
    summary: 'Added a leakage heatmap by label × language for multilingual evaluation.',
    kind: 'opensource',
    prs: [{ label: '#725', href: 'https://github.com/maziyarpanahi/openmed/pull/725' }],
  },
  {
    company: 'Anna University (RCC), Coimbatore',
    role: 'B.Tech, AI & Data Science',
    period: '2022 — 2026',
    location: 'Coimbatore, TN',
    summary: 'Undergraduate degree in Artificial Intelligence & Data Science.',
    kind: 'education',
  },
  {
    company: 'IIT Madras',
    role: 'B.Sc. Data Science (Online)',
    period: '2022 — Present',
    location: 'Remote',
    summary: 'Online degree in Data Science alongside B.Tech.',
    kind: 'education',
  },
]

export const projects: Project[] = [
  {
    slug: 'bigtb6',
    title: 'BigTB6 — multimodal TB screening',
    category: 'Medical AI',
    award: {
      text: '2nd place, Agentic Workflow Prize — Google MedGemma Impact Challenge ($5,000, 850+ teams)',
      href: 'https://blog.google/innovation-and-ai/technology/health/med-gemma-impact-challenge/',
    },
    description:
      'Built the cough model for a multimodal TB screening app: two XGBoost classifiers on frozen HeAR embeddings, one for natural and one for forced coughs, averaged into one score per patient. Reached 0.75 patient-level AUC in 5-fold CV on 27,343 coughs from 123 patients. The app pairs it with MedGemma + MedSigLIP for images.',
    tradeoff:
      'Kept HeAR frozen and trained only small classifiers. Practical with 123 patients, but the embeddings never adapt to TB coughs.',
    year: '2026',
    tech: ['HeAR', 'MedGemma', 'MedSigLIP', 'XGBoost', 'TensorFlow'],
    github: 'https://github.com/SACHokstack/Hear--Cough-Finetuning',
    link: 'https://big-tb6.vercel.app',
    extraLinks: [
      {
        label: 'writeup',
        href: 'https://www.kaggle.com/competitions/med-gemma-impact-challenge/writeups/bigtb6#3413515',
      },
      {
        label: 'model',
        href: 'https://huggingface.co/sach3v/Domain_aware_dual_head_HEar',
      },
    ],
  },
  {
    slug: 'orca-g4',
    title: 'ORCA-G4 — on-device oral cancer screening',
    category: 'Medical Vision AI',
    description:
      'Built a YOLO11 lesion detector (273 images → 362 crops, up to 0.553 mAP@50 on 44 validation images) and fine-tuned Gemma with LoRA + 4-bit quantization on a single RTX 3090, exported to LiteRT to classify lesions offline on-device.',
    tradeoff:
      'Chose YOLO11n over the larger YOLO11s: a quarter of the parameters, and it scored higher on this small dataset (0.553 vs 0.486 mAP@50).',
    year: '2026',
    tech: ['YOLO11', 'Gemma', 'LoRA', 'LiteRT', '4-bit'],
    github: 'https://github.com/SACHokstack/orca-g4-lesion-detection',
    extraLinks: [
      {
        label: 'model',
        href: 'https://huggingface.co/sach3v/Gemma-4-e2b-custom-oral_cancer/tree/main',
      },
      {
        label: 'writeup',
        href: 'https://www.kaggle.com/competitions/gemma-4-good-hackathon/writeups/orca-g4#3458580',
      },
    ],
  },
  {
    slug: 'indicphi-bench',
    title: 'IndicPHI-Bench — multilingual eval framework',
    category: 'Evaluation',
    description:
      "Showed that six models tied on synthetic data found only 0.4% to 31.8% of names in real text. Built the evaluation framework behind it (23 languages, 13 scripts, 50 entity types) and fine-tuned the models on Sidharth1743's IndicPHI dataset.",
    tradeoff:
      'Picked MuRIL-base over MuRIL-large: slightly worse on the benchmark (0.45% vs 0.39% leakage), but 5.7× better at finding real names.',
    year: '2026',
    tech: ['MuRIL', 'Multilingual NER', 'Eval Harness'],
    github: 'https://github.com/SACHokstack/IndicPHI-Bench',
    extraLinks: [
      {
        label: 'model',
        href: 'https://huggingface.co/sach3v/indicphi-muril-pii',
      },
    ],
  },
  {
    slug: 'gpu-kernels',
    title: 'GPU kernel optimization / inference engineering',
    category: 'Systems',
    description:
      'Wrote CUDA matrix-multiply kernels one optimization at a time: naive, global-memory coalescing, then shared-memory tiling. Next: attention and FlashAttention.',
    tradeoff:
      'Prototyped each kernel on its own before adding it to the cuBLAS test harness. Quicker to learn from, but only the naive kernel is in the harness so far.',
    year: '2026',
    tech: ['CUDA', 'GEMM'],
    github: 'https://github.com/SACHokstack/SGEMM-optimization-ladder-',
  },
]

export const skills: { name: string; category: string }[] = [
  { name: 'PyTorch', category: 'ML Frameworks' },
  { name: 'LoRA / QLoRA', category: 'Fine-tuning' },
  { name: 'RAG & Agents', category: 'LLM Engineering' },
  { name: 'CUDA & GEMM', category: 'Accelerated Compute' },
  { name: 'On-device inference', category: 'Deployment' },
  { name: 'Multilingual eval', category: 'Evaluation' },
]

export const achievements: { text: string; href?: string }[] = [
  {
    text: '2nd place, Agentic Workflow Prize — Google Research × Kaggle MedGemma Impact Challenge ($5,000, 850+ teams)',
    href: 'https://blog.google/innovation-and-ai/technology/health/med-gemma-impact-challenge/',
  },
  {
    text: "Midpoint Prize (SpineDAO's Chronos) & Small Prize — Bio x AI Hackathon, Bio Protocol ($15,000)",
    href: 'https://www.bio.xyz/blog/midpoint-winners-of-the-bio-x-ai-hackathon-these-are-the-projects-driving-agentic-science-forward',
  },
  { text: 'Top 14 / 2,293 — NVIDIA-hosted hackathon · 3× national hackathon finalist' },
  { text: 'Oracle Cloud Certified Architect' },
]

export const posts: Post[] = []
