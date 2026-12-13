import { sections } from './site';

/**
 * The Co-op ePortfolio (/coop): his COOP 2100 ePortfolio, which the course
 * grades (2026-11-05). It holds what the course still asks for (goals and
 * portfolios, reflections, competency tags, course projects, a purpose
 * statement and a self-assessment). About Me and Career are already the home
 * page's About and Experience, so it links to them rather than repeating them.
 *
 * Every line is his own and final, word for word from his brief: change it
 * only with him. Kept off the page, by the course's rules and his: raw quiz
 * scores or the EQ rating table (summaries only), anything confidential from
 * FGF Brands (no internal platform names, no coworker names), and his student
 * number, phone number, address or birthdate.
 *
 * The essays (About Me, My Vision) are his PDFs, published as he sent them
 * (public/coop/); they open in a new tab, in the browser's own viewer.
 */

/** A link in the copy: an anchor on this page, another page of the site, or a file. */
export interface CoopLink {
  label: string;
  href: string;
  /**
   * A file to read (an essay's PDF): it opens in a new tab, in the browser's own
   * viewer, which has its own download button (LinkOut; Week 11, peer feedback).
   */
  newTab?: boolean;
}

/** Words with links among them. */
export type CoopText = string | (string | CoopLink)[];

/** A line led by its label in bold: Reflection, Progress, a goal's area. Its words may hold a link. */
export interface CoopLabelled {
  label: string;
  text: CoopText;
}

/** A competency the course grades, and why the work shows it, in his words. */
export interface CoopTag {
  name: string;
  why: string;
}

/**
 * A short diagram of steps among an artifact's lines, in the kit's style (as a
 * case study's steps are), named for screen readers by `label`.
 */
export interface CoopSteps {
  label: string;
  steps: { title: string; body: string }[];
}

/** A piece of evidence: what it is, line by line, and the competencies it shows. */
export interface CoopArtifact {
  title: string;
  /** A video shown under the title: a privacy-enhanced YouTube embed, and a plain link to watch it on YouTube. */
  video?: { src: string; title: string; watch: string };
  /** Where the title leads: the work's own page, or the file itself. */
  link?: Omit<CoopLink, 'label'>;
  lines: (CoopText | CoopLabelled | CoopSteps)[];
  tags: CoopTag[];
}

export interface CoopPortfolio {
  id: string;
  title: string;
  intro: string;
  artifacts: CoopArtifact[];
}

/** An entry of the contents: its name is the link, and a few words may follow it. */
export interface CoopEntry {
  label: string;
  href: string;
  note?: string;
  entries?: CoopEntry[];
}

/* ---------- Goal: Discover Myself, in four portfolios ---------- */

const dreams: CoopPortfolio = {
  id: 'dreams-and-goals',
  title: 'Dreams and Goals',
  intro:
    'Where I come from, why I chose computer science, and where I want to go. I hoped to learn what kind of engineer I want to become, and why.',
  artifacts: [
    {
      title: 'About Me essay (PDF)',
      link: { href: '/coop/about-me.pdf', newTab: true },
      lines: [
        {
          label: 'Reflection',
          text: 'In this essay I wrote about growing up in Tehran, moving to Canada for Grade 11 with weak English, and building BowlWise after three years at Pet Valu. Writing it next to my SWOT and values results showed me that my real strength is taking projects end to end, and that right now most of my values are about work. My long-term goal is to build my own AI company the way my dad built his, keeping his rules: never lose yourself, keep your work clean, and help people.',
        },
      ],
      tags: [
        { name: 'Communication Skills', why: 'a personal story written for a professional reader' },
        { name: 'Life-Long Learning', why: 'it connects where I started to where I am going' },
      ],
    },
    {
      title: 'My Vision as an Engineer (PDF)',
      link: { href: '/coop/my-vision.pdf', newTab: true },
      lines: [
        {
          label: 'Reflection',
          text: 'In this essay I described the engineer I want to be: running my own company that solves people’s actual problems with AI and agents they can trust. Writing it alongside the course reading on ethics and sustainability showed me that honesty and efficiency are not extras; they are how my work serves people, the environment and the businesses that pay for it. It also turned my biggest co-op lesson into a rule for the future: raising a concern only protects people when it comes with a concrete plan.',
        },
      ],
      tags: [
        { name: 'Ethics and Equity', why: 'it puts honest answers and public welfare ahead of what sells' },
        { name: 'Impact on Society and the Environment', why: 'it weighs the social, environmental and economic cost of the AI I build' },
      ],
    },
  ],
};

