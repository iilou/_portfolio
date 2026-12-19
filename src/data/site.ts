// Every fact on the site lives here.

export const person = {
  name: 'Marvin Li',
  lede: 'SWE student @ uOttawa, AI engineering, full‑stack development', // non-breaking hyphen
  email: 'li.marvin.nn@gmail.com',
  github: 'https://github.com/iilou',
  linkedin: 'https://www.linkedin.com/in/marvin-li-08953b298/',
  resume: '/resume_cv.pdf',
  location: 'Ottawa, Canada',
};

export const flagships = [
  {
    name: 'TutorMonkey',
    what: 'AI to augment the learning experience',
    dates: 'Dec 2026',
    points: [
      'Hybrid retrieval with BM25 and pgvector, fused by reciprocal rank and reranked. On a 136-question dev set it lifted hit@5 from 76.1% to 98.3% and MRR from 0.49 to 0.84 over keyword search alone.',
      'An offline evaluation framework on 197 hand-labelled questions, comparing 5 retrieval strategies by hit@5, MRR, precision@5 and nDCG@5 with bootstrap confidence intervals.',
      'An LLM-as-judge pipeline that scores faithfulness, answers, citations and refusals, plus cost and latency, checked against human labels (Cohen’s kappa 0.64).',
    ],
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'pgvector', 'Better Auth', 'AWS SQS', 'AWS Lambda', 'Docker'],
    demo: 'https://topaz-gilt.vercel.app/',
    source: 'https://github.com/iilou/topaz',
    shot: 'tutormonkey',
    alt: 'TutorMonkey chat screen beside an uploaded document',
  },
];

export const roles = [
  {
    title: 'Software Engineering Intern',
    dates: 'Aug to Dec 2025',
    points: [
      'Shipped 20+ features on a grants platform used by 13+ departments.',
      'Modelled a 25-table Dataverse schema; ran Kubernetes releases.',
    ],
  },
  {
    title: 'Data Analyst Intern',
    dates: 'Jan to May 2025',
    points: [
      'Pulled grant records out of scanned PDFs with Python and OCR.',
      'Standardized records kept in archaic data formats into one consistent schema.',
      'Migrated 60,000+ records into the new Dynamics 365 platform.',
    ],
  },
];

export const skills = [
  { group: 'AI and retrieval', items: ['RAG', 'LLM evaluation', 'Embeddings', 'pgvector', 'Hybrid search', 'Langfuse'] },
  { group: 'Languages', items: ['Python', 'TypeScript', 'Java', 'C++', 'C#', 'SQL'] },
  { group: 'Frameworks', items: ['FastAPI', 'Next.js', 'React', 'Tailwind CSS', 'ASP.NET MVC', 'Better Auth'] },
  { group: 'Infrastructure', items: ['Docker', 'Kubernetes', 'PostgreSQL', 'NeonDB', 'AWS SQS', 'AWS Lambda', 'Azure DevOps', 'Linux'] },
];
