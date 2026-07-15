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
  {
    title: 'Beginners',
    body:
      'Build a clear mental model of LLMs, embeddings, retrieval, RAG and AI agents before moving into advanced theory.'
  },
  {
    title: 'Developers',
    body:
      'Move beyond isolated API calls and understand retrieval, tool use, memory, evaluation, latency and production architecture.'
  },
  {
    title: 'Students',
    body:
      'Connect academic concepts with the components used in real modern AI applications.'
  },
  {
    title: 'Product builders',
    body:
      'Understand where AI features create value, where they fail and how to evaluate them before launch.'
  },
  {
    title: 'Analysts and technical writers',
    body:
      'Develop accurate language for explaining AI architecture, capabilities, trade-offs and limitations.'
  }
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
      'Preview the teaching style, examples and systems-first approach before choosing the full book.',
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
      'The sample is a short preview of the teaching approach. The community edition is a lower-barrier edition for early learning. The full edition is the main paid book when marketplace links are available.'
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
      'Use any public profile links shown on the author page. The site does not display a direct contact address unless one has been deliberately published.'
  }
];

export const authorProfile = {
  name: 'Britto K',
  summary:
    'Britto K is an Artificial Intelligence and Data Science student, builder, researcher and writer focused on practical AI systems. His learning and project work includes RAG, GraphRAG, retrieval evaluation, vector databases, AI agents, LangChain, LangGraph, model evaluation and production-oriented AI architecture.',
  focusAreas: [
    'Large language models and modern AI application design',
    'Retrieval-augmented generation, GraphRAG and vector databases',
    'AI agents, tool use, memory and LangGraph-style workflows',
    'Evaluation, guardrails and production-readiness trade-offs',
    'Clear beginner education for readers who want system understanding before advanced mathematics'
  ],
  projects: [
    'RAG and GraphRAG learning projects',
    'Retrieval evaluation experiments',
    'AI-agent workflow prototypes',
    'LangChain and LangGraph practice work',
    'Writing that translates technical AI architecture into plain language'
  ]
};
