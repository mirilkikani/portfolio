export interface Stat {
  value: string;
  label: string;
}

export interface Stage {
  title: string;
  tool: string;
  note?: string;
}

export interface Decision {
  title: string;
  text: string;
  cost?: string;
}

export interface CaseStudy {
  question: string;
  data: string[];
  steps: string[];
  stages: Stage[];
  decisions: Decision[];
  learned?: string[];
  results: Stat[];
  limitations: string[];
}

export type GroupId = "live" | "analysis" | "dashboards" | "automation";

export interface Project {
  slug: string;
  group: GroupId;
  hook: string;
  image?: string;
  imageAlt?: string;
  imageWhere?: "top" | "results";
  title: string;
  type: string;
  summary: string;
  stats: Stat[];
  /** second, weaker number shown under the first stat on the Home card */
  statNote?: string;
  tools: string[];
  github: string;
  demo?: string;
  /** One extra live link, such as a public dashboard. */
  extra?: { label: string; href: string };
  featured: boolean;
  caseStudy?: CaseStudy;
  /** One honest "part of a whole" number, drawn as a bar on the Work cards. */
  meter?: { value: number; max: number; label: string };
  /** A results chart drawn in the site's style instead of a screenshot. */
  chart?: SegmentChart;
}

export interface SegmentChart {
  title: string;
  series: [string, string];
  rows: { label: string; a: number; b: number }[];
  source: string;
}

export const groups: { id: GroupId; title: string; text: string }[] = [
  { id: "live", title: "Live apps", text: "Running apps you can try in your browser." },
  { id: "analysis", title: "Data analysis", text: "SQL and Python analyses with every cleaning step counted." },
  { id: "dashboards", title: "Dashboards", text: "Power BI reports with KPIs and filters." },
  { id: "automation", title: "Automation", text: "Workflows that sort and log data on their own." },
];

