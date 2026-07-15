import { readingTimeFromText } from '@/lib/reading-time';

export type ArticleDiagram = {
  title: string;
  alt: string;
  steps: string[];
  caption: string;
};

export type ArticleSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  example?: {
    title: string;
    body: string;
  };
  diagram?: ArticleDiagram;
};

export type ArticleFaq = {
  question: string;
  answer: string;
};

export type ArticleReference = {
  title: string;
  url: string;
};

export type Article = {
  title: string;
  h1: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  category: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  intro: string[];
  sections: ArticleSection[];
  takeaways: string[];
  faqs: ArticleFaq[];
  references?: ArticleReference[];
  relatedSlugs: string[];
  cta: string;
  readingTime: number;
};

type ArticleInput = Omit<Article, 'readingTime'>;

const publishedAt = '2026-07-14';
const updatedAt = '2026-07-14';
const author = 'Britto K';

function articleText(article: ArticleInput) {
  return [
    article.title,
    article.description,
    ...article.intro,
    ...article.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.bullets || []),
      section.example?.title || '',
      section.example?.body || '',
      section.diagram?.caption || ''
    ]),
    ...article.takeaways,
    ...article.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ...(article.references || []).flatMap((reference) => [reference.title, reference.url]),
    article.cta
  ].join(' ');
}