const interests: CoopPortfolio = {
  id: 'interests-and-skills',
  title: 'Interests and Skills',
  intro:
    'My skills assessments and the SMART goals I built from them. I hoped to learn where my real gaps are, so my goals would target the right things.',
  artifacts: [
    {
      title: 'Skills assessments (summary)',
      // Week 11: the learning style line went (Learning style at work covers it), and a Reflection came.
      lines: [
        'My Undergraduate Competencies Self-Assessment ranked three priorities for this year: communication, collaboration and leadership, and initiative and entrepreneurship. Agility and adaptability, critical thinking, curiosity and accessing information are already strengths.',
        {
          label: 'Reflection',
          text: 'The results showed me that my gaps are not technical: they are about working with people, which matches the weakness in my SWOT of working mostly alone. That is why my SMART goals target exactly these three areas.',
        },
      ],
      tags: [{ name: 'Life-Long Learning', why: 'I used the results to decide what to work on next' }],
    },
    // Week 10 (2026-11-23): a Progress line after each goal, and the finance user guide goal dropped.
    {
      title: 'SMART personal development goals (2026 to 2027), progress as of December 2026',
      lines: [
        {
          label: 'Communication',
          text: 'By March 26, 2027, present a short update on my work in team meetings at least every two weeks (at least 10) and ask my manager monthly how clearly I explained it.',
        },
        {
          label: 'Progress',
          text: 'Ahead of plan. I give a clear update in standup every day, and my manager has told me she is very happy with how I explain and demo my work.',
        },
        {
          label: 'Collaboration and leadership',
          text: 'By December 11, 2026, bring three evidence-backed technical proposals to my manager or team, each shaped by a teammate’s input, and track how many are adopted. By January 29, 2027, have three coffee chats with people outside my team and follow up with each.',
        },
        {
          label: 'Progress',
          text: [
            'Proposals: done early, all three brought to my team before the December 11 deadline, and the first was adopted (see ',
            { label: 'Work Portfolio', href: '#work-portfolio' },
            '). Coffee chats: done early, three with people outside my team.',
          ],
        },
        {
          label: 'Initiative and entrepreneurship',
          text: 'By August 20, 2027, take one real team problem at FGF Brands to a deployed AI tool that at least one team uses. By February 26, 2027, publicly launch the AI personal finance app I co-founded, then hold five user conversations by April 30, 2027.',
        },
        {
          label: 'Progress',
          text: [
            'AI tool: done early. The app builder I took over is live for business users, and the apps it builds keep their data in Databricks Lakebase (see ',
            { label: 'Work Portfolio', href: '#work-portfolio' },
            '). AI finance app: paused in November to focus on my co-op. I’ll set new dates if we restart it.',
          ],
        },
        {
          label: 'Reflection',
          text: 'I set these goals to answer my SWOT weaknesses: English as my second language, working mostly alone, and avoiding areas I don’t know yet. Three are already done early: the proposals, the coffee chats and the AI tool.',
        },
      ],
      tags: [
        { name: 'Life-Long Learning', why: 'goals for my own development, tracked over the year' },
        { name: 'Communication Skills', why: 'my communication goal targets it directly' },
      ],
    },
  ],
};

const values: CoopPortfolio = {
  id: 'values-and-personality',
  title: 'Values and Personality',
  intro:
    'What I value, how I learn, and how I handle emotions at work. I hoped to learn which values drive my choices and how I act under pressure at work.',
  artifacts: [
    {
      title: 'My values (summary)',
      lines: [
        'My top values are seeing people use what I build, long-term effort, helping people, intellectually stimulating work, creative work and being my own boss. The assessment missed the two that matter most to me: honesty and hard work.',
        {
          label: 'Reflection',
          text: 'Seeing my values written down explained choices I had already made: I built BowlWise because I want to see people use what I make, and I want my own AI company because I want to be my own boss. Adding honesty and hard work myself taught me that an assessment is a starting point, not the whole answer.',
        },
      ],
      tags: [
        {
          name: 'Professionalism',
          why: 'my values decide how I work, such as flagging problems instead of shipping them',
        },
      ],
    },
    {
      title: 'Learning style at work',
      lines: [
        'I am mainly a visual learner. At work I plan and explain my architecture with diagrams, and reading the team’s code was the fastest way for me to learn a new codebase in my first week.',
        {
          label: 'Reflection',
          text: 'Knowing this shapes how I prepare: I draw a design before I explain it to my team. It supports my communication goal of giving clear updates, and it helps me learn new tools faster.',
        },
      ],
      tags: [{ name: 'Life-Long Learning', why: 'knowing how I learn best helps me learn new tools faster' }],
    },
    {
      title: 'EQ reflection: the competency I am developing',
      lines: [
        'My EQ self-assessment showed that my lowest areas are empathy and conflict management. At my co-op, I told my manager a change needed more testing, but when I was told it was fine, I let it go, and the release broke for some users the next morning. I fixed it before the deadline, but the lesson was about me: raising a concern is not enough. The competency I am developing is conflict management: bringing a disagreement with a concrete plan, not just a worry.',
      ],
      tags: [
        { name: 'Professionalism', why: 'handling disagreement and pressure at work' },
        { name: 'Individual and Teamwork', why: 'a concern only helps if the team can act on it' },
      ],
    },
  ],
};