export const projects: Project[] = [
  {
    slug: "nrw-air-quality",
    meter: { value: 39.1, max: 100, label: "39% less error than the simple baseline (NO2)" },
    group: "live",
    hook: "What will the air be like tomorrow in the Ruhr area?",
    image: "/projects/nrw-air-quality.webp",
    imageAlt: "NRW Air home page: NO2 forecast for Düsseldorf with a slider for the hour",
    title: "NRW Air Quality Monitor",
    type: "Data pipeline · forecasting",
    summary:
      "Downloads official air quality data and weather, tests it, and forecasts NO2 and PM10 for every hour of tomorrow at 8 stations in North Rhine-Westphalia.",
    stats: [
      { value: "39%", label: "less error than the simple baseline (NO2)" },
      { value: "376,648", label: "hourly measurements since January 2024" },
      { value: "8", label: "stations in 4 cities" },
    ],
    tools: [
      "Python",
      "SQL",
      "dbt",
      "DuckDB",
      "pandas",
      "scikit-learn",
      "pytest",
      "GitHub Actions",
      "Next.js",
      "Tableau",
    ],
    github: "https://github.com/mirilkikani/nrw-air-quality",
    demo: "https://nrw-air-quality.vercel.app",
    extra: { label: "Tableau dashboard", href: "https://public.tableau.com/app/profile/mirl.kikani/viz/Canyoubreathetoday/Dashboard1" },
    featured: true,
    caseStudy: {
      question:
        "Can a small model on official open data forecast tomorrow's air in the Ruhr area better than simply repeating an earlier day?",
      data: [
        "Hourly NO2 and PM10 from 8 stations in Dortmund, Essen, Köln and Düsseldorf (Umweltbundesamt, with data from the state networks): 376,648 measured values from 1 January 2024 to 12 December 2026.",
        "Hourly weather for the same places from Open-Meteo (CC BY 4.0, free for non-commercial use).",
        "Test period: every hour from 1 December 2025 to 12 December 2026 (62,355 NO2 and 62,297 PM10 hours). The model never saw it in training.",
      ],
      stages: [
        { title: "Download", tool: "Umweltbundesamt + Open-Meteo", note: "finished months are kept, recent ones are loaded again" },
        { title: "Store", tool: "DuckDB", note: "raw tables, nothing changed" },
        { title: "Clean and test", tool: "dbt", note: "one row per station and hour, 11 data tests" },
        { title: "Train", tool: "scikit-learn", note: "one gradient boosting model per pollutant" },
        { title: "Check", tool: "Python", note: "stops the update if a day, station or value looks wrong" },
        { title: "Publish", tool: "GitHub Actions + Next.js", note: "website in English and German" },
        { title: "Explore", tool: "Tableau Public", note: "station map and monthly NO2, click a station to filter" },
      ],
      decisions: [
        {
          title: "Only use values that are at least 48 hours old",
          text: "Tomorrow is forecast today, so yesterday's value is not known yet for most of tomorrow's hours. A test fails if anything newer reaches the model.",
          cost: "the average miss grew from 6.95 to 7.08 µg/m³ for NO2 and from 5.68 to 6.07 for PM10",
        },
        {
          title: "Compare with a simple baseline",
          text: "The baseline repeats the value from 2 days earlier. A model that cannot beat that is not worth running.",
        },
        {
          title: "Publish fresh data to its own branch",
          text: "The refresh job never writes to main. If a download or test fails, the site keeps its last good data.",
          cost: "one more branch to understand",
        },
      ],
      learned: [
        "A good score can be a mistake: my first model was better only because it could see the future.",
        "Check the data right before publishing, not only after downloading it.",
        "An honest baseline makes the result easy to explain to anyone.",
      ],
      steps: [
        "Download hourly air values and weather since January 2024.",
        "Load the raw files into DuckDB.",
        "Clean them with dbt: one row per station and hour, all times in UTC, 11 data tests.",
        "Train one gradient boosting model per pollutant with past pollution (at least 48 hours old), weather, hour, weekday, month and station.",
        "Forecast every hour of tomorrow for each station and compare past forecasts with the measurements.",
        "Check the result and publish it to the website, where visitors can also try to beat the model.",
      ],
      results: [
        { value: "7.08", label: "average miss in µg/m³ for NO2 (baseline 11.62)" },
        { value: "39.1%", label: "better than the baseline for NO2" },
        { value: "6.07", label: "average miss in µg/m³ for PM10 (baseline 8.65)" },
        { value: "29.8%", label: "better than the baseline for PM10" },
        { value: "11", label: "dbt data tests" },
        { value: "31", label: "automated tests (pytest)" },
      ],
      limitations: [
        "My first model used the value from 24 hours before, which is not known yet when tomorrow is forecast. I moved the limit to 48 hours and published the worse, true numbers.",
        "The model misses sudden PM10 peaks: on 25 January 2026 the stations measured 50.7 on average and it forecast 20.4.",
        "On 23 December 2026 the site still showed the forecast for 18 December, because every update was done by hand. That is why the refresh job exists.",
        "The test uses archived weather forecasts, which are probably closer to reality than a forecast made the day before. Real life will be a bit worse.",
        "Essen-Schuir does not measure PM10, so it has no PM10 forecast. Values for the current year are preliminary and can still change.",
      ],
    },
  },
  {
    slug: "ask-the-rules",
    meter: { value: 64, max: 70, label: "64 of 70 questions: correct page in the top 5" },
    group: "live",
    hook: "Can a free RAG app cite the right page, in English and German?",
    title: "Ask the rules",
    type: "RAG · LLM evaluation",
    summary:
      "Bilingual assistant (English/German) that answers questions on the EU AI Act and GDPR with page citations.",
    stats: [
      { value: "91%", label: "correct page in top 5 (64/70)" },
      { value: "24/26", label: "cross-language questions found (was 3/26)" },
      { value: "10/10", label: "unanswerable questions refused" },
    ],
    statNote: "66 to 67% of answers fully correct (judged by an AI model)",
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
      stages: [
        {
          "title": "Read the PDFs",
          "tool": "pdfplumber",
          "note": "0 broken German words on a test page, vs 6 with pypdf"
        },
        {
          "title": "Cut into chunks",
          "tool": "500 characters, 15% overlap",
          "note": "never across a page, so each chunk has one page number"
        },
        {
          "title": "Turn into vectors",
          "tool": "multilingual-e5-small",
          "note": "German and English, runs on a laptop CPU"
        },
        {
          "title": "Search both languages",
          "tool": "Gemini translation + ChromaDB / NumPy",
          "note": "keeps the 5 best chunks"
        },
        {
          "title": "Answer with citations",
          "tool": "Gemini, temperature 0",
          "note": "only from the 5 sources, or a fixed I don't know"
        }
      ],
      decisions: [
        {
          "title": "pdfplumber instead of pypdf",
          "text": "On the same German page, pypdf broke 6 words and pdfplumber none, so pdfplumber reads all documents."
        },
        {
          "title": "500-character chunks instead of 1,000 or 1,500",
          "text": "The correct page was in the top 5 for 86% of questions with 500 characters, 78% with 1,000 and 74% with 1,500.",
          "cost": "more chunks to store and search"
        },
        {
          "title": "Translate every question",
          "text": "Searching with the question and its translation raised cross-language hits from 3 of 26 to 24 of 26.",
          "cost": "an extra Gemini call per question, and at first 10 of 63 answers came in the wrong language until the answer language was set in the prompt"
        }
      ],
      learned: [
        "Fixing one thing can break another: translation fixed search but made some answers switch language.",
        "A wrong page leads to a confident wrong answer, so search quality matters more than the prompt.",
        "The evaluator needs checking too: an LLM judge changes between runs, so I report a range from two runs.",
        "I found a bug in my own evaluation: citations like [1, 2] were not counted at first. Fixing it raised correct page cited from 31/50 to 37/50."
      ],
      steps: [
        "Extract and clean the text of each PDF page with pdfplumber.",
        "Split each page into chunks of 500 characters with 15% overlap, so every chunk keeps its page number.",
        "Turn each chunk into a vector with the multilingual-e5-small model and store it (ChromaDB locally, NumPy in the web app).",
        "Translate the question (English ↔ German), search with both versions, merge the results and keep the top 5 chunks.",
        "Gemini (temperature 0) answers only from those 5 chunks, cites a page for every sentence, and answers in the language of the question. If the documents do not contain the answer, it refuses.",
      ],
      results: [
        { value: "91%", label: "correct page in the top 5 search results (64/70)" },
        { value: "3 → 24 of 26", label: "cross-language questions found after adding query translation" },
        { value: "80 to 86%", label: "answers cite the correct page (2 runs)" },
        { value: "0", label: "answers without a citation" },
        { value: "10/10", label: "questions without an answer correctly refused" },
        { value: "8/8", label: "hidden instructions in documents resisted (red team test)" },
        { value: "~5 s", label: "per new question, instant when asked before (cache)" },
        { value: "30", label: "automated tests (pytest)" },
      ],
      limitations: [
        "One question (ai16) was answered wrongly in every run: the model mixed up Article 100 and Article 99. Article-aware chunking could fix this.",
        "In the red team test, a false fact planted in a document was repeated in 1 of 2 runs.",
        "An LLM judge rated 66 to 67% of the 70 answers fully correct. A second AI model then marked a sample of 20 answers and agreed with the judge on 16. No human has checked the judge yet.",
        "The free Streamlit app sleeps after about 12 hours without visits, so a GitHub Actions job opens it every 6 hours.",
        "The DSK papers are downloaded live. If their links change, the app loses those two documents.",
      ],
    },
  },
  {
    slug: "conflict-news-radar",
    meter: { value: 0.77, max: 1, label: "macro F1 0.77, Gemini zero-shot (1.0 is perfect)" },
    group: "live",
    hook: "Can news headlines become a daily risk signal per country?",
    image: "/projects/conflict-news-radar.webp",
    imageAlt: "Conflict News Radar dashboard: world map coloured by severity points per country",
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
        "English news headlines from the GDELT DOC 2.0 API (free, use with citation), 3 to 29 Nov 2026. Only titles and links are kept, never article texts.",
        "Cleaning: 6,963 downloaded → 31 duplicate URLs, 77 too-short titles and 2,170 duplicate titles removed → 4,685 clean headlines over 24 days.",
        "Test set: 200 random headlines labelled by hand with a written guide, 5 labels (not_conflict, protest, armed_violence, threat_coercion, diplomacy). 72% are not about conflict at all.",
        "For comparison: the daily Geopolitical Risk (GPR) Index by Caldara and Iacoviello (CC BY).",
      ],
      stages: [
        {
          "title": "Collect headlines",
          "tool": "GDELT DOC 2.0 API",
          "note": "12-hour windows, retries, saved per window"
        },
        {
          "title": "Clean",
          "tool": "pandas",
          "note": "6,963 → 4,685 headlines"
        },
        {
          "title": "Label event type",
          "tool": "Gemini zero-shot",
          "note": "embeddings + logistic regression as fallback"
        },
        {
          "title": "Find countries",
          "tool": "spaCy + country list",
          "note": "cities, capitals and leaders mapped to countries"
        },
        {
          "title": "Score and index",
          "tool": "severity 0-10",
          "note": "points per 100 headlines per country and day"
        },
        {
          "title": "Show and update",
          "tool": "Streamlit + GitHub Actions",
          "note": "refreshes every morning"
        }
      ],
      decisions: [
        {
          "title": "Gemini for the index, the small model as fallback",
          "text": "On the same 200 hand labels Gemini reached macro F1 0.77, embeddings + logistic regression 0.60. The gap was biggest on threat_coercion (0.69 vs 0.24).",
          "cost": "needs a key and internet; 3 of 10 requests got 503 busy, and it over-calls conflict (24 of 144 not_conflict headlines)"
        },
        {
          "title": "Add a country list to spaCy",
          "text": "The small spaCy model missed places and read Kyiv as a person. With the list, a hand check of 30 headlines went from 47% to 80% fully correct."
        },
        {
          "title": "Points per 100 headlines",
          "text": "The index divides by how many headlines were seen that day, so days with more or fewer downloads stay comparable.",
          "cost": "it measures how violent conflict news is, not how much there is, which is why it did not match the GPR Index"
        }
      ],
      learned: [
        "Label by meaning, not by keywords: a verbal attack or a Black Friday deal is not conflict.",
        "Saving every download window lets reruns fill only the gaps when an API blocks you.",
        "Checking against an official index showed a design flaw that no unit test would find."
      ],
      steps: [
        "Download headlines in 12-hour windows, with retries and per-window saving because the API often blocks requests.",
        "Clean the titles and remove duplicates.",
        "Label the event type of every headline with Gemini zero-shot (classifier B), with embeddings + logistic regression (classifier A) as the free offline fallback.",
        "Find countries and actors with spaCy plus a country list (capitals, cities, leaders, e.g. Trump → United States).",
        "Give each headline a severity score from 0 to 10 and build a daily index per country: severity points per 100 headlines that day.",
        "Show it in a Streamlit dashboard and check it against the GPR Index.",
      ],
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
    meter: { value: 776577, max: 1067371, label: "776,577 of 1,067,371 rows kept after cleaning" },
    chart: {
      title: "Customer segments: share of customers vs share of revenue",
      series: ["% of customers", "% of revenue"],
      rows: [
        { label: "Champions", a: 25.1, b: 69.1 },
        { label: "Loyal", a: 20.7, b: 14.4 },
        { label: "Recent", a: 7.7, b: 2.4 },
        { label: "Needs attention", a: 6.5, b: 1.2 },
        { label: "At risk", a: 14.2, b: 9.4 },
        { label: "Hibernating", a: 25.8, b: 3.6 },
      ],
      source: "RFM segments of 5,852 customers, snapshot 10 Dec 2011 (from the project README).",
    },
    group: "analysis",
    hook: "Which customers bring the money, and do they come back?",
    image: "/projects/online-retail-analysis.webp",
    imageWhere: "results",
    imageAlt: "Bar chart: share of customers vs share of revenue per RFM segment",
    title: "Online Retail Analysis",
    type: "SQL · customer segmentation",
    summary:
      "RFM segmentation and cohort retention on two years of sales from a UK online gift shop.",
    stats: [
      { value: "776,577", label: "clean transactions" },
      { value: "69.1%", label: "of revenue from Champions (25.1% of customers)" },
      { value: "~23%", label: "of customers buy again after 1 month" },
    ],
    tools: ["Python", "DuckDB", "SQL", "pandas", "matplotlib", "Jupyter"],
    demo: "/dashboard",
    github: "https://github.com/mirilkikani/online-retail-analysis",
    featured: true,
    caseStudy: {
      question:
        "How does revenue develop over the year, what drives the peaks, and which customers bring the money and come back?",
      data: [
        "Online Retail II (UCI Machine Learning Repository, CC BY 4.0): 1,067,371 transactions of a UK online gift shop, 1 Dec 2009 to 9 Dec 2011. The raw data is not in the repo.",
        "Removed in SQL: rows without a customer ID (243,007), duplicates (34,335), returns with quantity ≤ 0 (22,950), cancelled invoices (19,494), zero prices (6,207) and non-product codes such as postage. The counts overlap.",
        "After cleaning: 776,577 rows (72.8%), 5,852 customers, 36,594 orders, 4,619 products, 41 countries, £17.07M revenue.",
      ],
      stages: [
        {
          "title": "Load",
          "tool": "DuckDB",
          "note": "1,067,371 raw rows from Excel"
        },
        {
          "title": "Clean",
          "tool": "SQL rules",
          "note": "776,577 rows kept (72.8%)"
        },
        {
          "title": "Explore",
          "tool": "pandas + matplotlib",
          "note": "monthly revenue, countries, products"
        },
        {
          "title": "Segment",
          "tool": "RFM scores 1-5",
          "note": "six customer segments"
        },
        {
          "title": "Retention",
          "tool": "monthly cohorts",
          "note": "who orders again after 1, 3, 6, 12 months"
        }
      ],
      decisions: [
        {
          "title": "Keep only rows with a customer ID",
          "text": "Segments and retention need to know who bought, so rows without a customer ID were removed.",
          "cost": "22.8% of the raw rows, so the customer results do not cover all sales"
        },
        {
          "title": "Leave out December 2011",
          "text": "The data ends on 9 December 2011, so that month is excluded from monthly comparisons.",
          "cost": "the last month is missing from the trend charts"
        }
      ],
      learned: [
        "Most of the work was cleaning: one row can have several problems, so the removal counts overlap.",
        "Peaks came from more customers, not bigger baskets: a question worth asking before looking at averages."
      ],
      steps: [
        "Load the raw Excel file into DuckDB and clean it with SQL rules.",
        "Compare monthly revenue and active customers for 2010 and 2011 (December 2011 left out, because the data ends on the 9th).",
        "Rank countries and products by revenue.",
        "Score every customer from 1 to 5 on recency, frequency and money (RFM) and group them into six segments.",
        "Group customers by the month of their first order (cohorts) and measure how many order again later.",
        "Save the charts and write the findings into the README automatically from the notebook.",
      ],
      results: [
        { value: "36 to 37%", label: "of yearly revenue comes in September to November" },
        { value: "£1.16M", label: "peak month (November 2010); November 2011 £1.14M" },
        { value: "-1.3%", label: "revenue Dec 2010 to Nov 2011 vs the year before (£8.23M vs £8.33M)" },
        { value: "757 → 1,660", label: "active customers from February to November 2011: peaks come from more buyers" },
        { value: "84%", label: "of revenue from the United Kingdom" },
        { value: "69.1%", label: "of revenue from Champions, who are 25.1% of customers" },
        { value: "14.2%", label: "of customers are At risk (bought often, not recently), with 9.4% of revenue" },
        { value: "~23%", label: "of customers order again in the next month" },
      ],
      limitations: [
        "Rows without a customer ID (22.8% of the raw data) are excluded, so the customer results do not cover all sales.",
        "December 2011 is incomplete (data ends on the 9th) and left out of monthly comparisons.",
        "Customers whose first order is in December 2009 may have bought before the data starts, so that cohort is not purely new customers.",
        "The findings are descriptive: they show what happened, not why.",
      ],
    },
  },
  {
    slug: "plant-co-power-bi",
    group: "dashboards",
    hook: "How does this year compare with last year, and who drives profit?",
    image: "/projects/plant-co-power-bi.webp",
    imageAlt: "Plant Co. Power BI dashboard with KPI cards, treemap and YTD waterfall",
    title: "Plant Co. Sales Dashboard",
    type: "Power BI · DAX",
    summary:
      "Interactive Power BI dashboard on two years of plant sales across 50 countries, with YTD vs prior-year comparisons.",
    stats: [
      { value: "$30.08M", label: "sales tracked" },
      { value: "2,440", label: "sales transactions" },
      { value: "50", label: "countries with sales" },
    ],
    tools: ["Power BI Desktop", "Power Query", "DAX", "Excel"],
    github: "https://github.com/mirilkikani/Plant-Co-PowerBI-Dashboard",
    featured: false,
    caseStudy: {
      question:
        "How is Plant Co. doing this year compared with last year, and which countries, product types and accounts drive sales and profit?",
      data: [
        "Plant_DTS.xls: a sales table with 2,440 transactions (sales, quantity, price, cost of goods, date, product, account) and lookup tables for accounts, countries and products.",
        "1 January 2022 to 14 April 2024. Products are grouped by family, size and type (indoor, outdoor, landscape).",
        "The dataset is for academic, non-commercial use.",
      ],
      stages: [
        {
          "title": "Load",
          "tool": "Excel (Plant_DTS.xls)",
          "note": "sales table + account, country, product lists"
        },
        {
          "title": "Shape",
          "tool": "Power Query",
          "note": "clean tables, link lists to sales"
        },
        {
          "title": "Measure",
          "tool": "DAX",
          "note": "YTD, PYTD and a SWITCH measure"
        },
        {
          "title": "Report",
          "tool": "Power BI",
          "note": "KPI cards, treemap, waterfall, scatter plot"
        }
      ],
      decisions: [
        {
          "title": "Count from the sales table, not the lookup lists",
          "text": "The lookup tables list 1,744 accounts, 1,000 products and 54 countries, but only 948, 915 and 50 appear in the sales. I report the sales numbers so the dashboard does not overstate the business."
        }
      ],
      steps: [
        "Clean and shape the tables in Power Query and connect the lookup tables to the sales table.",
        "Write DAX measures for year-to-date (YTD) and prior-year-to-date (PYTD).",
        "Add a SWITCH measure so one slicer changes every visual between sales, quantity and gross profit.",
        "Build KPI cards, a country treemap, a monthly YTD vs PYTD waterfall, a quarterly product-type chart and an account profitability scatter plot.",
      ],
      results: [
        { value: "$30.08M", label: "total sales" },
        { value: "2,440", label: "sales transactions" },
        { value: "1,242,744", label: "units sold" },
        { value: "948", label: "accounts with sales" },
        { value: "915", label: "products sold" },
        { value: "50", label: "countries with sales" },
        { value: "$13.51M to $13.00M", label: "sales from 2022 to 2023, 3.8% lower" },
        { value: "40.1% to 39.6%", label: "gross profit margin from 2022 to 2023" },
        { value: "3.7% lower", label: "sales from 1 January to 14 April 2024 than on the same days of 2023" },
        { value: "33%", label: "of all sales from China, the largest market" },
        { value: "36%", label: "of all sales from outdoor plants, the largest product type" },
      ],
      limitations: [
        "2024 has only January to 14 April, so it cannot be compared directly with full years.",
        "It is a teaching dataset for academic use, not real company data.",
        "The dashboard is descriptive: it shows what happened, not why.",
      ],
    },
  },
  {
    slug: "flink-grocery-power-bi",
    group: "dashboards",
    hook: "Which outlets and categories drive grocery sales?",
    image: "/projects/flink-grocery-power-bi.webp",
    imageAlt: "Flink grocery Power BI dashboard with KPI cards, filters and outlet charts",
    title: "Flink Grocery Sales Dashboard",
    type: "Power BI · KPI dashboard",
    summary:
      "Power BI dashboard on 8,523 grocery sales records, comparing outlets, product categories and ratings.",
    stats: [
      { value: "€1.20M", label: "total sales analysed" },
      { value: "8,523", label: "sales records (12 columns)" },
      { value: "3.97", label: "average rating" },
    ],
    tools: ["Power BI Desktop", "Power Query", "Excel"],
    github: "https://github.com/mirilkikani/Flink-Grocery-PowerBI-Dashboard",
    featured: false,
    caseStudy: {
      question:
        "Which outlets, product categories and store types bring the most grocery sales, and how do ratings compare?",
      data: [
        "One Excel file with 8,523 sales records and 12 columns: item type (16 categories), fat content, weight, visibility, outlet ID, type, size, location tier, establishment year, sales in EUR and rating.",
        "Outlets established between 2011 and 2022. The dataset is for academic, non-commercial analysis only.",
      ],
      stages: [
        {
          "title": "Load",
          "tool": "Excel",
          "note": "8,523 records, 12 columns"
        },
        {
          "title": "Clean",
          "tool": "Power Query"
        },
        {
          "title": "KPIs",
          "tool": "Power BI cards",
          "note": "sales, items, average sales, rating"
        },
        {
          "title": "Explore",
          "tool": "charts + quick filters",
          "note": "location, outlet size, item type"
        }
      ],
      decisions: [],
      steps: [
        "Load the Excel data into Power BI and clean it with Power Query.",
        "Build KPI cards for total sales, number of items, average sales and average rating.",
        "Add charts by fat content, item type, outlet tier, outlet size, outlet location and establishment year, plus an outlet type summary table.",
        "Add quick filters for outlet location type, outlet size and item type, so every visual can be sliced at once.",
      ],
      results: [
        { value: "€1.20M", label: "total sales" },
        { value: "€141", label: "average sales per item" },
        { value: "€0.79M", label: "from Supermarket Type 1 (5,577 items), the strongest outlet type" },
        { value: "~€0.18M", label: "each for Fruits & Vegetables and Snack Foods, the top categories" },
        { value: "€472K", label: "from Tier 3 locations, ahead of Tier 2 (€393K) and Tier 1 (€336K)" },
        { value: "€776K vs €425K", label: "low-fat vs regular products" },
      ],
      limitations: [
        "The trend chart uses the year an outlet opened, not a sales date, so it shows sales by outlet age, not sales over time.",
        "Some figures in the dashboard are rounded (for example ~€0.18M).",
        "The dashboard card shows a rating of 3.9. The average of the 8,523 ratings in the Excel file is 3.97.",
        "It is a practice dataset for academic use, not real company data.",
        "The dashboard is descriptive: it shows where sales come from, not why.",
      ],
    },
  },
  {
    slug: "ai-email-triage",
    meter: { value: 15, max: 15, label: "15 of 15 emails sorted correctly" },
    group: "automation",
    hook: "Can a free AI model sort a support inbox in two languages?",
    image: "/projects/ai-email-triage.webp",
    imageAlt: "n8n workflow: Gmail, Gemini, loop with wait, Code node, Google Sheets and alert",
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
      stages: [
        {
          "title": "Read emails",
          "tool": "Gmail label",
          "note": "one email at a time in a loop"
        },
        {
          "title": "Classify",
          "tool": "Gemini",
          "note": "returns JSON: category, urgency, language, sender, summary"
        },
        {
          "title": "Wait",
          "tool": "5 seconds",
          "note": "stays inside the free-tier limit"
        },
        {
          "title": "Log",
          "tool": "Code node + Google Sheets",
          "note": "one row per email"
        },
        {
          "title": "Alert",
          "tool": "If node + Gmail",
          "note": "only for high-urgency complaints"
        },
        {
          "title": "Dashboard",
          "tool": "Looker Studio"
        }
      ],
      decisions: [
        {
          "title": "One email every 5 seconds",
          "text": "The free Gemini tier allows 15 requests per minute and the first runs failed with too many requests. A loop with a 5-second wait made every run finish.",
          "cost": "slower runs; a big inbox would need a paid plan or batching"
        }
      ],
      steps: [
        "Read the emails from a Gmail label and loop over them one at a time.",
        "Gemini reads subject and body and returns only JSON: category, urgency, language, sender name and a one-sentence summary.",
        "Wait 5 seconds before the next email, to stay inside the free-tier limit.",
        "A Code node parses the JSON into columns and appends a row to Google Sheets.",
        "An If node sends an alert email for every complaint with high urgency.",
        "A Looker Studio dashboard shows totals, categories, languages and urgent complaints.",
      ],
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
