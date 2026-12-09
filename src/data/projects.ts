export interface Stat {
  value: string;
  label: string;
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
    tools: ['Python', 'Gemini', 'ChromaDB', 'Streamlit'],
    github: 'https://github.com/mirilkikani/ask-the-rules-rag',
    demo: 'https://ask-the-rules.streamlit.app',
    featured: true,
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