const credentials: CoopPortfolio = {
  id: 'building-credentials',
  title: 'Building Credentials',
  intro:
    'Work I have built and recognition I have earned, at school, at work and on my own. I hoped to show that my goals are backed by real work that people use.',
  artifacts: [
    {
      title: 'BowlWise',
      link: { href: '/work/bowlwise' },
      lines: [
        'A dog food recommendation platform I built after three years at Pet Valu. It is live on customer tablets in two Pet Valu stores.',
        // Peer feedback (2026-11-23): how it works. Each fact is the BowlWise page's
        // (content/projects.ts: its steps and approach).
        {
          label: 'How it works',
          text: 'An owner describes their dog in an eight-step form: size, age, activity, weight goal, allergies and any health conditions. My scoring engine sets aside foods that don’t suit that dog, such as any with an allergen, and scores the rest out of 100 on six factors. Ask BowlWise, a Claude agent with 15 tools, answers questions by calling the same engine, so its numbers match the results page.',
        },
        {
          label: 'Reflection',
          text: 'Customers kept asking me what to feed dogs with allergies, so I built a tool that answers honestly for each dog. It puts three of my values into practice: a product I can see, long-term effort, and helping people. People doubted it, but I kept going until it was live in stores. It also connects to my initiative and entrepreneurship goal: taking a real problem all the way to something people use.',
        },
        {
          label: 'What I would do differently',
          text: 'Start smaller. Next time I would put a simple version in stores sooner and add features based on what customers actually use.',
        },
      ],
      tags: [
        { name: 'Design', why: 'a complete product built for real users' },
        {
          name: 'Use of Engineering Tools',
          why: 'Python and FastAPI for the engine, React for the site, the Claude API for the chat agent',
        },
      ],
    },
    {
      title: 'Recognition',
      lines: [
        'My manager has told me she is very happy with how I explain and demo my work.',
        // His fix (2026-11-05): no FGF numbers on a public course page.
        ['My first technical proposal at work was adopted by the team (see ', { label: 'Work Portfolio', href: '#work-portfolio' }, ').'],
        'My team placed 3rd of 30+ teams at the Boson AI Higgs Audio Hackathon with Landline, and we were Georgian Build North finalists.',
        {
          label: 'Reflection',
          text: 'Explaining my work out loud has always been the hardest part for me as a second-language speaker, so this recognition means a lot. It shows me that preparation works, and I want to bring the same preparation to my next proposals.',
        },
      ],
      tags: [
        { name: 'Communication Skills', why: 'feedback on how I explain my work' },
        { name: 'Individual and Teamwork', why: 'my team’s placings at Boson AI and Georgian Build North' },
      ],
    },
  ],
};

const goal = {
  id: 'discover-myself',
  title: 'Goal: Discover Myself',
  intro:
    'Before I plan my career, I want to understand what drives me, what I am good at, and where I still need to grow. These four portfolios collect the assessments, goals and work that answer those questions.',
  portfolios: [dreams, interests, values, credentials],
};

/* ---------- Work Portfolio ----------
   Week 10 (2026-11-23): his co-op work, shared with his supervisor's approval.
   Laid out as Course Projects is. No internal platform names (never the
   platform's own name), no coworker names, no FGF numbers. */

