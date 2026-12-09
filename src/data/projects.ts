export interface Stat {
  value: string;
  label: string;
}

export interface CaseStudy {
  question: string;
  data: string[];
  steps: string[];
  decision: { title: string; text: string };
  results: Stat[];
  limitations: string[];
}

export interface Project {
  slug: string;
  title: string;
  type: string;
  summary: string;
  stats: Stat[];
  tools: string[];
  github: string;
  demo?: string;
  featured: boolean;
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: 'ask-the-rules',
    title: 'Ask the rules',
    type: 'RAG · LLM evaluation',
    summary:
      'Bilingual assistant (English/German) that answers questions on the EU AI Act and GDPR with page citations.',
    stats: [
      { value: '91%', label: 'correct page in top 5 (64/70)' },
      { value: '24/26', label: 'cross-language questions found (was 3/26)' },
      { value: '10/10', label: 'unanswerable questions refused' },
    ],
    tools: [
      'Python',
      'pdfplumber',
      'multilingual-e5-small',
      'ChromaDB',
      'NumPy',
      'Gemini API',
      'Streamlit',
      'pytest',
      'GitHub Actions',
    ],
    github: 'https://github.com/mirilkikani/ask-the-rules-rag',
    demo: 'https://ask-the-rules.streamlit.app',
    featured: true,
    caseStudy: {
      question:
        'Can a small, free RAG app answer questions about the EU AI Act and GDPR in English and German, and point to the right page every time?',
      data: [
        '4 official documents, 265 pages: EU AI Act (144 pages), GDPR (88 pages), and two German DSK guidance papers on AI (15 pages) and RAG (18 pages).',
        'EU texts from EUR-Lex (CC BY 4.0). The DSK papers are only linked: the app downloads them live and does not store copies.',
        'Evaluation set: 70 answerable questions plus 10 questions with no answer in the documents.',
      ],
      steps: [
        'Extract and clean the text of each PDF page with pdfplumber.',
        'Split each page into chunks of 500 characters with 15% overlap, so every chunk keeps its page number.',
        'Turn each chunk into a vector with the multilingual-e5-small model and store it (ChromaDB locally, NumPy in the web app).',
        'Translate the question (English ↔ German), search with both versions, merge the results and keep the top 5 chunks.',
        'Gemini (temperature 0) answers only from those 5 chunks, cites a page for every sentence, and answers in the language of the question. If the documents do not contain the answer, it refuses.',
      ],
      decision: {
        title: 'Why 500-character chunks',
        text: 'I tested three chunk sizes on 50 questions. The correct page was in the top 5 for 86% of questions with 500 characters, 78% with 1,000 and 74% with 1,500. Smaller chunks kept each piece on one topic, so the search found the right page more often.',
      },
      results: [
        { value: '91%', label: 'correct page in the top 5 search results (64/70)' },
        { value: '3 → 24 of 26', label: 'cross-language questions found after adding query translation' },
        { value: '80–86%', label: 'answers cite the correct page (2 runs)' },
        { value: '0', label: 'answers without a citation' },
        { value: '10/10', label: 'questions without an answer correctly refused' },
        { value: '8/8', label: 'hidden instructions in documents resisted (red team test)' },
        { value: '~5 s', label: 'per new question, instant when asked before (cache)' },
        { value: '30', label: 'automated tests (pytest)' },
      ],
      limitations: [
        'One question (ai16) was answered wrongly in every run: the model mixed up Article 100 and Article 99. Article-aware chunking could fix this.',
        'In the red team test, a false fact planted in a document was repeated in 1 of 2 runs.',
        'An LLM judge rated 66–67% of the 70 answers fully correct. The judge itself has not been checked by a human yet.',
        'The free Streamlit app sleeps after about 12 hours without visits, so a GitHub Actions job opens it every 6 hours.',
        'The DSK papers are downloaded live. If their links change, the app loses those two documents.',
      ],
    },
  },
  {
    slug: 'conflict-news-radar',
    title: 'Conflict News Radar',
    type: 'NLP · text classification',
    summary:
      'Classifies news headlines with NLP, finds the countries in them and builds a daily country risk index.',
    stats: [
      { value: '0.77', label: 'macro F1, Gemini zero-shot' },
      { value: '0.60', label: 'macro F1, embeddings + logistic regression' },
      { value: '4,685', label: 'clean GDELT headlines' },
    ],
    tools: ['Python', 'spaCy', 'scikit-learn', 'Gemini', 'Streamlit'],
    github: 'https://github.com/mirilkikani/conflict-news-radar',
    demo: 'https://conflict-news-radar.streamlit.app/',
    featured: true,
  },
  {
    slug: 'online-retail-analysis',
    title: 'Online Retail Analysis',
    type: 'SQL · customer segmentation',
    summary:
      'RFM segmentation and cohort retention on two years of sales from a UK online gift shop.',
    stats: [
      { value: '776,577', label: 'clean transactions' },
      { value: '69.1%', label: 'of revenue from Champions (25.1% of customers)' },
      { value: '~23%', label: 'of customers buy again after 1 month' },
    ],
    tools: ['SQL (DuckDB)', 'Python', 'pandas', 'matplotlib'],
    github: 'https://github.com/mirilkikani/online-retail-analysis',
    featured: true,
  },
];