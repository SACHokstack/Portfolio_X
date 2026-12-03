export const site = {
  name: 'Sachiv Chandramohan',
  role: 'AI Engineer',
  tagline: 'Medical AI → accelerated compute. Previously founding engineer @ Mednoia.',
  bio: "I'm Sachiv Chandramohan, an AI engineer working across medical AI and accelerated compute — from HeAR acoustic screening (0.8245 AUC) and multimodal TB systems to CUDA kernels and on-device inference. Previously founding engineer at Mednoia; I also freelance on production RAG and agent systems.",
  location: 'India · Remote',
  email: 'sachiv.csv@gmail.com',
  socials: [
    { label: 'github', href: 'https://github.com/SACHokstack' },
    { label: 'linkedin', href: 'https://linkedin.com/in/sachiv-c' },
    { label: 'huggingface', href: 'https://huggingface.co/sach3v' },
    { label: 'email', href: 'mailto:sachiv.csv@gmail.com' },
  ],
  stats: [
    { value: '0.8245', label: 'AUC acoustic screening' },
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
  description: string
  year: string
  tech: string[]
  github?: string
  link?: string
  extraLinks?: { label: string; href: string }[]
}

export type JobKind = 'fulltime' | 'freelance' | 'research' | 'opensource'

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
      'Owned the full experimentation pipeline for acoustic screening on Google HeAR embeddings + PyTorch classifier: 0.8245 AUC (78.7% sensitivity, 71.3% specificity). Built a robustness pipeline (event isolation, codec/noise/gain augmentation) lifting AUC 0.782 → 0.8245, and shipped inference via a Flask API.',
    kind: 'fulltime',
  },
  {
    company: 'Timmins Consulting',
    role: 'AI Engineer (Freelance)',
    period: 'May 2026 — Jun 2026',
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
      'Five merged PRs to the LMCache CLI: cache hit rates in `lmcache describe engine` and `describe kvcache`, reading per-L1 status maps in `describe kvcache`, and fixes so the CLI falls back from completions to chat only when completions is unsupported or a chat template is missing.',
    kind: 'opensource',
    link: 'https://github.com/LMCache/LMCache/pulls?q=is%3Apr+author%3ASACHokstack+is%3Amerged',
    prs: [
      { label: '#7042', href: 'https://github.com/LMCache/LMCache/pull/7042' },
      { label: '#6987', href: 'https://github.com/LMCache/LMCache/pull/6987' },
      { label: '#6592', href: 'https://github.com/LMCache/LMCache/pull/6592' },
      { label: '#6563', href: 'https://github.com/LMCache/LMCache/pull/6563' },
      { label: '#6349', href: 'https://github.com/LMCache/LMCache/pull/6349' },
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
]

export const projects: Project[] = [
  {
    slug: 'bigtb6',
    title: 'BigTB6 — multimodal TB screening',
    category: 'Medical AI',
    description:
      'Multimodal architecture fusing self-supervised HeAR acoustic embeddings with MedGemma + MedSigLIP vision-language models, with domain-aware expert routing for natural vs. forced coughs. 0.75 patient-level AUC, 5-fold CV across 33K samples. 2nd place, Agentic Track — MedGemma Impact Challenge ($5,000, 850+ teams).',
    year: '2026',
    tech: ['HeAR', 'MedGemma', 'MedSigLIP', 'PyTorch'],
    link: 'https://bigtb6.vercel.app',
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
      'YOLO11 lesion-detection pipeline (273 images → 362 crops, up to 0.553 mAP@50), then Gemma fine-tuned with LoRA + 4-bit quantization on a single RTX 3090 for offline vision-language classification with JAX-exported on-device deployment.',
    year: '2026',
    tech: ['YOLO11', 'Gemma', 'LoRA', 'JAX', '4-bit'],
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
      'Reproducible evaluation framework spanning 23 Indian languages and 13 scripts; fine-tuned a 237M-parameter MuRIL encoder for 50 entity types to study multilingual transfer and character-level leakage.',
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
      'Progressively-tiled CUDA GEMM kernels (memory hierarchy, register tiling, occupancy); extending to attention and inference optimization with a focus on CUDA and FlashAttention.',
    year: '2026',
    tech: ['CUDA', 'GEMM', 'FlashAttention'],
  },
]

export const skills: { name: string; category: string }[] = [
  { name: 'PyTorch & JAX', category: 'ML Frameworks' },
  { name: 'LoRA / QLoRA', category: 'Fine-tuning' },
  { name: 'RAG & Agents', category: 'LLM Engineering' },
  { name: 'CUDA & GEMM', category: 'Accelerated Compute' },
  { name: 'On-device inference', category: 'Deployment' },
  { name: 'Multilingual eval', category: 'Evaluation' },
]

export const achievements: string[] = [
  '2nd place, Agentic Track — Google Research × Kaggle MedGemma Impact Challenge ($5,000, 850+ teams)',
  'Midpoint & Small Prize — BIOxAI Hackathon, BioProtocol ($15,000, 5,000+ teams)',
  'Top 14 / 2,293 — NVIDIA-hosted hackathon · 3× national hackathon finalist',
  'Oracle Cloud Certified Architect',
]

export const posts: Post[] = []