const workPortfolio = {
  id: 'work-portfolio',
  title: 'Work Portfolio: AI Solutions Engineer Co-op, FGF Brands',
  intro:
    'My 12-month co-op on the AI team at FGF Brands (August 2026 to August 2027), building and shipping features for the company’s internal AI agent platform. Shared with my supervisor’s approval.',
  projects: [
    {
      title: 'App builder: from security review to a live tool',
      lines: [
        'I took over the platform’s app builder, a tool that builds a working app from a user’s prompt. I found scope and security problems, designed a new architecture, wrote up each fix, and pushed to fix them before it was shared. It is now live for business users, and the apps it builds keep their data in Databricks Lakebase, a database inside the company’s data platform.',
        {
          label: 'Reflection',
          text: 'I learned that flagging a problem only helps when it comes with a plan the team can act on. It matters because a tool people rely on has to be safe before it is fast. It is the first AI tool I have taken from a real team problem to something people use, which was my initiative goal.',
        },
      ],
      tags: [
        { name: 'Design', why: 'I designed its new architecture for real users' },
        { name: 'Professionalism', why: 'I raised the security issues before it shipped, not after' },
      ],
    },
    {
      title: 'Web search within the company’s data rules',
      lines: [
        'My first big task was adding web search to the platform’s AI agents. I first suggested a model’s built-in web search, but it did not fit the company’s data rules, so I recommended and built it on Azure’s Bing-based search instead.',
        {
          label: 'Reflection',
          text: 'I learned that at a large company, data rules shape the architecture, and a rejected idea can lead to a safer design. It matters because these agents work with company information. It connects to my goal of building AI that people can trust.',
        },
      ],
      tags: [
        { name: 'Problem Analysis', why: 'I weighed the options against the company’s data rules' },
        { name: 'Ethics and Equity', why: 'it respects how the company handles its data' },
      ],
    },
    {
      title: 'Making an agent cheaper and faster',
      lines: [
        // Week 11: in plain language (peer feedback), then the change as three steps.
        'One of our agents was wasting calls on every turn, so I measured where and proposed a fix. It was my first technical proposal, and the team adopted it.',
        {
          label: 'The proposal in three steps',
          steps: [
            {
              title: 'Measured',
              body: 'Every turn, it re-read every tool’s full description and the files it had already added and edited.',
            },
            { title: 'Changed', body: 'How it loads its tools and connects to MCP servers, the connectors that give an agent its tools.' },
            { title: 'Result', body: 'Much cheaper and faster on our benchmarks.' },
          ],
        },
        {
          label: 'Reflection',
          text: 'I learned to bring evidence, not opinions, when I propose a change. It matters because every agent call costs money and energy. It connects to my SMART goal of evidence-backed proposals and to the efficient AI I describe in My Vision.',
        },
        {
          label: 'What I would do differently',
          text: 'Write it up first. Next time I would share a short written proposal with my evidence before changing any code, so the team can shape it early.',
        },
      ],
      tags: [
        { name: 'Problem Analysis', why: 'the proposal came from measuring where the agent wasted calls' },
        { name: 'Economics and Project Management', why: 'it cut the cost of running the agent' },
      ],
    },
  ] satisfies CoopArtifact[],
};

/* ---------- Course Projects ---------- */

const courseProjects = {
  id: 'course-projects',
  title: 'Projects',
  intro: 'Course and personal projects, each tagged with the competencies it shows.',
  projects: [
    {
      title: 'EECS 4070 Directed Studies: Graph-Native Retrieval for Clinical LLM Agents',
      link: { href: '/work/graph-rag-fhir' },
      lines: [
        'Research with Prof. Manos Papagelis on how tool-calling LLM agents find information in FHIR health records.',
        {
          label: 'Reflection',
          // His fix (2026-11-05): the results stay under wraps here too, as on the research page.
          text: 'I built a tool that lets an agent follow the links between a patient’s records, and tested it with 1,489 agent runs under a test plan fixed before the main runs. The results are under wraps for now. This project pushed me into an area I didn’t know, which my SWOT lists as a weakness, and showed me how much I still have to learn.',
        },
      ],
      tags: [
        { name: 'Investigation', why: 'a planned experiment with statistical tests' },
        { name: 'Use of Engineering Tools', why: 'Python, FHIR, LLM agents' },
      ],
    },
    // Week 11: the COOP 2100 pointer went; both papers are tagged in the goal sections.
    {
      title: 'Landline',
      link: { href: '/work/landline' },
      lines: [
        'A voice agent for Toronto renters: the renter talks to it, a live map re-ranks listings, and it phones the listing agents and texts back what they said. My role: the web app, the Expo mobile app and the read API, on a team of three. We placed 3rd of 30+ teams at the Boson AI Higgs Audio Hackathon and were Georgian Build North finalists.',
        {
          label: 'Reflection',
          text: 'Landline grew out of Realest, an earlier hackathon project my team couldn’t finish because we planned badly. This time our planning and teamwork went much better: I owned the web app, the mobile app and the read API, and we placed 3rd. I learned that on a team, a clear plan matters as much as the code, and it connects to my collaboration and leadership goal.',
        },
      ],
      tags: [
        { name: 'Individual and Teamwork', why: 'a team of three with a clear split of the work' },
        { name: 'Use of Engineering Tools', why: 'Next.js for the web app, Expo for the mobile app, FastAPI for the API' },
      ],
    },
  ] satisfies CoopArtifact[],
};

