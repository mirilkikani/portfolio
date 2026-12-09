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
    slug: "ask-the-rules",
    title: "Ask the rules",
    type: "RAG · LLM evaluation",
    summary:
      "Bilingual assistant (English/German) that answers questions on the EU AI Act and GDPR with page citations.",
    stats: [
      { value: "91%", label: "correct page in top 5 (64/70)" },
      { value: "24/26", label: "cross-language questions found (was 3/26)" },
      { value: "10/10", label: "unanswerable questions refused" },
    ],
    tools: [
      "Python",
      "pdfplumber",
      "multilingual-e5-small",
      "ChromaDB",
      "NumPy",
      "Gemini API",
      "Streamlit",
      "pytest",
      "GitHub Actions",
    ],
    github: "https://github.com/mirilkikani/ask-the-rules-rag",
    demo: "https://ask-the-rules.streamlit.app",
    featured: true,
    caseStudy: {
      question:
        "Can a small, free RAG app answer questions about the EU AI Act and GDPR in English and German, and point to the right page every time?",
      data: [
        "4 official documents, 265 pages: EU AI Act (144 pages), GDPR (88 pages), and two German DSK guidance papers on AI (15 pages) and RAG (18 pages).",
        "EU texts from EUR-Lex (CC BY 4.0). The DSK papers are only linked: the app downloads them live and does not store copies.",
        "Evaluation set: 70 answerable questions plus 10 questions with no answer in the documents.",
      ],
      steps: [
        "Extract and clean the text of each PDF page with pdfplumber.",
        "Split each page into chunks of 500 characters with 15% overlap, so every chunk keeps its page number.",
        "Turn each chunk into a vector with the multilingual-e5-small model and store it (ChromaDB locally, NumPy in the web app).",
        "Translate the question (English ↔ German), search with both versions, merge the results and keep the top 5 chunks.",
        "Gemini (temperature 0) answers only from those 5 chunks, cites a page for every sentence, and answers in the language of the question. If the documents do not contain the answer, it refuses.",
      ],
      decision: {
        title: "Why 500-character chunks",
        text: "I tested three chunk sizes on 50 questions. The correct page was in the top 5 for 86% of questions with 500 characters, 78% with 1,000 and 74% with 1,500. Smaller chunks kept each piece on one topic, so the search found the right page more often.",
      },
      results: [
        { value: "91%", label: "correct page in the top 5 search results (64/70)" },
        { value: "3 → 24 of 26", label: "cross-language questions found after adding query translation" },
        { value: "80–86%", label: "answers cite the correct page (2 runs)" },
        { value: "0", label: "answers without a citation" },
        { value: "10/10", label: "questions without an answer correctly refused" },
        { value: "8/8", label: "hidden instructions in documents resisted (red team test)" },
        { value: "~5 s", label: "per new question, instant when asked before (cache)" },
        { value: "30", label: "automated tests (pytest)" },
      ],
      limitations: [
        "One question (ai16) was answered wrongly in every run: the model mixed up Article 100 and Article 99. Article-aware chunking could fix this.",
        "In the red team test, a false fact planted in a document was repeated in 1 of 2 runs.",
        "An LLM judge rated 66–67% of the 70 answers fully correct. The judge itself has not been checked by a human yet.",
        "The free Streamlit app sleeps after about 12 hours without visits, so a GitHub Actions job opens it every 6 hours.",
        "The DSK papers are downloaded live. If their links change, the app loses those two documents.",
      ],
    },
  },
  {
    slug: "conflict-news-radar",
    title: "Conflict News Radar",
    type: "NLP · text classification",
    summary:
      "Sorts news headlines into conflict event types, finds the countries named and builds a daily risk index per country.",
    stats: [
      { value: "0.77", label: "macro F1, Gemini zero-shot" },
      { value: "0.60", label: "macro F1, embeddings + logistic regression" },
      { value: "4,685", label: "clean GDELT headlines" },
    ],
    tools: [
      "Python",
      "pandas",
      "scikit-learn",
      "sentence-transformers (MiniLM)",
      "Gemini API",
      "spaCy",
      "SciPy",
      "Streamlit",
      "Altair",
      "pytest",
      "GitHub Actions",
    ],
    github: "https://github.com/mirilkikani/conflict-news-radar",
    demo: "https://conflict-news-radar.streamlit.app/",
    featured: true,
    caseStudy: {
      question:
        "Can a small Python NLP pipeline turn public news headlines into a useful daily risk signal per country, and how well does it hold up when checked by hand and against an official index?",
      data: [
        "English news headlines from the GDELT DOC 2.0 API (free, use with citation), 3–29 Nov 2026. Only titles and links are kept, never article texts.",
        "Cleaning: 6,963 downloaded → 31 duplicate URLs, 77 too-short titles and 2,170 duplicate titles removed → 4,685 clean headlines over 24 days.",
        "Test set: 200 random headlines labelled by hand with a written guide, 5 labels (not_conflict, protest, armed_violence, threat_coercion, diplomacy). 72% are not about conflict at all.",
        "For comparison: the daily Geopolitical Risk (GPR) Index by Caldara and Iacoviello (CC BY).",
      ],
      steps: [
        "Download headlines in 12-hour windows, with retries and per-window saving because the API often blocks requests.",
        "Clean the titles and remove duplicates.",
        "Label the event type of every headline with Gemini zero-shot (classifier B), with embeddings + logistic regression (classifier A) as the free offline fallback.",
        "Find countries and actors with spaCy plus a country list (capitals, cities, leaders, e.g. Trump → United States).",
        "Give each headline a severity score from 0 to 10 and build a daily index per country: severity points per 100 headlines that day.",
        "Show it in a Streamlit dashboard and check it against the GPR Index.",
      ],
      decision: {
        title: "Gemini for the index, the small model as fallback",
        text: "Both classifiers were tested on the same 200 hand labels. Gemini reached macro F1 0.77 (accuracy 0.85), the embeddings model 0.60. The gap was biggest on rare labels like threat_coercion (0.69 vs 0.24). So Gemini labels the index, and the free, offline model takes over when Gemini is busy.",
      },
      results: [
        { value: "4,685", label: "clean headlines over 24 days (from 6,963)" },
        { value: "0.77", label: "macro F1, Gemini zero-shot (accuracy 0.85)" },
        { value: "0.60", label: "macro F1, MiniLM embeddings + logistic regression" },
        { value: "0.167", label: "macro F1 of the always-not_conflict baseline" },
        { value: "47% → 80%", label: "countries fully correct in a hand check of 30 headlines, after extending the country list" },
        { value: "81%", label: "of conflict headlines have at least one country found" },
        { value: "15.1", label: "top country: United States (severity points per 100 headlines)" },
        { value: "25", label: "pytest tests, run by GitHub Actions on every push" },
      ],
      limitations: [
        "The news API kept blocking requests (429). The first download had 36 of 60 windows empty; 21 windows are still missing, so thin days are flagged.",
        "The index does not follow the official GPR Index (r = -0.39; -0.15 after removing a weekend effect). It measures how violent conflict news is, not how much of it there is.",
        "Gemini over-calls conflict: 24 of 144 not_conflict headlines got a conflict label, and a crime statistic got severity 9.",
        "spaCy read Kyiv as a person, and my first country check was only 47% correct. A country list fixed most of it.",
        "Only 200 hand labels, so the protest (9) and diplomacy (11) scores are uncertain. The labels were cross-checked by another AI, which may favour Gemini.",
        "One month of English headlines; the severity score is a simple hand-made rule.",
      ],
    },
  },
  {
    slug: "online-retail-analysis",
    title: "Online Retail Analysis",
    type: "SQL · customer segmentation",
    summary:
      "RFM segmentation and cohort retention on two years of sales from a UK online gift shop.",
    stats: [
      { value: "776,577", label: "clean transactions" },
      { value: "69.1%", label: "of revenue from Champions (25.1% of customers)" },
      { value: "~23%", label: "of customers buy again after 1 month" },
    ],
    tools: ["SQL (DuckDB)", "Python", "pandas", "matplotlib"],
    github: "https://github.com/mirilkikani/online-retail-analysis",
    featured: true,
  },
  {
    slug: "ai-email-triage",
    title: "AI Email Triage",
    type: "Automation · n8n + LLM",
    summary:
      "n8n workflow that sorts support emails with Gemini, logs them to Google Sheets and alerts on urgent complaints.",
    stats: [
      { value: "15/15", label: "emails sorted correctly (category, urgency, language)" },
      { value: "2/2", label: "urgent complaints flagged" },
      { value: "0", label: "false alarms" },
    ],
    tools: [
      "n8n",
      "Gemini API",
      "Gmail",
      "Google Sheets",
      "Looker Studio",
      "JavaScript",
    ],
    github: "https://github.com/mirilkikani/n8n-ai-email-triage",
    featured: false,
    caseStudy: {
      question:
        "Can a free AI model sort a small support inbox well enough to route emails by type, flag the urgent complaints, and work in German and English, using only low-code tools and free tiers?",
      data: [
        "15 synthetic emails for a made-up coffee shop (Kaffeewerk Demo): 7 in German, 8 in English. No real customer data.",
        "Mix: 4 complaints, 4 questions, 4 orders, 3 spam, with edge cases on purpose (spam that says URGENT, a complaint that also asks a question).",
        "Expected labels written by hand to measure accuracy.",
      ],
      steps: [
        "Read the emails from a Gmail label and loop over them one at a time.",
        "Gemini reads subject and body and returns only JSON: category, urgency, language, sender name and a one-sentence summary.",
        "Wait 5 seconds before the next email, to stay inside the free-tier limit.",
        "A Code node parses the JSON into columns and appends a row to Google Sheets.",
        "An If node sends an alert email for every complaint with high urgency.",
        "A Looker Studio dashboard shows totals, categories, languages and urgent complaints.",
      ],
      decision: {
        title: "One email every 5 seconds",
        text: "The free Gemini tier allows 15 requests per minute. My first runs failed with too many requests errors. Sending one email at a time with a 5-second wait made every run finish, at the cost of speed.",
      },
      results: [
        { value: "15/15", label: "category correct" },
        { value: "15/15", label: "urgency correct" },
        { value: "15/15", label: "language correct (DE/EN)" },
        { value: "15/15", label: "sender name correct" },
        { value: "2/2", label: "urgent complaints found, no false alarms" },
        { value: "3/3", label: "edge cases labelled correctly" },
      ],
      limitations: [
        "Tiny, easy test set: 15 emails I wrote myself. 15/15 shows the pipeline works, not real-world accuracy.",
        "No duplicate protection: running the workflow twice writes the same emails twice. While building, rows appeared three times.",
        "The live Gmail trigger was not published; testing used the manual batch path.",
        "The free tier limits requests per minute and per day, so a bigger inbox needs a paid plan or batching.",
        "The alert goes only to my own address and the dashboard is private.",
      ],
    },
  },
];
