import type { Role, Education, Credential } from './types';

/**
 * Work history, newest first.
 *
 * 2026-09-23: synced with Mahyar's LinkedIn (content/sources/LinkedIn_EXPERIENCE.md),
 * which now wins on titles, dates, locations and duties. BowlWise's row is gone at
 * his request: it is a project, and lives in Work. The York lab row isn't on
 * LinkedIn: its period, context, bullets and stack come from his graph research
 * (sourced on the row); its title and subline, from the Lucent kit, match that
 * research's README.
 *
 * Earlier: Nova Ventures and Sepantech copy was reviewed and approved on
 * 2026-08-08; the Lucent kit's placeholder bullets for FGF were never used.
 */
export const roles: Role[] = [
  {
    company: 'FGF Brands',
    // Title, dates and place as on his resume (2026-11-02), which now wins over
    // LinkedIn's "AI Solution Engineer", Sept start and Toronto (Hybrid).
    title: 'AI Solutions Engineer Co-op',
    period: 'Aug 2026 – Present',
    location: 'Vaughan, ON',
    monogram: 'FG',
    logo: { src: '/experience/fgf.png', width: 104, height: 104 },
    current: true,
    context: 'A 12-month co-op on the AI team, building and shipping features for the company’s internal AI agent platform.',
    // From his LinkedIn, cut to three and stripped of adjectives ("scalable"). The
    // "collaborating with cross-functional teams" line said nothing, so it's out.
    bullets: [
      // Review polish (2026-11-30): what /coop's Work Portfolio and his resume say, past tense,
      // with no internal names and no figures.
      'Took over the platform’s app builder, which builds a working app from a user’s prompt: found its scope and security problems, designed a new architecture and pushed to fix them before it was shared. It is now live for business users.',
      'Built live web search for the platform’s AI agents on Azure’s Bing-based search, with source citations, within the company’s data rules.',
      'Measured where one of our agents wasted calls and proposed a change to how it loads its tools and connects to MCP servers: much cheaper and faster on our benchmarks, and adopted by the team.',
      'Built a pipeline that moves AI agents between environments without a rebuild, to cut deployment overhead and configuration drift.',
    ],
    // React added by Mahyar (2026-09-25): he builds the chat agents' frontend too.
    stack: ['Python', 'FastAPI', 'React', 'Azure', 'Docker', 'MCP'],
  },
  // Sources: the project's portfolio brief of 2026-11-02, copied to
  // content/sources/GraphRetrieval_PORTFOLIO_BRIEF.md with the results withheld. The same teaser
  // rule as its project page (Mahyar, 2026-11-02: "lowkey and suspicious"): process facts only, no
  // result or correctness figure (not even the benchmark paper's), and nothing the page copy doesn't
  // say, until he clears it.
  {
    company: 'York Data Mining Lab',
    // Title and dates as on his resume (2026-11-02). Was "Directed Studies, EECS 4070" and "Fall 2026"
    // (README.md:3, as on the project page).
    title: 'Undergraduate Researcher (Directed Studies)',
    period: 'Sep 2026 – Present',
    location: 'Toronto, ON',
    subline: 'York Data Mining Lab · Prof. Manos Papagelis',
    monogram: 'YU',
    logo: { src: '/experience/york.png', width: 104, height: 104 },
    // source: brief, Page copy (the lede's first half, word for word)
    context: 'Research into why AI agents get lost in linked health records.',
    // "Records" and "links", not FHIR's "resources" and "references", so the row speaks as the
    // project page does. U+2011, a non-breaking hyphen, keeps the benchmark's name whole.
    bullets: [
      // source: brief, Page copy ("I built a tool that follows those links for the agent", "like a
      // prescription pointing to its drug"); the brief's table under it dates the build
      'Built a tool that lets an AI agent follow the links between a patient’s FHIR records, like a prescription pointing to its drug.',
      // source: brief, Page copy ("I tested it the strict way: a plan fixed before the main runs, and 1,489
      // agent runs on a public benchmark") and §0: every one of the 1,489 ran under a plan fixed before it ran
      'Tested it the strict way: 1,489 agent runs on FHIR‑AgentBench, under a test plan fixed before the main runs.',
      // source: brief, Page copy (status: "Results under wraps"); Mahyar's direction of 2026-11-02, as the
      // brief records it
      'Keeping the results under wraps for now.',
    ],
    // source: brief §0 and §7 (the project page adds BLAZE and the OpenAI API)
    stack: ['Python', 'FHIR', 'LiteLLM', 'pandas'],
  },
  {
    company: 'Pet Valu',
    title: 'Assistant Manager',
    // LinkedIn closes the old TODO(verify) on the end date: Aug 2026. It also lists
    // the first title as Retail Sales Associate, not Animal Care Expert.
    period: 'Aug 2023 – Aug 2026',
    location: 'Richmond Hill, ON',
    monogram: 'PV',
    logo: { src: '/experience/pet-valu.jpg', width: 156, height: 156 },
    positions: [
      { title: 'Assistant Manager', since: 'Aug 2025' },
      { title: 'Retail Sales Associate', since: 'Aug 2023' },
    ],
    context:
      'Three years on the retail floor, promoted to Assistant Manager, and the reason BowlWise exists.',
    bullets: [
      'Trained new staff on service, nutrition basics, store routines, safety and the POS, and helped plan schedules and tasks.',
      'Tracked weekly sales patterns and adjusted product placement, signage and recommendations to match.',
      'Helped customers choose food by breed size, age, allergies and dietary goals.',
    ],
  },
  {
    company: 'Nova Ventures',
    title: 'Software Developer Intern',
    period: 'May – Aug 2025',
    location: 'Toronto, ON (Hybrid)',
    monogram: 'NV',
    logo: { src: '/experience/nova-ventures.png', width: 81, height: 83 },
    context: 'A goalkeeper analytics platform for competitive football teams.',
    bullets: [
      'Built backend API endpoints in Python and FastAPI that expose per-session performance data to the coaching dashboard.',
      'Built a data pipeline that parsed and cleaned match stats from club PDFs and spreadsheets into structured database tables for analysis.',
      'Built interactive React heatmap components that visualized save patterns across goal zones.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript'],
  },
  {
    company: 'Sepantech',
    // Title and dates as on his resume (2026-11-02). LinkedIn says "Software Engineer
    // Intern" from March; the resume wins.
    title: 'App Developer & Database Intern',
    period: 'May – Aug 2024',
    location: 'Sweden (Remote)',
    monogram: 'ST',
    logo: { src: '/experience/sepantech.jpg', width: 116, height: 116 },
    context: 'A course-management platform for healthcare and physiotherapy professionals.',
    bullets: [
      'Built its core features, used by 500+ healthcare and physiotherapy professionals across Sweden: enrollment, progress tracking and automated certification.',
      // LinkedIn says "about thirty percent", so the copy does too.
      'Designed a normalized MySQL schema and optimized its slowest queries with composite indexes, cutting average response time by about 30%.',
      'Built Node.js API endpoints for authentication, enrollment, progress updates and certificate generation, in an Agile team.',
    ],
    stack: ['Node.js', 'MySQL'],
  },
];