/* ---------- Why Me (final, 2026-12-13) ---------- */

const whyMe: CoopArtifact = {
  title: 'Why Me? (2-minute video)',
  video: {
    src: 'https://www.youtube-nocookie.com/embed/HhCoBrS1V8s',
    title: 'Why Me? A two-minute video by Mahyar Jaberi',
    watch: 'https://youtu.be/HhCoBrS1V8s',
  },
  lines: [
    {
      label: 'Reflection',
      text: 'Talking to a camera has always been the hardest thing for me, so this video was practice as much as a pitch. I kept the story to three parts: BowlWise, my co-op, and where I’m headed. It connects to my communication goal, because explaining my work out loud is the skill I’m building at work too.',
    },
  ],
  tags: [{ name: 'Communication Skills', why: 'a two-minute pitch written for an employer' }],
};

/* ---------- Self-Assessment ---------- */

const selfAssessment = {
  id: 'self-assessment',
  title: 'Self-Assessment and Critique',
  body: 'Where I am strong: taking projects end to end, and adapting fast when priorities change. How I have grown: speaking was always the part I ran away from, and now I give a clear update in standup every day. Where I am still growing: speaking confidently in my second language, raising disagreements with a plan, and slowing down to test before I ship. What I would do differently: push back with a plan. When I doubted a release this term and let it go, it broke for some users the next morning, so next time I will bring a test plan, not just a worry. The AI tool in my initiative goal is already live: the app builder I took over. My next step is following my two newest proposals through to a decision.',
};

export const coop = {
  href: '/coop',
  /** The page's title, and the footer's link to it. */
  title: 'Co-op ePortfolio',
  /** Shown right under the title. The first sentence is also the page's description. */
  purpose: [
    'This ePortfolio shows who I am as an emerging AI engineer, the evidence behind my growth during my co-op at FGF Brands, and the goals I am working toward.',
    'It is organized around one goal, Discover Myself, with my co-op work and course projects as proof of what I can build.',
    'It is written for employers hiring for AI engineering roles.',
  ],
  /**
   * Descriptive and linked. About Me and Career are the home page's sections;
   * the rest are this page's own, named as their headings are.
   */
  contents: {
    label: 'Contents',
    /** Under the list, muted like the entries' notes (Week 12). */
    note: 'Reflections are attached to every artifact, each with the competencies it shows and why.',
    entries: [
      { label: 'About Me', href: `/#${sections.about.id}`, note: 'who I am and where I’m going (home page)' },
      { label: 'Career', href: `/#${sections.experience.id}`, note: 'experience, education and resume (home page)' },
      {
        label: goal.title,
        href: `#${goal.id}`,
        entries: goal.portfolios.map((p) => ({ label: p.title, href: `#${p.id}` })),
      },
      { label: workPortfolio.title, href: `#${workPortfolio.id}` },
      { label: courseProjects.title, href: `#${courseProjects.id}` },
      { label: selfAssessment.title, href: `#${selfAssessment.id}` },
      { label: 'Contact', href: `/#${sections.contact.id}`, note: 'LinkedIn, GitHub, email and resume (home page)' },
    ] satisfies CoopEntry[],
  },
  /** Over each artifact's competency tags. */
  tagsLabel: 'Tags',
  /** The video under the purpose. */
  whyMe,
  /**
   * The header menu on this page only (NavBar, through app/layout.tsx); every other page
   * keeps the site's. The resume opens in a new tab, as the essays do.
   */
  menu: [
    { label: 'About Me', href: `/#${sections.about.id}` },
    { label: 'Career', href: `/#${sections.experience.id}` },
    { label: 'Goals', href: `#${goal.id}` },
    { label: 'Work Portfolio', href: '#work-portfolio' },
    { label: 'Projects', href: '#course-projects' },
    { label: 'Contact', href: `/#${sections.contact.id}` },
    { label: 'Resume', href: '/resume.pdf', newTab: true },
  ],
  goal,
  workPortfolio,
  courseProjects,
  selfAssessment,
};
