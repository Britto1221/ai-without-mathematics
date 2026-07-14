export const bookTopics = [
  'Artificial intelligence',
  'Machine learning',
  'Large language models',
  'Tokenization',
  'Embeddings',
  'Vector databases',
  'Retrieval-Augmented Generation',
  'GraphRAG',
  'AI agents',
  'Agentic workflows',
  'Evaluation',
  'Guardrails',
  'Fine-tuning',
  'Inference',
  'Production AI systems'
];

export const audience = [
  'Beginners who want a clear first map of modern AI',
  'Developers moving from API calls to system design',
  'Students who want intuition before advanced theory',
  'Product builders evaluating AI features',
  'Technical writers, analysts and researchers who need practical vocabulary'
];

export const chapterOverview = [
  {
    title: 'Foundations',
    body: 'AI, machine learning, language models, tokens, context and the limits of prediction-based systems.'
  },
  {
    title: 'Retrieval systems',
    body: 'Embeddings, vector databases, document chunking, RAG, citations, GraphRAG and retrieval evaluation.'
  },
  {
    title: 'Agentic workflows',
    body: 'Tools, memory, planning loops, deterministic workflows, agent boundaries and practical guardrails.'
  },
  {
    title: 'Production readiness',
    body: 'Evaluation, privacy, latency, cost, fine-tuning trade-offs, inference and responsible deployment.'
  }
];

export const purchaseFallbacks = [
  {
    name: 'Full edition',
    badge: 'Paid book',
    description:
      'Purchase links are managed by the author and may vary by marketplace, country and format.',
    buttonText: 'View Purchase Options',
    href: '/book'
  },
  {
    name: 'Free sample',
    badge: 'Preview',
    description:
      'Read a crawlable introduction to the sample and use the configured download link when available.',
    buttonText: 'Read a Free Sample',
    href: '/sample'
  },
  {
    name: 'Community edition',
    badge: 'Free edition',
    description:
      'A lower-barrier edition for readers who want to start learning before buying the full book.',
    buttonText: 'Download Community Edition',
    href: '/community-edition'
  }
];

export const homepageFaqs = [
  {
    question: 'Can I learn AI without advanced mathematics?',
    answer:
      'Yes. You can start with system architecture, LLM behavior, prompting, embeddings, RAG, agents and evaluation before learning deeper mathematics. Math becomes important for model research, optimization and theory.'
  },
  {
    question: 'Is AI Without Mathematics suitable for complete beginners?',
    answer:
      'The book is positioned for beginners who want clear explanations of modern AI concepts without starting from equations or research-paper notation.'
  },
  {
    question: 'Does the book cover RAG, GraphRAG and AI agents?',
    answer:
      'Yes. The site and book positioning cover retrieval-augmented generation, GraphRAG, embeddings, vector databases, AI agents, agentic workflows, evaluation and guardrails.'
  },
  {
    question: 'Will the book make me an AI engineer?',
    answer:
      'No book can guarantee a career outcome. This book is designed to build practical understanding and vocabulary, not promise employment or instant expertise.'
  }
];

export const faqPageItems = [
  ...homepageFaqs,
  {
    question: 'Does the book teach programming?',
    answer:
      'It focuses on concepts and practical system understanding. Any programming coverage should be treated as support for understanding AI workflows, not a complete software engineering curriculum.'
  },
  {
    question: 'What AI topics are covered?',
    answer:
      'The public site describes AI, machine learning, LLMs, tokenization, embeddings, vector databases, RAG, GraphRAG, agents, evaluation, guardrails, fine-tuning, inference and production AI systems.'
  },
  {
    question: 'What is the difference between the sample, community edition and full edition?',
    answer:
      'The sample is a preview. The community edition is a free or lower-barrier edition when configured by the author. The full edition is the complete paid book. Exact files and availability should be verified by the author.'
  },
  {
    question: 'Is the book available internationally?',
    answer:
      'Availability depends on the marketplaces configured by the author and may vary by country, currency and format.'
  },
  {
    question: 'Is the book available as an ebook?',
    answer:
      'The website supports marketplace and download links, but final ebook availability depends on the author configured purchase platforms.'
  },
  {
    question: 'Where can I purchase the book?',
    answer:
      'Use the purchase links on the book page. Prices, formats and availability may vary by marketplace and region.'
  },
  {
    question: 'How can I contact the author?',
    answer:
      'Use the verified profile or contact links configured on the website. If a profile is not visible yet, the author should add one through the publisher console.'
  }
];

export const authorProfile = {
  name: 'Britto K',
  summary:
    'Britto K writes about practical AI systems in a clear, beginner-friendly style. The author positioning for this site is intentionally conservative: AI builder, learner, researcher and writer focused on explaining LLMs, RAG, GraphRAG, agents and production workflows.',
  evidence: [
    'AI and Data Science education',
    'RAG and GraphRAG projects',
    'AI agents and agentic workflows',
    'Retrieval evaluation and benchmarking projects',
    'LangChain and LangGraph work',
    'Open-source projects, technical portfolio and public writing when verified'
  ]
};