const rawArticles: ArticleInput[] = [
  {
    title: 'What Is Artificial Intelligence?',
    h1: 'What Is Artificial Intelligence?',
    description:
      'A beginner-friendly explanation of artificial intelligence as software systems that process information, find patterns, generate outputs and support decisions.',
    slug: 'what-is-artificial-intelligence',
    publishedAt,
    updatedAt,
    author,
    category: 'AI fundamentals',
    keywords: ['artificial intelligence for beginners', 'AI without mathematics', 'learn AI concepts'],
    image: '/og/what-is-artificial-intelligence.png',
    imageAlt: 'Diagram showing data flowing into an AI system that returns predictions, generated text and decisions',
    intro: [
      'Artificial intelligence is the practice of building systems that can process information, identify useful patterns, make predictions, generate outputs or support decisions. It is not only robots, and it is not magic. Most modern AI is software that learns statistical relationships from data and then uses those relationships to help with a task.',
      'A beginner can understand AI by asking three practical questions: what information goes in, what pattern or goal the system is trying to learn, and what output should come out. This systems view is often more useful at the start than memorizing formulas.'
    ],
    sections: [
      {
        id: 'what-ai-does',
        title: 'What AI Systems Actually Do',
        paragraphs: [
          'AI systems transform inputs into useful outputs. An input might be a sentence, image, spreadsheet row, support ticket, search query or sensor reading. The output might be a label, recommendation, forecast, generated paragraph, extracted fact or next action.',
          'Traditional software follows explicit rules written by people. AI software usually relies on patterns learned from examples. That distinction matters because AI can handle messy inputs, but it can also be uncertain, biased by its training data or confidently wrong.'
        ],
        bullets: [
          'Classification assigns something to a category, such as spam or not spam.',
          'Prediction estimates a likely value, such as demand next week.',
          'Generation creates new text, images, code or other content.',
          'Retrieval finds relevant information from a larger knowledge source.',
          'Decision support helps a person compare options without replacing responsibility.'
        ],
        diagram: {
          title: 'A Simple AI System',
          alt: 'Data, instructions and context entering an AI model that produces a prediction, answer or recommendation',
          steps: ['Input', 'Pattern model', 'Output', 'Human check'],
          caption:
            'The beginner-friendly view of AI is a pipeline: information enters, a model applies learned patterns, and an output is reviewed in context.'
        }
      },
      {
        id: 'ai-ml-generative-ai',
        title: 'AI, Machine Learning and Generative AI',
        paragraphs: [
          'Artificial intelligence is the broad field. Machine learning is a major approach inside AI where systems learn from data instead of relying only on hand-written rules. Deep learning is a family of machine learning methods that uses layered neural networks. Generative AI is a newer public-facing area where models produce text, images, audio, code or other media.',
          'Large language models are generative AI systems trained to predict and produce text. They do not understand the world in the same way a person does, but they can represent language patterns, follow instructions, summarize information, draft responses and work with tools when connected to a larger system.'
        ],
        example: {
          title: 'Example: customer support triage',
          body:
            'A support system might classify a message as billing, technical or account-related, retrieve similar past answers, draft a response, and ask a human agent to approve it. That is AI as a practical workflow, not a robot.'
        }
      },
      {
        id: 'why-ai-feels-different',
        title: 'Why Modern AI Feels Different',
        paragraphs: [
          'Modern AI feels different because large models can work with flexible language. Instead of clicking a fixed menu, a user can describe what they want. The model can then produce a draft, call a search tool, inspect retrieved context or hand work to another system.',
          'This flexibility is powerful, but it changes how builders think. You must design prompts, retrieval, evaluation, guardrails and feedback loops. The model is only one part of the system. The surrounding workflow determines whether the output is useful, safe and maintainable.'
        ]
      },
      {
        id: 'limits',
        title: 'Important Limits',
        paragraphs: [
          'AI outputs are not automatically true. A model may hallucinate, miss context, repeat patterns from data, or produce an answer that sounds more certain than it should. For this reason, production AI systems need evaluation, human review for high-impact decisions, and clear boundaries around what the system is allowed to do.',
          'The useful beginner mindset is balanced: AI is neither a toy nor an all-knowing expert. It is a set of tools for pattern-based work, generation and decision support. The best systems combine model capability with grounded data, clear product design and responsible oversight.'
        ]
      }
    ],
    takeaways: [
      'AI is best understood as systems that turn inputs into predictions, generations, recommendations or decisions.',
      'Machine learning, deep learning and generative AI are related but not identical.',
      'Modern AI products depend on retrieval, evaluation, workflow design and human judgment, not only the model.'
    ],
    faqs: [
      {
        question: 'Is AI the same as robots?',
        answer:
          'No. Robots can use AI, but most AI today is software that processes language, images, documents, data or actions.'
      },
      {
        question: 'Do I need advanced mathematics to start learning AI?',
        answer:
          'No. You can first learn AI concepts, system architecture, prompting, retrieval and evaluation. Mathematics becomes more important for deeper model research and optimization.'
      }
    ],
    relatedSlugs: ['how-large-language-models-generate-text', 'can-you-learn-ai-without-mathematics', 'ai-evaluation-and-guardrails'],
    cta: 'AI Without Mathematics expands this systems-first view into practical chapters on LLMs, RAG, GraphRAG, agents and production AI workflows.'
  },
  {
    title: 'How Large Language Models Generate Text',
    h1: 'How Large Language Models Generate Text',
    description:
      'Learn how large language models use tokens, context and next-token prediction to generate text, plus why hallucinations and limitations happen.',
    slug: 'how-large-language-models-generate-text',
    publishedAt,
    updatedAt,
    author,
    category: 'Large language models',
    keywords: ['large language models explained', 'LLMs for beginners', 'next-token prediction'],
    image: '/og/how-large-language-models-generate-text.png',
    imageAlt: 'Diagram showing a prompt being split into tokens and extended one token at a time by a language model',
    intro: [
      'A large language model generates text by reading tokens in the current context and repeatedly predicting a likely next token. A token can be a word, part of a word, punctuation mark or other text fragment. The model does not copy from one giant script. It estimates what text should come next based on patterns learned during training and instructions provided at the time of use.',
      'This simple loop explains much of the magic and much of the risk. The model can produce fluent answers because it has learned rich language patterns. It can also hallucinate because fluent continuation is not the same as verified truth.'
    ],
    sections: [
      {
        id: 'tokens',
        title: 'Tokens Are the Pieces the Model Reads',
        paragraphs: [
          'Language models do not usually read text as whole sentences. They first convert text into tokens. Common words may be a single token, while unusual words, code, names or numbers may be split into several tokens.',
          'Tokenization matters because context windows, pricing and generation speed are often measured in tokens. It also explains why models sometimes handle spelling, character counts or unusual names imperfectly: the model is working with token pieces, not a simple human alphabet view.'
        ],
        diagram: {
          title: 'Token Flow',
          alt: 'Prompt text broken into tokens, sent into a language model and extended with generated tokens',
          steps: ['Prompt text', 'Tokens', 'Context window', 'Next token', 'Repeat'],
          caption:
            'Generation is an iterative loop. The answer grows because each newly generated token becomes part of the next prediction.'
        }
      },
      {
        id: 'context',
        title: 'The Context Window Is the Working Memory',
        paragraphs: [
          'The context window contains the prompt, conversation history, system instructions, retrieved documents and generated text so far. The model uses this context to estimate what should come next.',
          'Context is not the same as permanent memory. If a fact is not in the model weights, not in the prompt and not retrieved from an external source, the model may guess. This is why RAG systems add relevant documents to the context before asking the model to answer.'
        ],
        example: {
          title: 'Example: writing with context',
          body:
            'If you ask for a summary of a policy and paste the policy into the prompt, the model can use that text. If you only ask about a private policy it has never seen, it has no reliable source unless a retrieval system provides one.'
        }
      },
      {
        id: 'prediction',
        title: 'Next-Token Prediction, Conceptually',
        paragraphs: [
          'At each step, the model assigns relative likelihood to many possible next tokens. It might see the phrase "retrieval augmented" and assign high likelihood to "generation". It might see "the capital of France is" and assign high likelihood to "Paris".',
          'Applications can adjust generation settings. A more conservative setting tends to choose highly likely tokens and produce stable answers. A more creative setting can sample less obvious tokens and produce more variety. Neither setting guarantees truth.'
        ],
        bullets: [
          'Prompt processing builds the initial context.',
          'The model estimates likely next tokens.',
          'A decoding strategy chooses one token.',
          'The chosen token is appended to the context.',
          'The loop continues until a stop condition is reached.'
        ]
      },
      {
        id: 'hallucinations',
        title: 'Why Hallucinations Happen',
        paragraphs: [
          'A hallucination is an answer that is fluent but unsupported or wrong. It can happen when the prompt asks for information the model does not have, when retrieved context is weak, when the question is ambiguous, or when the model follows a pattern that sounds plausible.',
          'Good AI systems reduce hallucinations by grounding answers in retrieved evidence, asking the model to cite sources, validating outputs, using narrower prompts and evaluating responses against expected behavior. They do not treat the model as an oracle.'
        ]
      }
    ],
    takeaways: [
      'LLMs generate text one token at a time from the current context.',
      'The context window is temporary working memory, not guaranteed truth.',
      'Hallucinations are reduced through grounding, retrieval, evaluation and clear product boundaries.'
    ],
    faqs: [
      {
        question: 'Does an LLM search the internet by default?',
        answer:
          'No. A language model only uses the information available to it through training, prompt context or connected tools.'
      },
      {
        question: 'Are probabilities the same as confidence?',
        answer:
          'Not exactly. Token likelihood helps choose text, but a fluent token sequence can still be factually wrong.'
      }
    ],
    relatedSlugs: ['what-are-embeddings', 'rag-explained', 'ai-evaluation-and-guardrails'],
    cta: 'The book explains this generation loop with diagrams and then connects it to retrieval, agents, evaluation and production design.'
  },
  {
    title: 'What Are Embeddings?',
    h1: 'What Are Embeddings?',
    description:
      'Understand embeddings as numeric representations that help AI systems compare meaning, find similar items and power semantic search.',
    slug: 'what-are-embeddings',
    publishedAt,
    updatedAt,
    author,
    category: 'Retrieval and RAG',
    keywords: ['embeddings explained', 'semantic similarity', 'AI without mathematics'],
    image: '/og/what-are-embeddings.png',
    imageAlt: 'Diagram showing sentences placed near similar meanings in an embedding space',
    intro: [
      'Embeddings are numeric representations of meaning. They let software compare text, images, products, users or other items by similarity. You do not need to calculate the numbers by hand to understand the idea: similar meanings are represented in ways that are closer together than unrelated meanings.',
      'Embeddings are one of the most practical building blocks in modern AI applications. They power semantic search, recommendations, duplicate detection, clustering and retrieval-augmented generation.'
    ],
    sections: [
      {
        id: 'meaning-as-position',
        title: 'Meaning as Position',
        paragraphs: [
          'Imagine placing sentences on a map. "How do I reset my password?" and "I cannot log in to my account" would land near each other because they are often about account access. "How do I bake sourdough?" would land farther away.',
          'An embedding model creates the coordinates for this map. The coordinates are not meant for humans to read directly. Their value is that software can compare them quickly and find nearby items.'
        ],
        diagram: {
          title: 'Semantic Neighborhood',
          alt: 'Similar support questions grouped near each other while unrelated cooking text appears farther away',
          steps: ['Text', 'Embedding model', 'Vector', 'Similarity search'],
          caption:
            'Embeddings let systems search by meaning instead of only matching exact words.'
        }
      },
      {
        id: 'why-keywords-are-not-enough',
        title: 'Why Keywords Are Not Enough',
        paragraphs: [
          'Keyword search is useful, but it depends heavily on exact words. A user might search for "login problem" while the best document says "authentication failure". A keyword system may miss the connection. An embedding system can often find it because the meanings are related.',
          'This does not mean keyword search is obsolete. Many strong search systems combine keyword matching, embeddings, metadata filters and reranking. The right design depends on the task, data size, latency and quality requirements.'
        ],
        example: {
          title: 'Example: book search',
          body:
            'A reader searching for "how AI remembers documents" may need a chapter about retrieval and vector databases even if the chapter never uses that exact phrase.'
        }
      },
      {
        id: 'how-embeddings-are-used',
        title: 'Common Uses of Embeddings',
        paragraphs: [
          'Embeddings turn messy human language into something applications can compare. In a RAG system, documents are split into chunks, each chunk is embedded, and a user question is embedded too. The system then retrieves chunks whose embeddings are similar to the question embedding.',
          'Embeddings can also group similar reviews, find duplicate support tickets, recommend related lessons, match resumes to job descriptions or detect when two product descriptions mean nearly the same thing.'
        ],
        bullets: [
          'Semantic search finds related content even when wording differs.',
          'Clustering groups similar items without manually written categories.',
          'Recommendation systems compare users, products or content.',
          'Deduplication finds near-identical records.',
          'RAG retrieves context for a language model.'
        ]
      },
      {
        id: 'practical-cautions',
        title: 'Practical Cautions',
        paragraphs: [
          'Embeddings are not perfect meaning machines. They depend on the embedding model, the source text, the chunking strategy and the retrieval settings. A poor chunk can hide the answer. Weak metadata can return irrelevant results. Similarity can retrieve text that feels related but does not actually answer the question.',
          'Good systems measure retrieval quality. They test whether the right documents appear near the top, whether citations support the answer and whether important edge cases are missed.'
        ]
      }
    ],
    takeaways: [
      'Embeddings represent items so software can compare similarity.',
      'They enable semantic search and are central to many RAG systems.',
      'They work best with thoughtful chunking, metadata, reranking and evaluation.'
    ],
    faqs: [
      {
        question: 'Are embeddings only for text?',
        answer:
          'No. Embeddings can represent images, audio, products, users and other data, depending on the model.'
      },
      {
        question: 'Do embeddings understand meaning like humans?',
        answer:
          'No. They capture useful patterns of similarity, but they still need testing and context.'
      }
    ],
    relatedSlugs: ['vector-databases-explained', 'rag-explained', 'how-large-language-models-generate-text'],
    cta: 'AI Without Mathematics shows how embeddings fit into real retrieval workflows without asking beginners to start with linear algebra.'
  },
  {
    title: 'Vector Databases Explained',
    h1: 'Vector Databases Explained',
    description:
      'A practical beginner guide to vector databases, similarity search, indexing, metadata filters, retrieval and common AI use cases.',
    slug: 'vector-databases-explained',
    publishedAt,
    updatedAt,
    author,
    category: 'Retrieval and RAG',
    keywords: ['vector databases explained', 'similarity search', 'AI system design'],
    image: '/og/vector-databases-explained.png',
    imageAlt: 'Diagram showing document vectors stored with metadata and searched by similarity',
    intro: [
      'A vector database stores embeddings and helps applications find similar items quickly. In AI systems, it is often used to retrieve the document chunks, products, examples or memories most relevant to a user question.',
      'The main idea is simple: convert items into vectors, store those vectors with useful metadata, and search for nearby vectors when a new query arrives.'
    ],
    sections: [
      {
        id: 'vectors-and-similarity',
        title: 'Vectors and Similarity Search',
        paragraphs: [
          'A vector is a list of numbers produced by an embedding model. The numbers are useful because vectors that represent similar meanings tend to be close under a similarity measure. The database is responsible for storing those vectors and returning the nearest matches efficiently.',
          'Without special indexing, comparing a query against millions of vectors can be slow. Vector databases use indexing strategies to make approximate nearest-neighbor search practical at application scale.'
        ],
        diagram: {
          title: 'Vector Database Retrieval',
          alt: 'User query converted into a vector and matched against stored document vectors with metadata filters',
          steps: ['Query', 'Embedding', 'Vector index', 'Metadata filter', 'Relevant records'],
          caption:
            'A vector database combines similarity search with operational features such as metadata, filtering and updates.'
        }
      },
      {
        id: 'metadata',
        title: 'Why Metadata Matters',
        paragraphs: [
          'Vectors alone are rarely enough. A support chatbot may need to retrieve only English documents, only published policies or only content from the customer account that is asking the question. Metadata fields make these constraints possible.',
          'Common metadata includes document title, source URL, author, permissions, date, language, product area, customer id and content type. Strong metadata improves relevance and protects private data from being retrieved in the wrong context.'
        ],
        bullets: [
          'Filter by user, tenant or permission.',
          'Prefer newer documents when policies change.',
          'Separate product docs, legal docs and marketing docs.',
          'Store source URLs for citations.',
          'Debug retrieval by inspecting chunk ids and scores.'
        ]
      },
      {
        id: 'retrieval-quality',
        title: 'What Makes Retrieval Good?',
        paragraphs: [
          'Good retrieval returns chunks that directly help answer the question. It is not enough for results to be vaguely related. In RAG applications, weak retrieval leads to weak answers because the model can only ground itself in the context it receives.',
          'Builders improve retrieval with better chunking, richer metadata, hybrid keyword plus vector search, reranking, query rewriting and evaluation sets. The goal is to measure whether the right evidence appears near the top for real user questions.'
        ],
        example: {
          title: 'Example: policy assistant',
          body:
            'If a user asks about refund deadlines, the system should retrieve the refund policy section, not a general pricing page that happens to mention refunds once.'
        }
      },
      {
        id: 'use-cases',
        title: 'Common Use Cases',
        paragraphs: [
          'Vector databases are used for document Q&A, internal knowledge assistants, semantic product search, code search, recommendation, image similarity and long-term memory for AI workflows. They are especially helpful when the user may describe the same idea in many different ways.',
          'They are not always required. A small site with a few static pages may be better served by normal navigation and search. A vector database becomes valuable when the content base is large, language is varied, and semantic retrieval improves the task.'
        ]
      }
    ],
    takeaways: [
      'Vector databases store embeddings and make similarity search fast.',
      'Metadata is essential for permissions, freshness, citations and debugging.',
      'Retrieval quality should be measured, not assumed.'
    ],
    faqs: [
      {
        question: 'Is a vector database the same as an embedding model?',
        answer:
          'No. The embedding model creates vectors. The vector database stores and searches them.'
      },
      {
        question: 'Do all AI apps need a vector database?',
        answer:
          'No. They are most useful when semantic retrieval over a large or changing knowledge base is needed.'
      }
    ],
    relatedSlugs: ['what-are-embeddings', 'rag-explained', 'graphrag-vs-rag'],
    cta: 'The book walks through vector retrieval as a practical system design choice, including where it helps and where it is unnecessary.'
  },
  {
    title: 'RAG Explained',
    h1: 'RAG Explained',
    description:
      'Learn retrieval-augmented generation through document ingestion, chunking, embeddings, vector storage, retrieval, context augmentation, citations and common failure modes.',
    slug: 'rag-explained',
    publishedAt,
    updatedAt,
    author,
    category: 'Retrieval and RAG',
    keywords: ['RAG explained', 'retrieval augmented generation', 'AI system design'],
    image: '/og/rag-explained.png',
    imageAlt: 'Diagram showing documents converted into embeddings, retrieved from a vector database and supplied to a language model',
    intro: [
      'Retrieval-augmented generation, usually called RAG, is a pattern for giving a language model relevant external information before it answers. Instead of asking the model to rely only on what it learned during training, the system retrieves useful context from documents, databases or search results and places that context in the prompt.',
      'RAG is popular because it helps AI systems answer from current, private or specialized knowledge without retraining the model every time content changes.'
    ],
    sections: [
      {
        id: 'pipeline',
        title: 'The RAG Pipeline',
        paragraphs: [
          'A basic RAG system has two phases. First, the system prepares knowledge by ingesting documents, cleaning them, splitting them into chunks, embedding each chunk and storing those embeddings. Second, when a user asks a question, the system embeds the question, retrieves relevant chunks and sends them to the language model as context.',
          'The model then generates an answer using the retrieved evidence. A well-designed interface may show citations so the reader can inspect the source.'
        ],
        diagram: {
          title: 'RAG Pipeline',
          alt: 'Documents are chunked and embedded, stored in a vector database, retrieved for a user question and sent to an LLM for answer generation',
          steps: ['Ingest', 'Chunk', 'Embed', 'Retrieve', 'Generate', 'Cite'],
          caption:
            'RAG is less about one model feature and more about connecting retrieval, prompting and answer generation into a reliable workflow.'
        }
      },
      {
        id: 'chunking',
        title: 'Chunking and Embeddings',
        paragraphs: [
          'Chunking means splitting documents into pieces that are small enough to retrieve and place in a prompt. Good chunks contain enough context to make sense, but not so much that retrieval becomes noisy. Headings, sections, tables and source URLs should be preserved when possible.',
          'Each chunk is converted into an embedding and stored with metadata. When a user asks a question, the question gets embedded too. Similar chunks are retrieved because their embeddings are close to the question embedding.'
        ],
        example: {
          title: 'Example: software documentation',
          body:
            'A RAG assistant for developer docs should retrieve the exact section about authentication setup, not the entire manual or a loosely related blog post.'
        }
      },
      {
        id: 'retrieval-quality',
        title: 'Retrieval Quality Checklist',
        paragraphs: [
          'A production RAG system needs more than nearest-neighbor search. The retrieval layer has to find evidence that is relevant, current, permission-safe and specific enough for the model to use.',
          'Teams often combine semantic search with keyword search, metadata filters, reranking and source-aware prompts. This adds work, but it makes the system easier to inspect when an answer is weak.'
        ],
        bullets: [
          'Preserve titles, section headings, dates and source URLs as metadata.',
          'Use filters for permissions, product versions, regions or document types.',
          'Rerank retrieved chunks when similarity search returns broad matches.',
          'Track which chunks are retrieved for each answer.',
          'Test both retrieval recall and answer faithfulness.'
        ]
      },
      {
        id: 'answer-generation',
        title: 'Context Augmentation and Answer Generation',
        paragraphs: [
          'Context augmentation is the step where retrieved material is added to the prompt. The prompt may instruct the model to answer only from the provided context, cite sources, say when evidence is missing and avoid unsupported claims.',
          'This step is critical. If the context is too long, irrelevant or poorly formatted, the model may ignore key details. If the prompt is too vague, the answer may blend evidence with guesswork.'
        ],
        bullets: [
          'Include source identifiers for citations.',
          'Use clear instructions about unsupported answers.',
          'Keep retrieved context focused.',
          'Prefer readable chunks with headings.',
          'Evaluate whether answers are faithful to sources.'
        ]
      },
      {
        id: 'failure-modes',
        title: 'Common Failure Modes',
        paragraphs: [
          'RAG can fail when documents are stale, chunks are poorly split, embeddings miss the intent, metadata filters are wrong, retrieval returns weak evidence or the model ignores the evidence. It can also fail when users ask questions that require calculation, policy interpretation or multiple sources that conflict.',
          'Production RAG needs evaluation. Useful tests ask whether the right chunks were retrieved, whether the answer is correct, whether citations support claims and whether the system says "I do not know" when evidence is missing.'
        ]
      }
    ],
    takeaways: [
      'RAG grounds generation in retrieved external context.',
      'The quality of ingestion, chunking, metadata and retrieval strongly affects answer quality.',
      'Citations and evaluation are essential for trust.'
    ],
    faqs: [
      {
        question: 'Does RAG eliminate hallucinations?',
        answer:
          'No. It reduces some hallucinations by grounding answers, but retrieval and generation still need evaluation and guardrails.'
      },
      {
        question: 'Is RAG the same as fine-tuning?',
        answer:
          'No. RAG supplies external context at answer time. Fine-tuning changes model behavior or knowledge through training.'
      }
    ],
    references: [
      {
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
        url: 'https://arxiv.org/abs/2005.11401'
      }
    ],
    relatedSlugs: ['rag-vs-fine-tuning', 'vector-databases-explained', 'ai-evaluation-and-guardrails'],
    cta: 'AI Without Mathematics explains RAG as a full system, from document preparation to retrieval evaluation and production guardrails.'
  },
  {
    title: 'RAG vs Fine-Tuning',
    h1: 'RAG vs Fine-Tuning',
    description:
      'A balanced comparison of RAG and fine-tuning across knowledge updates, behavior changes, cost, latency, privacy, maintenance and combined approaches.',
    slug: 'rag-vs-fine-tuning',
    publishedAt,
    updatedAt,
    author,
    category: 'Production AI systems',
    keywords: ['RAG vs fine-tuning', 'AI system design', 'retrieval augmented generation'],
    image: '/og/rag-vs-fine-tuning.png',
    imageAlt: 'Comparison diagram showing RAG adding external context while fine-tuning changes model behavior',
    intro: [
      'RAG and fine-tuning solve different problems. RAG adds relevant external context at answer time. Fine-tuning changes the model through additional training so it follows a desired behavior, style or task pattern more reliably.',
      'The practical decision is not "which one is better?" It is "what problem are we trying to solve?" If the knowledge changes often, RAG is usually the first option. If the model needs a consistent behavior that prompting cannot reliably produce, fine-tuning may be useful.'
    ],
    sections: [
      {
        id: 'knowledge',
        title: 'Knowledge Updates',
        paragraphs: [
          'RAG is well suited for changing knowledge. If a policy, price list, product manual or internal document changes, the system can re-index the updated content and retrieve it on future questions. The model itself does not need to be retrained.',
          'Fine-tuning is less convenient for frequently changing facts. A fine-tuned model may still need retrieval or other grounding if it must answer from current data. Training facts into a model can also make updates slower and harder to audit.'
        ],
        diagram: {
          title: 'Two Different Levers',
          alt: 'RAG connects a model to external documents while fine-tuning updates the model behavior through training examples',
          steps: ['RAG: add context', 'Fine-tuning: adjust behavior', 'Evaluation: verify both'],
          caption:
            'RAG changes the information available in the prompt. Fine-tuning changes how the model tends to respond.'
        }
      },
      {
        id: 'behavior',
        title: 'Behavior and Style',
        paragraphs: [
          'Fine-tuning can help when the model must follow a repeated format, domain style or task pattern. Examples include classifying support tickets in a specific taxonomy, producing a strict JSON structure or following an organization-specific writing style.',
          'RAG can provide examples and instructions, but it does not permanently change model behavior. Prompting plus retrieval may be enough for many applications, especially when the task is conversational Q&A over documents.'
        ],
        example: {
          title: 'Example: support routing',
          body:
            'A company may fine-tune for consistent ticket categories, while still using RAG to retrieve the latest policy text for answering the ticket.'
        }
      },
      {
        id: 'cost-latency-privacy',
        title: 'Cost, Latency and Privacy',
        paragraphs: [
          'RAG adds retrieval steps, which can increase latency and infrastructure complexity. It also requires a vector database or search layer, ingestion pipeline and retrieval monitoring. However, it can avoid repeated training and gives clearer source traceability.',
          'Fine-tuning has training costs and operational responsibilities. It may reduce prompt length for some tasks, but it does not remove the need for safety checks. Privacy depends on the provider, deployment model, data handling and retention policy in both approaches.'
        ],
        bullets: [
          'RAG is easier to update when knowledge changes.',
          'Fine-tuning can improve repeated behavior or formatting.',
          'RAG can expose citations and source inspection.',
          'Fine-tuning can reduce prompt complexity for narrow tasks.',
          'Both require privacy review, evaluation and monitoring.'
        ]
      },
      {
        id: 'combined',
        title: 'Combined Approaches',
        paragraphs: [
          'Many serious AI systems use both. A fine-tuned or instruction-optimized model handles a task pattern, while RAG supplies current evidence. For example, a legal research assistant might use retrieval for sources and a tuned model for structured issue summaries.',
          'Start with the simplest reliable design. Prompting and RAG often solve the first version. Add fine-tuning when repeated failures show that behavior, format or domain adaptation cannot be handled cleanly with prompts and examples.'
        ]
      }
    ],
    takeaways: [
      'Use RAG when the problem is access to current or private knowledge.',
      'Use fine-tuning when the problem is repeated behavior, style or task consistency.',
      'Many production systems combine both, but only after measuring the need.'
    ],
    faqs: [
      {
        question: 'Should beginners start with fine-tuning?',
        answer:
          'Usually no. Beginners often learn more by building prompts, retrieval, evaluation and guardrails before changing model training.'
      },
      {
        question: 'Can RAG and fine-tuning be used together?',
        answer:
          'Yes. RAG can provide current evidence while fine-tuning improves repeated behavior.'
      }
    ],
    relatedSlugs: ['rag-explained', 'ai-evaluation-and-guardrails', 'can-you-learn-ai-without-mathematics'],
    cta: 'The book treats RAG and fine-tuning as engineering choices with trade-offs, not buzzwords.'
  },
  {
    title: 'GraphRAG vs RAG',
    h1: 'GraphRAG vs RAG',
    description:
      'Understand standard vector RAG, GraphRAG, knowledge graphs, entities, relationships, multi-hop questions and when each approach is useful.',
    slug: 'graphrag-vs-rag',
    publishedAt,
    updatedAt,
    author,
    category: 'Retrieval and RAG',
    keywords: ['GraphRAG explained', 'GraphRAG vs RAG', 'knowledge graphs'],
    image: '/og/graphrag-vs-rag.png',
    imageAlt: 'Diagram comparing vector retrieval with a knowledge graph of entities and relationships',
    intro: [
      'Standard RAG retrieves chunks that are similar to a question. GraphRAG adds a graph layer that represents entities, relationships and communities in the knowledge base. This can help when questions require connecting facts across documents rather than retrieving one obvious paragraph.',
      'GraphRAG is not automatically better. It is useful when the graph structure improves retrieval or reasoning. For many document Q&A systems, standard RAG with good chunking, metadata and reranking is enough.'
    ],
    sections: [
      {
        id: 'standard-rag',
        title: 'How Standard RAG Retrieves',
        paragraphs: [
          'Standard vector RAG embeds chunks and retrieves nearby chunks for a user question. It works well when the answer is located in one or a few passages that are semantically similar to the query.',
          'The design is relatively straightforward: prepare documents, split them, embed them, store them, retrieve top matches and ask the model to answer from those matches.'
        ],
        diagram: {
          title: 'Vector RAG and GraphRAG',
          alt: 'Vector RAG retrieves nearby chunks while GraphRAG also traverses entities and relationships',
          steps: ['Vector chunks', 'Entities', 'Relationships', 'Communities', 'Answer context'],
          caption:
            'GraphRAG adds structure around how ideas, people, organizations or concepts are connected.'
        }
      },
      {
        id: 'graph-layer',
        title: 'What the Graph Adds',
        paragraphs: [
          'A knowledge graph represents entities and relationships. Entities might be people, teams, products, papers, projects or concepts. Relationships describe how they connect: works on, depends on, contradicts, cites, owns, caused by, located in or part of.',
          'GraphRAG can retrieve by following relationships, summarizing communities or connecting multiple hops. This can help when the question asks about influence, dependency, hierarchy or comparison across many documents.'
        ],
        example: {
          title: 'Example: multi-hop question',
          body:
            'A question like "Which teams are affected if Project Aurora changes its data contract?" may require connecting projects, teams, services and ownership records across several documents.'
        }
      },
      {
        id: 'when-useful',
        title: 'When GraphRAG Is Useful',
        paragraphs: [
          'GraphRAG is promising when the content contains many named entities and relationships, when answers require cross-document synthesis, or when users ask broad questions about themes and connections.',
          'It can also help with exploration. A graph view can reveal clusters, missing connections and relationships that a simple top-k vector search might not surface.'
        ],
        bullets: [
          'Multi-hop questions across several documents.',
          'Entity-heavy domains such as organizations, research, legal matter maps or technical systems.',
          'Questions about relationships, dependencies or summaries of communities.',
          'Knowledge bases where structure improves explainability.'
        ]
      },
      {
        id: 'trade-offs',
        title: 'Trade-Offs to Evaluate',
        paragraphs: [
          'GraphRAG introduces an additional knowledge representation, so quality depends on extraction, entity resolution, relationship labels and update workflows. If the graph is noisy, the system may retrieve confidently connected but misleading context.',
          'The extra structure earns its place when it improves real user questions. Useful evaluation compares standard RAG, hybrid search and graph retrieval on the same question set before adding operational complexity.'
        ],
        bullets: [
          'Measure whether graph retrieval improves multi-hop answers.',
          'Inspect entity and relationship extraction errors.',
          'Watch latency and cost from graph construction and traversal.',
          'Plan how updates, deletions and permissions flow into the graph.',
          'Keep standard retrieval available for direct factual questions.'
        ]
      },
      {
        id: 'when-standard-rag-is-enough',
        title: 'When Standard RAG Is Enough',
        paragraphs: [
          'If users mostly ask direct questions and the answer usually lives in a clear passage, standard RAG may be simpler, faster and easier to maintain. Graph extraction, entity resolution and graph updates introduce new failure modes.',
          'A practical sequence is to build and evaluate standard RAG first. Add graph structure only when evaluation shows repeated failures caused by missing relationships or multi-hop context.'
        ]
      }
    ],
    takeaways: [
      'Standard RAG retrieves semantically similar chunks.',
      'GraphRAG adds entities and relationships for connected knowledge.',
      'Use graph structure when it improves real retrieval and reasoning, not because it sounds advanced.'
    ],
    faqs: [
      {
        question: 'Does GraphRAG replace vector search?',
        answer:
          'Not necessarily. Many systems combine graph retrieval, vector retrieval and keyword search.'
      },
      {
        question: 'Is GraphRAG harder to maintain?',
        answer:
          'Usually yes. Entity extraction, relationship quality and graph updates require additional engineering and evaluation.'
      }
    ],
    references: [
      {
        title: 'Microsoft GraphRAG documentation',
        url: 'https://microsoft.github.io/graphrag/'
      }
    ],
    relatedSlugs: ['rag-explained', 'vector-databases-explained', 'ai-agents-explained'],
    cta: 'AI Without Mathematics explains GraphRAG as an extension of retrieval, with honest guidance about when the extra structure earns its keep.'
  },
  {
    title: 'AI Agents Explained',
    h1: 'AI Agents Explained',
    description:
      'A clear explanation of AI agents, including models, tools, memory, planning, execution, feedback and the difference between agentic and deterministic workflows.',
    slug: 'ai-agents-explained',
    publishedAt,
    updatedAt,
    author,
    category: 'AI agents',
    keywords: ['AI agents explained', 'agentic workflows', 'AI system design'],
    image: '/og/ai-agents-explained.png',
    imageAlt: 'Diagram showing an AI agent using a model, tools, memory, planning and feedback loop',
    intro: [
      'An AI agent is a system that uses a model to decide and take steps toward a goal, often with access to tools, memory, planning and feedback. The important word is system. The model may choose actions, but the surrounding design controls what tools are available, what state is remembered and how results are checked.',
      'Agents are useful when a task cannot be completed with one simple prompt and requires multiple steps, tool use or adaptation. They are risky when autonomy is added where a predictable workflow would be safer.'
    ],
    sections: [
      {
        id: 'parts',
        title: 'The Parts of an Agent',
        paragraphs: [
          'A practical agent usually includes a model, a goal, a set of tools, some form of state or memory, a planner or control loop, and a way to observe results. The tools may include search, databases, code execution, APIs, calendars, email systems or internal business services.',
          'The agent receives an instruction, decides what to do next, calls a tool, observes the result and continues until a stop condition is met. Strong systems place limits on what can be called and when human approval is required.'
        ],
        diagram: {
          title: 'Agent Loop',
          alt: 'A model plans, calls tools, observes results and updates memory before the next step',
          steps: ['Goal', 'Plan', 'Tool call', 'Observation', 'Memory', 'Feedback'],
          caption:
            'Agentic behavior emerges from a loop of planning, acting and observing, bounded by product rules and safety controls.'
        }
      },
      {
        id: 'tools-memory',
        title: 'Tools and Memory',
        paragraphs: [
          'Tools let an agent affect the outside world or gather information. A tool might retrieve a document, create a ticket, run a calculation or draft an email. Tool descriptions must be clear because the model uses them to decide which action to take.',
          'Memory can mean conversation history, saved user preferences, retrieved facts or task state. Memory should be scoped carefully. Saving too much creates privacy and reliability problems. Saving too little makes the agent repeat itself or lose context.'
        ],
        example: {
          title: 'Example: research assistant',
          body:
            'A research agent may search sources, store promising findings, compare them, draft a summary and ask for human approval before publishing.'
        }
      },
      {
        id: 'agentic-vs-deterministic',
        title: 'Agentic Versus Deterministic Workflows',
        paragraphs: [
          'A deterministic workflow follows a fixed sequence. For example: classify a ticket, retrieve policy, draft answer, ask human to approve. An agentic workflow gives the model more choice about which step to take next.',
          'More agency is not always better. Deterministic workflows are easier to test, explain and control. Agentic workflows are useful when tasks vary enough that a fixed sequence becomes brittle.'
        ],
        bullets: [
          'Use deterministic flows for compliance-heavy or repetitive tasks.',
          'Use agentic loops when the path depends on intermediate findings.',
          'Limit tools by permission and risk level.',
          'Log actions for debugging and review.',
          'Require approval for irreversible or high-impact actions.'
        ]
      },
      {
        id: 'permissions',
        title: 'Permissions and Human Approval',
        paragraphs: [
          'The tool layer defines the agent boundary. A research tool is lower risk than a payment, deletion, email or production deployment tool. Practical systems separate read-only tools, draft actions and irreversible actions.',
          'Human approval is a product control, not a sign that the agent is weak. Approval checkpoints help users understand what the system is about to do and reduce the chance of hidden side effects.'
        ],
        bullets: [
          'Start agents with read-only tools and explicit scopes.',
          'Require confirmation before sending messages, spending money or changing records.',
          'Show the planned action and relevant evidence before approval.',
          'Log tool calls, arguments, observations and final outcomes.',
          'Prefer deterministic flows when the task path is already known.'
        ]
      },
      {
        id: 'evaluation',
        title: 'Feedback and Evaluation',
        paragraphs: [
          'Agents need evaluation at the step level and task level. Did the agent choose the right tool? Did the tool result support the next action? Did the final answer satisfy the goal? Did it stop at the right time?',
          'Without evaluation, an agent can look impressive in demos but fail in edge cases. Good systems measure success, inspect traces, apply guardrails and keep humans in the loop for sensitive decisions.'
        ]
      }
    ],
    takeaways: [
      'An agent is a model-driven system with tools, state and a control loop.',
      'Agentic workflows are useful for variable multi-step tasks, but deterministic workflows are often safer.',
      'Tools, permissions, logging, evaluation and human approval make agents production-ready.'
    ],
    faqs: [
      {
        question: 'Is every chatbot an AI agent?',
        answer:
          'No. A chatbot becomes agent-like when it can plan, use tools, remember state or take multi-step actions toward a goal.'
      },
      {
        question: 'Are agents safe to run without supervision?',
        answer:
          'It depends on the task. High-impact or irreversible actions should require clear constraints and human approval.'
      }
    ],
    references: [
      {
        title: 'LangChain agents documentation',
        url: 'https://docs.langchain.com/oss/python/langchain/agents'
      },
      {
        title: 'LangGraph concepts documentation',
        url: 'https://langchain-ai.github.io/langgraph/concepts/why-langgraph/'
      }
    ],
    relatedSlugs: ['ai-evaluation-and-guardrails', 'graphrag-vs-rag', 'how-large-language-models-generate-text'],
    cta: 'The book introduces agents through workflows, tool use and guardrails so beginners can reason about autonomy responsibly.'
  },
  {
    title: 'AI Evaluation and Guardrails',
    h1: 'AI Evaluation and Guardrails',
    description:
      'Learn how to evaluate AI systems for correctness, faithfulness, retrieval quality, hallucination rate, citation quality, safety and human review.',
    slug: 'ai-evaluation-and-guardrails',
    publishedAt,
    updatedAt,
    author,
    category: 'Evaluation and safety',
    keywords: ['AI evaluation', 'AI guardrails', 'hallucination rate', 'retrieval quality'],
    image: '/og/ai-evaluation-and-guardrails.png',
    imageAlt: 'Diagram showing an AI answer passing through retrieval checks, safety controls and human review',
    intro: [
      'AI evaluation is how you find out whether a system is working. Guardrails are controls that reduce unwanted behavior before, during or after generation. Together, they turn an impressive demo into a system that can be improved and responsibly operated.',
      'Evaluation should measure the task you actually care about. A RAG assistant needs retrieval quality and answer faithfulness. An agent needs tool-choice accuracy and safe execution. A summarizer needs coverage and factual consistency.'
    ],
    sections: [
      {
        id: 'core-metrics',
        title: 'Core Evaluation Questions',
        paragraphs: [
          'Correctness asks whether the answer is right. Faithfulness asks whether the answer is supported by the provided evidence. Retrieval quality asks whether the system found the right source material. Citation quality asks whether cited sources actually support the claims.',
          'No single metric captures everything. Human review, expert spot checks, test sets and automated checks each reveal different problems.'
        ],
        diagram: {
          title: 'Evaluation Stack',
          alt: 'User question, retrieval results, generated answer and guardrails checked for correctness and safety',
          steps: ['Question', 'Retrieval check', 'Answer check', 'Safety check', 'Human review'],
          caption:
          'Good evaluation inspects both the final answer and the intermediate steps that produced it.'
        }
      },
      {
        id: 'metric-checklist',
        title: 'A Practical Metric Checklist',
        paragraphs: [
          'Useful evaluation starts with a small set of questions that represent real use. Each example needs expected behavior, source expectations and notes about what kind of failure would matter to users.',
          'Automated judges can help triage large runs, but they are not a replacement for human review. A strong process combines deterministic checks, model-assisted grading and expert inspection.'
        ],
        bullets: [
          'Correctness: is the answer right for the task?',
          'Faithfulness: is the answer supported by evidence?',
          'Retrieval recall: did the system find the needed source?',
          'Citation quality: do cited sources support the claims?',
          'Refusal quality: does the system stop when evidence or permission is missing?',
          'Operational quality: are latency, cost and failure rate acceptable?'
        ]
      },
      {
        id: 'rag-evaluation',
        title: 'RAG Evaluation',
        paragraphs: [
          'For RAG systems, evaluate the retriever and the generator separately. If the retriever misses the right document, the model may never see the evidence. If the retriever is good but the answer is wrong, the generation prompt or model behavior may need work.',
          'A practical test set includes real user questions, expected source documents, expected answer qualities and edge cases where the system should refuse or ask for clarification.'
        ],
        bullets: [
          'Was the right source retrieved in the top results?',
          'Did the answer use retrieved evidence accurately?',
          'Were citations specific and relevant?',
          'Did the system admit missing information?',
          'Did retrieval respect permissions and metadata filters?'
        ]
      },
      {
        id: 'guardrails',
        title: 'Input and Output Guardrails',
        paragraphs: [
          'Input guardrails inspect what users send. They can block malicious requests, enforce file limits, validate formats, detect prompt injection or route sensitive tasks to a safer workflow.',
          'Output guardrails inspect what the model returns. They can validate JSON, remove disallowed content, check citation coverage, require a confidence threshold or send uncertain results to a human reviewer.'
        ],
        example: {
          title: 'Example: citation guardrail',
          body:
            'A support answer can be rejected if it mentions a policy claim without citing a retrieved policy section that contains the same claim.'
        }
      },
      {
        id: 'human-review',
        title: 'Human Review and Continuous Improvement',
        paragraphs: [
          'Human review is not a weakness. It is part of responsible design when answers affect money, safety, health, legal rights, employment or user trust. Reviewers can label failure patterns that become the next evaluation set.',
          'Evaluation should be continuous because prompts, models, data and user behavior change. A stable production system keeps logs, samples outputs, reviews failures and updates tests before making major changes.'
        ]
      }
    ],
    takeaways: [
      'Evaluate the parts of the system, not only the final answer.',
      'RAG systems need retrieval, faithfulness and citation checks.',
      'Guardrails should validate inputs, outputs, tool actions and high-risk decisions.'
    ],
    faqs: [
      {
        question: 'Can guardrails guarantee safety?',
        answer:
          'No. Guardrails reduce risk, but high-impact systems still need careful design, monitoring and human oversight.'
      },
      {
        question: 'What is faithfulness?',
        answer:
          'Faithfulness means the answer is supported by the provided context or cited evidence.'
      }
    ],
    references: [
      {
        title: 'OpenAI Evals guide',
        url: 'https://developers.openai.com/api/docs/guides/evals'
      }
    ],
    relatedSlugs: ['rag-explained', 'ai-agents-explained', 'rag-vs-fine-tuning'],
    cta: 'AI Without Mathematics includes evaluation and guardrails because practical AI is not finished when the first answer appears.'
  },
  {
    title: 'Can You Learn AI Without Mathematics?',
    h1: 'Can You Learn AI Without Mathematics?',
    description:
      'An honest answer about learning AI before advanced mathematics, including what beginners can learn first and where math becomes important.',
    slug: 'can-you-learn-ai-without-mathematics',
    publishedAt,
    updatedAt,
    author,
    category: 'AI fundamentals',
    keywords: ['learn AI without mathematics', 'AI without mathematics', 'beginner AI book'],
    image: '/og/can-you-learn-ai-without-mathematics.png',
    imageAlt: 'Diagram showing a beginner path from AI concepts to systems, then deeper mathematics for research',
    intro: [
      'Yes, you can start learning AI without advanced mathematics. You can understand AI concepts, large language model behavior, prompting, retrieval, RAG, agents, evaluation, guardrails and production workflows before mastering linear algebra, calculus or probability theory.',
      'But mathematics is not useless. It becomes important when you want to deeply understand model training, optimization, research papers, architecture design, statistical evaluation and theory. The honest path is to begin with systems and intuition, then add mathematics as your goals demand it.'
    ],
    sections: [
      {
        id: 'what-you-can-learn-first',
        title: 'What You Can Learn First',
        paragraphs: [
          'Beginners can learn how AI products are built: what models do, how prompts shape behavior, how embeddings support semantic search, how vector databases retrieve knowledge, how RAG grounds answers and how agents use tools.',
          'This knowledge is practical. It helps product builders, developers, analysts, founders, students and curious readers understand modern AI systems without pretending to be model researchers on day one.'
        ],
        diagram: {
          title: 'Beginner Learning Path',
          alt: 'Learning path from AI concepts to LLMs, RAG, agents, evaluation and later deeper mathematics',
          steps: ['Concepts', 'LLMs', 'Retrieval', 'Agents', 'Evaluation', 'Mathematics depth'],
          caption:
            'A systems-first path lets beginners build a useful mental model before moving into deeper mathematics.'
        }
      },
      {
        id: 'where-math-matters',
        title: 'Where Mathematics Becomes Important',
        paragraphs: [
          'Mathematics becomes important when you want to design new model architectures, understand optimization deeply, read research papers in detail, tune training runs, reason about statistical uncertainty or contribute to core machine learning research.',
          'For application builders, the required math depth depends on the task. You may need enough probability to understand evaluation, enough vectors to reason about embeddings and enough statistics to interpret tests. You do not need to derive every training algorithm before learning how a RAG pipeline works.'
        ],
        bullets: [
          'Linear algebra helps explain vectors, matrices and embeddings.',
          'Calculus helps explain optimization and gradient-based learning.',
          'Probability helps explain uncertainty, evaluation and sampling.',
          'Statistics helps design tests and interpret results.',
          'Information theory and optimization matter for deeper research.'
        ]
      },
      {
        id: 'practical-order',
        title: 'A Practical Learning Order',
        paragraphs: [
          'Start with vocabulary and system diagrams. Learn the difference between model, prompt, context, embedding, retrieval, tool and guardrail. Then build small examples: ask a model to summarize a document, retrieve chunks from a small knowledge base, evaluate wrong answers and improve prompts.',
          'After that, learn the math that explains the parts you keep touching. This approach makes mathematics less abstract because you can attach each concept to a working system.'
        ],
        example: {
          title: 'Example: learning embeddings',
          body:
          'You can first understand that embeddings place similar meanings near each other. Later, when you learn vectors and distance measures, the math explains why similarity search works.'
        }
      },
      {
        id: 'skills-roadmap',
        title: 'Skills to Add Around the System View',
        paragraphs: [
          'A systems-first path works best when it grows into practice. After the main concepts are clear, add small implementation exercises, data handling, API use and evaluation habits.',
          'The order does not have to be perfect. The key is to connect each new skill to a real system question: what enters the system, what changes inside it, how the output is checked and what can go wrong.'
        ],
        bullets: [
          'Programming basics for calling APIs and handling files.',
          'Data literacy for cleaning, labeling and inspecting examples.',
          'Prompt and workflow design for predictable AI behavior.',
          'Evaluation skills for comparing outputs and finding regressions.',
          'Mathematics depth when vectors, probability or optimization become limiting.'
        ]
      },
      {
        id: 'avoid-false-promises',
        title: 'Avoid False Promises',
        paragraphs: [
          'A book or course should not claim that mathematics is irrelevant, or that a beginner will become an AI expert instantly. AI is a broad field. The goal of a beginner-friendly path is to remove unnecessary fear while staying honest about depth.',
          'You can become useful with AI systems before advanced mathematics. You become deeper and more independent as you add programming, evaluation, data skills, math and domain expertise over time.'
        ]
      }
    ],
    takeaways: [
      'Beginners can learn practical AI systems before advanced mathematics.',
      'Mathematics becomes important for research, optimization, theory and deeper evaluation.',
      'The strongest path is systems first, math progressively, and honest practice throughout.'
    ],
    faqs: [
      {
        question: 'Will avoiding math limit me forever?',
        answer:
          'It can limit deeper research work, but it does not stop you from learning practical AI systems. Add math as your goals become clearer.'
      },
      {
        question: 'Is AI Without Mathematics anti-math?',
        answer:
          'No. The point is to help beginners start with clear systems thinking before deeper math becomes necessary.'
      }
    ],
    relatedSlugs: ['what-is-artificial-intelligence', 'how-large-language-models-generate-text', 'rag-explained'],
    cta: 'AI Without Mathematics is written for readers who want the practical map first, without pretending that deeper mathematics never matters.'
  }
];

export const articles: Article[] = rawArticles.map((article) => ({
  ...article,
  readingTime: readingTimeFromText(articleText(article))
}));

export const articleCategories = [
  'AI fundamentals',
  'Large language models',
  'Retrieval and RAG',
  'AI agents',
  'Production AI systems',
  'Evaluation and safety'
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(slugs: string[]) {
  return slugs.map((slug) => getArticle(slug)).filter((article): article is Article => Boolean(article));
}
