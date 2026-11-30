/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR DATA LIVES HERE.
 *  Edit this one file and the whole journey rebuilds itself:
 *  every skill becomes a gem, every project becomes a tower,
 *  every milestone becomes a signpost on the road.
 *  Lines marked "TODO" still need your input.
 * ─────────────────────────────────────────────────────────────
 */

export interface Skill {
  name: string
  /** category shown under the gem, e.g. "Languages" */
  group: string
}

export interface Project {
  name: string
  description: string
  highlights: string[]
  tech: string[]
  live?: string
  repo?: string
  /** optional screenshot, put the file in /public and use e.g. "/projects/app.png" */
  image?: string
  /** tower colour */
  color?: string
}

export interface Milestone {
  year: string
  title: string
  org: string
  place?: string
  detail: string
  points?: string[]
  kind: 'education' | 'work'
}

export interface Achievement {
  title: string
  detail: string
  year?: string
}

export interface Profile {
  name: string
  title: string
  tagline: string
  location: string
  bio: string
  funFact: string
  skills: Skill[]
  projects: Project[]
  timeline: Milestone[]
  achievements: Achievement[]
  contact: {
    email: string
    github?: string
    linkedin?: string
    leetcode?: string
    codeforces?: string
    twitter?: string
    resume?: string
  }
}

const skills = (group: string, names: string[]): Skill[] => names.map((name) => ({ name, group }))

export const profile: Profile = {
  name: 'Mit Beladiya',
  title: 'Software Engineer',
  tagline: 'I build scalable systems, real-time apps and ML pipelines, and I compete in algorithms for fun.',
  location: 'Ahmedabad, India',
  bio:
    'I am a Computer Science graduate from Nirma University (CGPA 8.70) and a former Software Engineering ' +
    'Intern at Humantic AI. There I built systems processing 1.1M+ user records, AWS CloudWatch monitoring ' +
    'and end-to-end onboarding flows. I enjoy turning messy problems into reliable, well-observed software.',
  funFact: 'Knight on LeetCode (Top 4%), 3★ on CodeChef and Pupil on Codeforces. Contests are my idea of a weekend.',

  skills: [
    ...skills('Languages', ['C++', 'Python', 'C', 'JavaScript', 'TypeScript']),
    ...skills('Development', ['React.js', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'Flask']),
    ...skills('Databases', ['MySQL', 'MongoDB']),
    ...skills('Cloud & Infra', ['AWS CloudWatch']),
    ...skills('Tools & CS', ['Git', 'DSA', 'OOP', 'System Design']),
  ],

  projects: [
    {
      name: 'Collabify',
      description:
        'A Google Docs-style collaborative editor: real-time co-editing, live presence, @mentions and notifications, ' +
        'with organisations and role-based permissions.',
      highlights: [
        'Real-time sync for up to 50 concurrent users per room, with a unique cursor colour for each collaborator',
        'Infinite canvas editor (Tiptap) with 10+ shape types next to rich-text editing',
        'Role-based access control: admins and members in Clerk organisations',
        'Stitched Clerk (auth), Convex (data) and Liveblocks (real-time) into one platform',
      ],
      tech: ['Next.js', 'TypeScript', 'Convex', 'Clerk', 'Liveblocks', 'Tiptap'],
      repo: 'https://github.com/MitBeladiya001/Collabify',
      image: '/projects/collabify.png',
      color: '#4cc9f0',
    },
    {
      name: 'ValoPulse',
      description:
        'A computer-vision analyser for Valorant gameplay. Upload a match video and get kill-feed events, ' +
        'weapon usage and a full scoreboard, with no manual tagging.',
      highlights: [
        'Custom YOLOv8 model with 90% accuracy, trained on 40+ annotated frames augmented to 1,000+',
        'Parses the kill feed: killer, victim, weapon, headshots and wallbangs, plus team-colour detection',
        'Recognises 19 weapons and tracks their usage across the match',
        'Dashboard with 10+ metrics per session, from a Flask + OpenCV pipeline to a Next.js UI',
      ],
      tech: ['YOLOv8', 'OpenCV', 'Python', 'Flask', 'Next.js', 'TypeScript'],
      repo: 'https://github.com/MitBeladiya001/ValoPulse',
      color: '#ff5d73',
    },
    {
      name: 'Spell Checker',
      description:
        'Corrects whole paragraphs of misspelled text using dynamic programming over a 200K-word frequency dictionary.',
      highlights: [
        'Bottom-up Levenshtein edit distance (insert, delete, replace) with a memory-light DP table',
        'Hash-map dictionary lookup plus memoised corrections, so a repeated typo is fixed in O(1)',
        'Picks the most likely word among the nearest candidates by real-world usage frequency',
      ],
      tech: ['C++', 'STL', 'Dynamic Programming', 'Hashing', 'File I/O'],
      repo: 'https://github.com/MitBeladiya001/spell_correcter',
      color: '#ffd166',
    },
  ],

  timeline: [
    {
      year: '2022',
      title: 'B.Tech Computer Science & Engineering',
      org: 'Nirma University',
      place: 'Ahmedabad, Gujarat',
      detail: 'CGPA 8.70. Coursework: DSA (C++), OOP, OS, DBMS, SQL, AI & ML, Competitive Programming.',
      kind: 'education',
    },
    {
      year: '2026',
      title: 'Software Engineering Intern',
      org: 'Humantic AI',
      place: 'Bengaluru, Karnataka · Jan – Jul 2026',
      detail: 'Built production systems for internal business workflows.',
      points: [
        'Internal system processing 1.1M+ user records with real-time event-driven alerting',
        'AWS CloudWatch monitoring (custom metrics, dashboards, alerts) that cut mean time to resolution',
        'Owned the multi-step onboarding flow (Steps 1–5) end to end, integrated with backend auth',
        'Integrated discoverability standards: llms.txt, robots.txt, JSON-LD',
      ],
      kind: 'work',
    },
    {
      year: '2026',
      title: 'Graduated',
      org: 'Nirma University',
      place: 'June 2026',
      detail: 'B.Tech in Computer Science & Engineering with a CGPA of 8.70.',
      kind: 'education',
    },
  ],

  achievements: [
    { title: 'Runner-Up · Mined’25', detail: 'Glitch Over Track at Mined’25, a national-level hackathon by Nirma University.', year: '2025' },
    { title: 'Top 10 · HackNuthon', detail: 'Ranked in the top 10 at HackNuthon 5.0 (2024) and HackNuthon 6.0 (2025).', year: '2024–25' },
    { title: 'Competitive Programmer', detail: 'Knight on LeetCode (Top 4%), 3★ on CodeChef, Pupil on Codeforces.' },
    {
      title: 'Contest Ranks',
      detail: 'CodeChef ranks 263, 298 and 762 out of 20,000+. LeetCode Biweekly 147: rank 840 of 25,000+ (Top 3%).',
    },
  ],

  contact: {
    email: 'mit.beladiya001@gmail.com', // from your GitHub profile README
    github: 'https://github.com/MitBeladiya001',
    linkedin: 'https://www.linkedin.com/in/mit-beladiya/',
    leetcode: 'https://leetcode.com/Mit_Beladiya/',
    codeforces: 'https://codeforces.com/profile/MIT_BELADIYA',
    resume: '', // TODO: put resume.pdf in /public and set "/resume.pdf"
  },
}