/**
 * The degree under way: the hero's "Studying" row and the first line of the
 * Education group under the roles. The expected graduation is his resume's
 * (2026-11-02); it was left off from 2026-08-08 while the date was moving.
 */
export const education: Education = {
  institution: 'York University',
  credential: 'Honours BA, Computer Science (Co-op)',
  started: 'Sep 2023',
  expected: 'April 2028',
  location: 'Toronto, ON',
  monogram: 'YU',
  logo: { src: '/experience/york.png', width: 104, height: 104 },
};

/**
 * Where he finished high school (Mahyar, 2026-11-02: "I finished my grade 12 at
 * Cardinal Carter, grade 11 saint eliz"). The year is his resumes' (July 2023 and
 * Feb 2025: "Grade 12, Cardinal Carter CHS, 09/2022 - 06/2023"). It is the
 * Aurora school, York Catholic DSB (he confirmed, 2026-11-02); the row names no
 * town, as York's doesn't.
 */
export const highSchool: Education = {
  institution: 'Cardinal Carter Catholic High School',
  credential: 'Ontario Secondary School Diploma',
  finished: '2023',
  monogram: 'CC',
  // The school's crest, Cardinal Carter's arms ("Pax et Lux"), from the board's own
  // file: ycdsb.ca/wp-content/uploads/Cardinal-Carter-CHS.png (fetched 2026-11-02).
  logo: { src: '/experience/cardinal-carter.png', width: 144, height: 144 },
};

/**
 * Certificates, for the Education group. Their marks were fetched on 2026-11-02
 * at his request, from the issuers' own artwork, never redrawn: the
 * specialization wears DeepLearning.AI's ring (deeplearning.ai/dlai/assets/
 * dlai-icon.svg), the company that runs it, which reads better in a small tile
 * than Stanford's Block S; IBM its eight-bar logo in IBM Blue 60
 * (assets.ibm.com/is/image/ibm/ibm-logo-2x1).
 */
export const credentials: Credential[] = [
  {
    name: 'Machine Learning Specialization',
    issuer: 'Stanford University & DeepLearning.AI',
    earned: null,
    inProgress: true,
    monogram: 'DL',
    logo: { src: '/experience/deeplearning-ai.png', width: 144, height: 144 },
  },
  {
    name: 'Python for Data Science and AI',
    issuer: 'IBM',
    earned: 'Jan 2026',
    monogram: 'IBM',
    logo: { src: '/experience/ibm.png', width: 144, height: 144 },
    // TODO(Mahyar): the old site linked a Credly badge — resend the URL if you
    // want it linked, otherwise this renders as plain text.
  },
];
