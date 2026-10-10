// Public profile README fetched 2026-10-06. Research/archive: original portfolio.
// https://github.com/ShubhamBaghel309/ShubhamBaghel309/blob/main/README.md
export const profile = {
  name: 'Shubham Baghel', email: 'shubhambaghel307@gmail.com',
  github: 'https://github.com/ShubhamBaghel309',
  linkedin: 'https://www.linkedin.com/in/shubham-baghel-478266310/',
  readme: 'https://github.com/ShubhamBaghel309/ShubhamBaghel309/blob/main/README.md',
  resume: 'https://drive.google.com/file/d/1ZFFStNjPwO_9q2mMDZJRTcXmu2dD-esU/view?usp=sharing',
  college: 'NIT Kurukshetra',
  degree: 'B.Tech in Artificial Intelligence & Machine Learning (4th Year Undergrad)',
  upcomingRole: 'Software Engineering Intern at IndiaMART (Winter 2026)',
  internshipExp: '6 months AI Engineering Internship Experience',
  freelancing: '3 Freelance Projects Delivered',
  prognovaSite: 'https://prognovahealth.com',
};

export type Project = {
  id: string; title: string; category: string; description: string;
  technologies: string[]; detail: string; features: string[];
  link: string; linkLabel: string; image: string;
};

export const projects: Project[] = [
  {
    id: 'shopping', title: 'A shopping assistant that understands.',
    category: 'Agentic AI · Flipkart GRiD 8.0',
    description: 'From a spoken request to a relevant shortlist. An agentic shopping assistant with hybrid retrieval and deterministic tool routing.',
    technologies: ['LLMs', 'Hybrid retrieval', 'Voice search'],
    detail: 'Built for the Flipkart GRiD 8.0 AI Engineering Track, where our team became National Runner-Up. The system combines intent extraction, session-aware context, hybrid retrieval, and deterministic routing to turn conversational requests into useful shopping results.',
    features: ['LLM intent extraction with session-aware state', 'Deterministic routing between tools', 'Hybrid keyword and vector retrieval', 'Multilingual voice search', 'Reported evaluation: Slot F1 0.985, NDCG@5 0.651, task completion 0.98, hallucination rate below 0.1%'],
    link: 'https://github.com/ShubhamBaghel309/Grid8.0_Quadrents', linkLabel: 'View repository',
    image: '/images/projects/shopping-assistant.jpg',
  },
  {
    id: 'prognova', title: 'A clearer path to care.',
    category: 'Product in development · Prognova Health',
    description: 'Building a conversational medical-travel platform that connects treatment discovery with the practical details of a patient’s journey.',
    technologies: ['Conversational AI', 'Care coordination', 'Product design'],
    detail: 'I am building Prognova Health as a freelance AI/ML builder to help patients explore medical travel with clearer information and personalized coordination. Nova is the conversational entry point for understanding treatment needs, budget, language, and travel preferences.',
    features: ['Treatment discovery and verified-provider coordination', 'Customizable stay, transfers, and companion support', 'Medical-visa and travel-readiness guidance', 'Separate treatment and travel cost information', 'Roadmap: secure payments, milestone workflows, reviews, and consent-based patient stories'],
    link: 'https://prognovahealth.com', linkLabel: 'Visit Prognova',
    image: '/images/projects/prognova-health.jpg',
  },
  {
    id: 'minigpt', title: 'Mini GPT. Built from first principles.',
    category: 'Deep learning · Model architecture',
    description: 'A 124M-parameter transformer built from scratch in PyTorch and trained on Shakespeare text.',
    technologies: ['PyTorch', 'Transformers', 'Python'],
    detail: 'An exploration of what happens beneath a language model’s API: a transformer implementation with tokenization, multi-head self-attention, positional embeddings, residual connections, and layer normalization.',
    features: ['124M-parameter transformer architecture', 'Multi-head self-attention', 'Positional embeddings and residual connections', 'Layer normalization', 'Training on Shakespeare text'],
    link: 'https://github.com/ShubhamBaghel309/MiniGPT', linkLabel: 'View repository',
    image: '/images/projects/minigpt-architecture.jpg',
  },
  {
    id: 'diffusion', title: 'Exploring age through diffusion.',
    category: 'Generative vision · Fine-tuning',
    description: 'Prompt-driven facial age progression with Stable Diffusion XL, DreamBooth LoRA, and Hugging Face Diffusers.',
    technologies: ['SDXL', 'DreamBooth LoRA', 'Diffusers'],
    detail: 'A facial-aging system combining DreamBooth LoRA fine-tuning with CLIP text encoding, prompt-driven age progression, and VAE-based reconstruction.',
    features: ['Stable Diffusion XL fine-tuning', 'DreamBooth LoRA adaptation', 'CLIP text encoding', 'Prompt-driven age progression', 'VAE-based reconstruction'],
    link: 'https://github.com/ShubhamBaghel309/Age-Progression-and-Regression', linkLabel: 'View repository',
    image: '/images/projects/diffusion-aging.jpg',
  },
];

export const archive = [
  { title: 'Resume Tailoring Tool', note: 'Job-aware resume analysis and document generation', repo: 'AI-Powered-Resume-Tailoring-Tool' },
  { title: 'Chat with PDF', note: 'Conversational retrieval over uploaded documents', repo: 'PdfChat' },
  { title: 'YouTube Summarizer', note: 'Video summaries, transcription, and contextual Q&A', repo: 'Youtube-video-summarizer' },
  { title: 'Jarvis AI', note: 'A voice-first Python assistant', repo: 'Jarvis-AI' },
  { title: 'AI Code Explainer', note: 'Language-model explanations of code snippets', repo: 'AI-code-explainer-' },
  { title: 'Cold Email Generator', note: 'Job-aware outreach with semantic retrieval', repo: 'Cold-Email-Generator' },
];
