/**
 * Sample catalogue for LOUMOO University. All names, dates and offers are
 * illustrative: replace this file with the real catalogue (or an API client).
 */
import libraryCards from 'virtual:library';
import type {
  CatalogItem,
  Course,
  LibraryCourse,
  EventItem,
  Lesson,
  Opportunity,
  Program,
  School,
  SchoolId,
  Story,
  StudioCourse,
} from './types';

export const schools: School[] = [
  {
    kind: 'school',
    id: 'computing',
    title: 'School of Artificial Intelligence and Computing',
    short: 'AI & Computing',
    image: 'computing',
    summary: 'Models, data and intelligent systems, understood well enough to build them responsibly.',
    body: [
      'Computing at LOUMOO is taught through projects that ship. From the first semester, students write code that other people use, read and criticize.',
      'Small studio groups meet every week with a practicing engineer, so theory is always close to the problem it solves.',
    ],
  },
  {
    kind: 'school',
    id: 'software',
    title: 'School of Software Engineering',
    short: 'Software',
    image: 'keyboard',
    summary: 'Programs that are correct, readable and ready for other people to change.',
    body: [
      'Software engineering starts with small programs written carefully and grows into systems that teams can maintain for years.',
      'Courses move from programming fundamentals to testing, architecture and distributed systems, with code to run at every step.',
    ],
  },
  {
    kind: 'school',
    id: 'infrastructure',
    title: 'School of Digital Infrastructure',
    short: 'Infrastructure',
    summary: 'Servers, networks and security: the ground every digital service stands on.',
    body: [
      'Infrastructure is learned by building it, breaking it and recovering it on purpose.',
      'Courses cover systems administration, networking, the cloud and security, with a steady emphasis on what happens when things fail.',
    ],
  },
  {
    kind: 'school',
    id: 'business',
    title: 'School of Business and Entrepreneurship',
    short: 'Business',
    image: 'wireframes',
    summary: 'Founders and operators who learn by starting something.',
    body: [
      'Teams launch a small venture in first year and run it, with real customers and real books, until graduation.',
      'Finance, marketing and law are taught at the moment the venture needs them.',
    ],
  },
  {
    kind: 'school',
    id: 'sales',
    title: 'School of Sales and Commercial Strategy',
    short: 'Sales',
    summary: 'How organizations find, win and keep customers honestly.',
    body: [
      'Commercial work is a discipline with methods, evidence and ethics of its own.',
      'Courses cover prospecting, discovery, negotiation and account management, practiced on realistic scenarios.',
    ],
  },
  {
    kind: 'school',
    id: 'marketing',
    title: 'School of Marketing and Growth',
    short: 'Marketing',
    summary: 'Understand people, make a clear promise and measure whether it was kept.',
    body: [
      'Marketing joins research, creative work and measurement.',
      'Courses cover strategy, search, content, paid media and analytics, with the arithmetic that shows whether a campaign paid for itself.',
    ],
  },
  {
    kind: 'school',
    id: 'media',
    title: 'School of Content and Media',
    short: 'Media',
    summary: 'Stories in words, pictures and sound, made with craft and intent.',
    body: [
      'Good media work starts from an audience and a purpose, then chooses the form.',
      'Courses cover narrative, photography, film, editing and distribution, built around finished pieces.',
    ],
  },
  {
    kind: 'school',
    id: 'design',
    title: 'School of Product, Design and Architecture',
    short: 'Product & Design',
    image: 'models',
    summary: 'Studios where drawings become models and models become places.',
    body: [
      'The studio is the classroom. You draw, build, test and defend your work in front of peers and visiting designers.',
      'Climate, craft and community shape every brief, from a market stall to a whole neighborhood.',
    ],
  },
  {
    kind: 'school',
    id: 'finance',
    title: 'School of Finance',
    short: 'Finance',
    summary: 'Read the numbers, question them and decide with them.',
    body: [
      'Finance is the language organizations use to describe what they own, owe and expect.',
      'Courses build from accounting to analysis, valuation and capital allocation, using worked figures throughout.',
    ],
  },
  {
    kind: 'school',
    id: 'leadership',
    title: 'School of Leadership and Personal Development',
    short: 'Leadership',
    summary: 'Lead people, think clearly and look after the body that does the work.',
    body: [
      'Leadership, communication and judgment can be studied and practiced like any other craft.',
      'Courses draw on research in psychology and management, and on physical training and nutrition for sustained performance.',
    ],
  },
  {
    kind: 'school',
    id: 'health',
    title: 'School of Health Sciences',
    short: 'Health',
    image: 'microscope',
    summary: 'Evidence, care and community, from the lab bench to the clinic.',
    body: [
      'Students pair laboratory science with fieldwork in clinics and communities from their second year.',
      'The goal is practitioners who can read the evidence, explain it kindly and act on it.',
    ],
  },
  {
    kind: 'school',
    id: 'engineering',
    title: 'School of Engineering',
    short: 'Engineering',
    image: 'instruments',
    summary: 'Energy and infrastructure that keep a warming world running.',
    body: [
      'Our rooftop array, workshop and grid simulator let students measure real systems instead of only modelling them.',
      'Every year ends with a build: something that is installed, tested and documented for the next cohort.',
    ],
  },
  {
    kind: 'school',
    id: 'law',
    title: 'School of Law',
    short: 'Law',
    image: 'gavel',
    summary: 'Argument, ethics and the institutions that hold societies together.',
    body: [
      'Weekly moots and drafting clinics build the two habits lawyers rely on most: careful reading and precise writing.',
      'A supervised legal aid clinic lets senior students serve real clients.',
    ],
  },
];

export const programs: Program[] = [
  {
    kind: 'program',
    id: 'bsc-computer-science',
    title: 'Computer Science',
    award: 'BSc',
    years: 3,
    mode: 'Full time',
    school: 'computing',
    image: 'computing',
    summary: 'Build software that holds up in the real world.',
    body: [
      'A rigorous foundation in programming, algorithms and systems, followed by two years of building products in small teams.',
      'You will leave with a portfolio of shipped work, code reviews from practicing engineers and the habit of explaining your decisions.',
    ],
    highlights: ['A team product shipped every year', 'Weekly code review with industry mentors', 'Final-year studio with a partner organisation'],
    careers: ['Software engineer', 'Product engineer', 'Security analyst', 'Graduate research'],
    courseIds: ['programming-fundamentals', 'algorithms', 'machine-learning'],
  },
  {
    kind: 'program',
    id: 'bsc-data-ai',
    title: 'Data Science & AI',
    award: 'BSc',
    years: 3,
    mode: 'Full time',
    school: 'computing',
    image: 'network',
    summary: 'Turn messy data into decisions you can defend.',
    body: [
      'Statistics, programming and machine learning, grounded in problems from health, agriculture and finance.',
      'Ethics is not a module at the end. Every project documents who the data is about and who the model affects.',
    ],
    highlights: ['Real datasets from partner organisations', 'Model evaluation and fairness from year one', 'A public capstone presentation'],
    careers: ['Data analyst', 'Machine learning engineer', 'Product analyst', 'Researcher'],
    courseIds: ['machine-learning', 'algorithms', 'ai-agents'],
  },
  {
    kind: 'program',
    id: 'ba-architecture',
    title: 'Architecture',
    award: 'BA',
    years: 3,
    mode: 'Full time',
    school: 'design',
    image: 'studio',
    summary: 'Design places that are beautiful, useful and kind to the climate.',
    body: [
      'Studio work three days a week, supported by structures, materials and building history.',
      'Briefs are set with local communities, so your drawings are judged by the people who would live with them.',
    ],
    highlights: ['A personal desk in the design studio', 'Passive cooling and local materials', 'Public exhibition every June'],
    careers: ['Architectural assistant', 'Urban designer', 'Sustainability consultant', 'Further study'],
    courseIds: ['design-thinking'],
  },
  {
    kind: 'program',
    id: 'bsc-public-health',
    title: 'Public Health',
    award: 'BSc',
    years: 4,
    mode: 'Full time',
    school: 'health',
    image: 'health',
    summary: 'Protect communities before they ever reach the clinic.',
    body: [
      'Epidemiology, biostatistics and health systems, combined with supervised placements from year two.',
      'You will design an intervention, measure whether it worked and report the result honestly.',
    ],
    highlights: ['Placements from year two', 'Field methods and biostatistics lab', 'Community capstone project'],
    careers: ['Public health officer', 'Epidemiology analyst', 'Program manager', 'Clinical pathway'],
    courseIds: ['human-anatomy'],
  },
  {
    kind: 'program',
    id: 'beng-renewable-energy',
    title: 'Renewable Energy Engineering',
    award: 'BEng',
    years: 4,
    mode: 'Full time',
    school: 'engineering',
    image: 'solar',
    summary: 'Design the grids, panels and storage that power what comes next.',
    body: [
      'Electrical and mechanical fundamentals applied to solar, wind, storage and micro-grids.',
      'The campus rooftop array is your laboratory: you will monitor it, maintain it and improve it.',
    ],
    highlights: ['Hands-on time on a working solar roof', 'Micro-grid design studio', 'Industry placement in year three'],
    careers: ['Energy engineer', 'Grid planner', 'Installation lead', 'Energy entrepreneur'],
    courseIds: ['solar-installation'],
  },
  {
    kind: 'program',
    id: 'bba-entrepreneurship',
    title: 'Entrepreneurship',
    award: 'BBA',
    years: 3,
    mode: 'Full time',
    school: 'business',
    image: 'startup',
    summary: 'Start a venture in year one. Learn the rest by running it.',
    body: [
      'Accounting, marketing and operations, taught alongside a venture your team owns from the first month.',
      'Mentors are founders who will tell you what went wrong as readily as what went right.',
    ],
    highlights: ['Seed budget for first-year ventures', 'Founder mentorship every two weeks', 'Customer discovery before code'],
    careers: ['Founder', 'Operations lead', 'Product manager', 'Venture analyst'],
    courseIds: ['accounting-fundamentals', 'entrepreneurial-finance', 'design-thinking'],
  },
  {
    kind: 'program',
    id: 'llb-law',
    title: 'Law',
    award: 'LLB',
    years: 3,
    mode: 'Full time',
    school: 'law',
    image: 'law',
    summary: 'Argue carefully, write precisely, serve justly.',
    body: [
      'Constitutional, contract, criminal and international law, with drafting and advocacy practice every week.',
      'The legal aid clinic puts senior students in front of real clients under close supervision.',
    ],
    highlights: ['Weekly moot court', 'Supervised legal aid clinic', 'Bilingual drafting workshops'],
    careers: ['Legal practice', 'Policy advisor', 'Compliance officer', 'Judicial service'],
    courseIds: ['mooting'],
  },
];

/** Lesson helper keeps the course list readable. */
function lesson(id: string, title: string, minutes: number, idea: string, points: string[], practice: string): Lesson {
  return { id, title, minutes, idea, points, practice };
}

const studioCourses: StudioCourse[] = [
  {
    kind: 'course',
    id: 'algorithms',
    code: 'CS 220',
    title: 'Algorithms & Problem Solving',
    school: 'computing',
    image: 'keyboard',
    weeks: 12,
    level: 'Intermediate',
    hoursPerWeek: 8,
    credits: 6,
    instructor: 'Dr. Kwame Asante',
    summary: 'Recognize the shape of a problem, choose a strategy and prove it works.',
    outcomes: ['Analyze time and memory costs', 'Apply divide and conquer, greedy and dynamic programming', 'Model problems as graphs'],
    modules: [
      {
        title: 'Thinking in complexity',
        lessons: [
          lesson('big-o', 'What growth really means', 14, 'Big-O describes how work grows as inputs grow, not how fast a laptop is.', ['Count the dominant operation', 'Drop constants, keep the shape', 'Worst case is a promise; average case is a forecast'], 'Time two sorting functions on 1,000 and 100,000 items and explain the gap.'),
          lesson('recursion', 'Recursion without fear', 18, 'A recursive solution trusts itself on a smaller problem and only has to handle one step.', ['Always name the base case first', 'Make the input strictly smaller', 'Draw the call tree to see repeated work'], 'Write a recursive binary search and trace it on eight numbers.'),
          lesson('divide', 'Divide and conquer', 16, 'Split, solve each half, then combine. The combine step usually decides the cost.', ['Merge sort is the model example', 'Balance the split', 'The master theorem is a shortcut, not magic'], 'Count inversions in an array using a modified merge sort.'),
        ],
      },
      {
        title: 'Strategies and graphs',
        lessons: [
          lesson('greedy', 'When greed is enough', 15, 'A greedy choice works only when a locally best step never blocks the best whole answer.', ['Look for an exchange argument', 'Test on small counterexamples', 'Sorting is often step one'], 'Schedule the most non-overlapping study sessions from a list of time ranges.'),
          lesson('dynamic', 'Dynamic programming', 22, 'Store answers to overlapping subproblems so each one is solved once.', ['Define the state in one sentence', 'Write the recurrence before code', 'Reduce memory once it works'], 'Solve the minimum coin change problem bottom-up.'),
          lesson('graphs', 'Graph traversal', 20, 'Breadth-first search finds shortest unweighted paths; depth-first search reveals structure.', ['Choose adjacency lists for sparse graphs', 'Mark nodes when you enqueue them', 'Cycles show up as back edges'], 'Find the shortest route between two buildings on a campus map.'),
        ],
      },
    ],
    materials: [
      { id: 'alg-reading', kind: 'Reading list', title: 'Reading list', content: 'Algorithms & Problem Solving\n\n1. Chapter on asymptotic notation\n2. Chapter on divide and conquer\n3. Chapter on dynamic programming\n4. Chapter on graph algorithms\n' },
      { id: 'alg-notes', kind: 'Notes', title: 'Lecture notes: graph traversal', content: 'Graph traversal\n\nBFS uses a queue and visits by distance.\nDFS uses a stack (or recursion) and goes deep first.\nBoth run in O(V + E) with adjacency lists.\n' },
    ],
  },
  {
    kind: 'course',
    id: 'machine-learning',
    code: 'CS 310',
    title: 'Machine Learning Foundations',
    school: 'computing',
    image: 'lecture',
    weeks: 12,
    level: 'Intermediate',
    hoursPerWeek: 9,
    credits: 6,
    instructor: 'Prof. Samuel Otieno',
    summary: 'Train models, question them, and know when not to use one.',
    outcomes: ['Frame a problem as prediction or grouping', 'Evaluate models without fooling yourself', 'Explain limits and risks to non-specialists'],
    modules: [
      {
        title: 'From data to model',
        lessons: [
          lesson('framing', 'Framing the problem', 12, 'Decide what you are predicting, for whom, and what happens when you are wrong.', ['Write the decision the model supports', 'Pick a baseline a person could follow', 'List who is affected by errors'], 'Frame a model that predicts library demand by hour.'),
          lesson('features', 'Features and leakage', 17, 'Leakage happens when training data secretly contains the answer.', ['Split before you transform', 'Respect time order', 'Suspiciously high scores are a clue'], 'Find the leaking column in a sample student dataset.'),
          lesson('linear', 'Linear models', 19, 'A weighted sum is simple, fast and easier to explain than most alternatives.', ['Scale features before comparing weights', 'Regularize to prevent overfitting', 'Inspect residuals'], 'Fit a linear model to electricity use and plot the errors.'),
        ],
      },
      {
        title: 'Honest evaluation',
        lessons: [
          lesson('metrics', 'Choosing a metric', 15, 'Accuracy hides failures when one class is rare.', ['Use precision and recall for rare events', 'Report a confusion matrix', 'Tie the metric to the cost of mistakes'], 'Compare two classifiers that share the same accuracy.'),
          lesson('validation', 'Cross-validation', 14, 'Every example gets a turn as unseen data, giving a steadier estimate.', ['Keep a final test set untouched', 'Group related rows together', 'Report the spread, not only the mean'], 'Run five-fold validation and write down the variance.'),
          lesson('fairness', 'Fairness and limits', 18, 'A model can be accurate overall and still fail a whole group of people.', ['Slice metrics by group', 'Document what the data does not cover', 'Have a way for people to appeal'], 'Write a one-page model card for your project.'),
        ],
      },
    ],
    materials: [
      { id: 'ml-guide', kind: 'Guide', title: 'Model card template', content: 'Model card\n\nPurpose:\nData used:\nWho it affects:\nMetrics by group:\nKnown limits:\nHow to appeal a decision:\n' },
      { id: 'ml-notes', kind: 'Notes', title: 'Lecture notes: metrics', content: 'Precision = TP / (TP + FP)\nRecall = TP / (TP + FN)\nF1 = 2PR / (P + R)\n' },
    ],
  },
  {
    kind: 'course',
    id: 'design-thinking',
    code: 'DS 140',
    title: 'Design Thinking Studio',
    school: 'design',
    image: 'models',
    weeks: 8,
    level: 'Introductory',
    hoursPerWeek: 6,
    credits: 4,
    instructor: 'Ms. Lindiwe Dube',
    summary: 'Understand people first, then prototype your way to something useful.',
    outcomes: ['Run respectful user interviews', 'Turn observations into a clear problem', 'Prototype and test quickly'],
    modules: [
      {
        title: 'Understand',
        lessons: [
          lesson('interviews', 'Interviewing without leading', 13, 'Ask about what people did last time, not what they would do someday.', ['Start broad, then narrow', 'Silence is a tool', 'Write down exact words'], 'Interview two students about how they find a quiet place to study.'),
          lesson('empathy', 'Empathy maps', 11, 'Separate what someone says, does, thinks and feels to notice the gaps.', ['Contradictions are insights', 'Do not invent feelings', 'One map per person'], 'Map one of your interviews on a single page.'),
          lesson('problem', 'Framing a point of view', 12, 'A good problem statement names a person, a need and why it matters.', ['Avoid hiding a solution inside it', 'Make it small enough to test', 'Rewrite it three times'], 'Write three “How might we” questions from your map.'),
        ],
      },
      {
        title: 'Make and test',
        lessons: [
          lesson('ideate', 'Many ideas, then few', 10, 'Quantity first gives you something to choose from.', ['Sketch, do not describe', 'Build on others before judging', 'Vote on impact and effort'], 'Sketch twelve ideas in ten minutes.'),
          lesson('prototype', 'Paper before pixels', 14, 'The cheapest prototype that can answer your question is the right one.', ['Decide the question first', 'Rough work invites honest feedback', 'Plan to throw it away'], 'Build a paper version of your idea in one hour.'),
          lesson('test', 'Testing and listening', 15, 'Watch what people do with the prototype and resist explaining it.', ['Give a task, not a tour', 'Note where they hesitate', 'Change one thing at a time'], 'Test with three people and list what you will change.'),
        ],
      },
    ],
    materials: [
      { id: 'dt-worksheet', kind: 'Worksheet', title: 'Empathy map worksheet', content: 'Empathy map\n\nSays:\nDoes:\nThinks:\nFeels:\nSurprise:\n' },
      { id: 'dt-guide', kind: 'Guide', title: 'Prototype test guide', content: 'Prototype test\n\nQuestion we are testing:\nTask we will give:\nWhat we expect:\nWhat happened:\nWhat changes:\n' },
    ],
  },
  {
    kind: 'course',
    id: 'academic-writing',
    code: 'EN 110',
    title: 'Academic Writing',
    school: 'law',
    image: 'lamp',
    weeks: 6,
    level: 'Introductory',
    hoursPerWeek: 4,
    credits: 4,
    instructor: 'Dr. Clara Mensah',
    summary: 'Say one clear thing, support it well and give credit honestly.',
    outcomes: ['Build an argument with a clear claim', 'Use and cite sources properly', 'Edit for clarity'],
    modules: [
      {
        title: 'Argument',
        lessons: [
          lesson('thesis', 'A claim worth defending', 10, 'A thesis is a sentence someone could reasonably disagree with.', ['Be specific', 'Say why it matters', 'Let the evidence change it'], 'Turn a topic into three possible claims.'),
          lesson('paragraphs', 'Paragraphs that carry weight', 12, 'Each paragraph makes one point and shows its evidence.', ['Lead with the point', 'Explain the quotation', 'End by linking back'], 'Rewrite a long paragraph as two focused ones.'),
          lesson('structure', 'Structuring a literature review', 16, 'Group sources by idea, not one paper at a time.', ['Find the disagreement', 'Compare methods', 'Name the gap'], 'Sort six sources into three themes.'),
        ],
      },
      {
        title: 'Craft',
        lessons: [
          lesson('citations', 'Citing honestly', 9, 'Citations let readers check you and give others their due.', ['Record sources as you read', 'Quote sparingly', 'Paraphrase with attribution'], 'Cite a book, an article and a web page in one style.'),
          lesson('editing', 'Editing for clarity', 13, 'Cut what does not help the reader, then cut a little more.', ['Prefer verbs to nouns', 'One idea per sentence', 'Read it aloud'], 'Cut 20% from your last assignment without losing meaning.'),
          lesson('feedback', 'Using feedback', 8, 'Feedback is information about readers, not a verdict on you.', ['Look for patterns', 'Reply to each comment', 'Plan revisions before editing'], 'Make a revision plan from a peer review.'),
        ],
      },
    ],
    materials: [
      { id: 'aw-guide', kind: 'Guide', title: 'Citation quick guide', content: 'Citation quick guide\n\nBook: Author (Year). Title. Publisher.\nArticle: Author (Year). Title. Journal, volume(issue), pages.\nWeb: Author (Year). Title. Site. URL (accessed date).\n' },
    ],
  },
  {
    kind: 'course',
    id: 'human-anatomy',
    code: 'HS 101',
    title: 'Foundations of Human Anatomy',
    school: 'health',
    image: 'microscope',
    weeks: 10,
    level: 'Introductory',
    hoursPerWeek: 7,
    credits: 6,
    instructor: 'Dr. Miriam Owusu',
    summary: 'Learn the body’s structures and how each shape serves its job.',
    outcomes: ['Use anatomical language', 'Relate structure to function', 'Read basic histology slides'],
    modules: [
      {
        title: 'Orientation',
        lessons: [
          lesson('language', 'The language of position', 12, 'Shared directional terms stop two clinicians from meaning opposite things.', ['Anatomical position is the reference', 'Proximal and distal describe limbs', 'Planes slice the body three ways'], 'Describe the path from wrist to elbow using anatomical terms.'),
          lesson('tissues', 'Four basic tissues', 15, 'Epithelial, connective, muscle and nervous tissue build every organ.', ['Shape hints at function', 'Matrix matters in connective tissue', 'Compare slides side by side'], 'Identify the tissue in four sample images.'),
          lesson('heart', 'The heart as a double pump', 18, 'Two circuits run side by side: one to the lungs, one to the body.', ['Valves keep flow one way', 'Left wall is thicker', 'Trace a single red cell'], 'Draw blood flow from the vena cava to the aorta.'),
        ],
      },
      {
        title: 'Systems',
        lessons: [
          lesson('skeleton', 'Bones and joints', 16, 'Joints trade stability for range of movement.', ['Classify by shape and movement', 'Ligaments hold, tendons pull', 'Landmarks guide examination'], 'Name the joints used when you stand up.'),
          lesson('lungs', 'Breathing mechanics', 14, 'Air moves because pressure changes, not because lungs pull.', ['Diaphragm leads quiet breathing', 'Alveoli maximize surface', 'Surfactant stops collapse'], 'Explain a collapsed lung in plain language.'),
          lesson('nervous', 'The nervous system map', 17, 'Central and peripheral divisions share one job: sense, decide, act.', ['Sensory in, motor out', 'Reflexes skip the brain first', 'Autonomic balance matters'], 'Sketch the knee-jerk reflex arc.'),
        ],
      },
    ],
    materials: [
      { id: 'ha-reading', kind: 'Reading list', title: 'Reading list', content: 'Foundations of Human Anatomy\n\n1. Introduction to anatomical terms\n2. Basic histology\n3. Cardiovascular system\n4. Respiratory system\n' },
    ],
  },
  {
    kind: 'course',
    id: 'entrepreneurial-finance',
    code: 'BA 230',
    title: 'Finance for Founders',
    school: 'business',
    image: 'wireframes',
    weeks: 6,
    level: 'Introductory',
    hoursPerWeek: 5,
    credits: 4,
    instructor: 'Mr. Daniel Kamara',
    summary: 'Know your numbers well enough to make the next decision.',
    outcomes: ['Build a simple cash forecast', 'Price with unit economics', 'Explain your runway'],
    modules: [
      {
        title: 'Cash',
        lessons: [
          lesson('cashflow', 'Cash is not profit', 11, 'A profitable business can still run out of money while waiting to be paid.', ['Track timing, not only totals', 'Invoice immediately', 'Keep a buffer'], 'Forecast three months of cash for a campus café.'),
          lesson('units', 'Unit economics', 14, 'If one sale loses money, a thousand sales lose more.', ['Count every variable cost', 'Contribution margin pays the rent', 'Revisit monthly'], 'Calculate the margin on a printed T-shirt.'),
          lesson('pricing', 'Setting a price', 12, 'Price reflects value to the buyer as much as cost to you.', ['Test more than one price', 'Simple tiers beat complex ones', 'Discounts teach habits'], 'Interview five customers about what they pay today.'),
        ],
      },
      {
        title: 'Funding',
        lessons: [
          lesson('runway', 'Runway', 9, 'Runway is how many months you can keep going at the current burn.', ['Cash divided by monthly burn', 'Plan the next step before six months', 'Cut early, not late'], 'Compute your venture’s runway.'),
          lesson('sources', 'Where money comes from', 13, 'Customers, savings, grants, loans and investors each ask for something different.', ['Customers first when you can', 'Read every term', 'Debt must be repaid'], 'Compare a grant and a loan for a first purchase.'),
          lesson('pitch', 'Telling the numbers', 10, 'One honest chart is stronger than twenty slides.', ['Lead with the problem', 'Show what you learned', 'Ask for something specific'], 'Explain your economics in ninety seconds.'),
        ],
      },
    ],
    materials: [
      { id: 'ef-worksheet', kind: 'Worksheet', title: 'Cash forecast sheet', content: 'Month, Cash in, Cash out, Closing balance\n1,,,\n2,,,\n3,,,\n' },
    ],
  },
  {
    kind: 'course',
    id: 'solar-installation',
    code: 'EE 160',
    title: 'Solar Systems Installation',
    school: 'engineering',
    image: 'instruments',
    weeks: 8,
    level: 'Introductory',
    hoursPerWeek: 6,
    credits: 4,
    instructor: 'Eng. Tunde Balogun',
    summary: 'Size, install and check a small solar system safely.',
    outcomes: ['Estimate energy demand', 'Size panels, battery and inverter', 'Follow isolation and safety procedures'],
    modules: [
      {
        title: 'Design',
        lessons: [
          lesson('demand', 'Measuring demand', 12, 'Start with what the household actually uses, hour by hour.', ['Watts times hours gives watt-hours', 'Separate essential loads', 'Allow for losses'], 'Audit the daily energy of a small room.'),
          lesson('sizing', 'Sizing the array', 16, 'Panel capacity depends on demand and the sun available in the worst month.', ['Use peak sun hours', 'Derate for heat and dust', 'Do not oversize the inverter'], 'Size a system for a study room with four laptops.'),
          lesson('storage', 'Batteries', 15, 'Usable capacity is smaller than the number on the label.', ['Mind the depth of discharge', 'Temperature shortens life', 'Fuse every battery'], 'Compare two battery chemistries over five years.'),
        ],
      },
      {
        title: 'Install',
        lessons: [
          lesson('safety', 'Working safely', 14, 'DC arcs do not stop on their own. Isolate before you touch.', ['Cover panels when wiring', 'Lock off and test', 'Never work alone on a roof'], 'Write the isolation steps for your system.'),
          lesson('wiring', 'Wiring and protection', 17, 'Cable size and breakers protect people and equipment.', ['Keep voltage drop low', 'Label every conductor', 'Earth the frames'], 'Draw a single-line diagram.'),
          lesson('commissioning', 'Commissioning', 11, 'Measure before you hand over, and leave the owner a record.', ['Check open-circuit voltage', 'Record serial numbers', 'Teach the owner to read it'], 'Fill in a commissioning checklist.'),
        ],
      },
    ],
    materials: [
      { id: 'si-guide', kind: 'Guide', title: 'Commissioning checklist', content: 'Commissioning checklist\n\n[ ] Isolators labelled\n[ ] Earthing continuity\n[ ] Open-circuit voltage recorded\n[ ] Inverter configured\n[ ] Owner briefed\n' },
    ],
  },
  {
    kind: 'course',
    id: 'mooting',
    code: 'LW 205',
    title: 'Advocacy & Mooting',
    school: 'law',
    image: 'gavel',
    weeks: 8,
    level: 'Intermediate',
    hoursPerWeek: 5,
    credits: 4,
    instructor: 'Barr. Esther Nkemelu',
    summary: 'Prepare a case, stand up and persuade with precision.',
    outcomes: ['Research and structure submissions', 'Answer questions from the bench', 'Keep to time with composure'],
    modules: [
      {
        title: 'Preparation',
        lessons: [
          lesson('issues', 'Finding the issues', 14, 'Good advocacy starts by naming exactly what the court must decide.', ['Separate fact from law', 'Frame each issue as a question', 'Order by strength'], 'List the issues in a short problem scenario.'),
          lesson('authority', 'Using authority', 16, 'A case helps only if you can explain why it applies here.', ['Read the whole judgment', 'Know the facts that differ', 'Prefer binding authority'], 'Summarise one decision in five sentences.'),
          lesson('skeleton-argument', 'The skeleton argument', 13, 'A clear outline lets the bench follow you before you speak.', ['One proposition per paragraph', 'Pin-cite sources', 'State the remedy sought'], 'Draft a one-page skeleton.'),
        ],
      },
      {
        title: 'Performance',
        lessons: [
          lesson('opening', 'Opening submissions', 10, 'The first thirty seconds tell the court where you are going.', ['Introduce and give a roadmap', 'Speak slowly', 'Look up'], 'Record a sixty-second opening.'),
          lesson('questions', 'Answering the bench', 12, 'A question is a gift: it shows what worries the judge.', ['Answer yes or no first', 'Then explain', 'Return to your structure'], 'Practise with a partner asking interruptions.'),
          lesson('rebuttal', 'Rebuttal', 9, 'Choose the two points that matter and leave the rest.', ['Note their weakest step', 'No new arguments', 'End on your remedy'], 'Deliver a two-minute rebuttal.'),
        ],
      },
    ],
    materials: [
      { id: 'mo-guide', kind: 'Guide', title: 'Moot preparation guide', content: 'Moot preparation\n\n1. Identify issues\n2. Research authority\n3. Draft skeleton argument\n4. Rehearse with questions\n5. Prepare rebuttal\n' },
    ],
  },
];

/** Long-form courses compiled from content/: see tools/content. */
const libraryCourses: LibraryCourse[] = libraryCards.map((card) => ({
  ...card,
  kind: 'course',
  format: 'library',
  school: card.school as SchoolId,
}));

export const courses: Course[] = [...libraryCourses, ...studioCourses];

export const events: EventItem[] = [
  {
    kind: 'event',
    id: 'open-day',
    title: 'Open Day',
    summary: 'Walk the studios, meet faculty and sit in on a first-year class.',
    image: 'arches',
    inDays: 18,
    start: '10:00',
    end: '16:00',
    place: 'Main Courtyard',
    body: [
      'Tours leave the courtyard every half hour. Each school opens its studios and labs, and current students run short taster sessions.',
      'Bring your questions about admission, fees and student life. Advisors will be available all day.',
    ],
  },
  {
    kind: 'event',
    id: 'public-lecture',
    title: 'Designing for a warmer world',
    summary: 'A public lecture on cool, low-energy buildings and streets.',
    image: 'lecture',
    school: 'design',
    inDays: 5,
    start: '17:30',
    end: '19:00',
    place: 'Founders Hall',
    body: [
      'How do shade, airflow and materials change the way a city feels at midday? The School of Design hosts an evening on passive cooling.',
      'Open to students and the public. Questions follow the talk.',
    ],
  },
  {
    kind: 'event',
    id: 'build-night',
    title: 'Build Night hackathon',
    summary: 'Twenty-four hours to make something that helps the campus.',
    image: 'computing',
    school: 'computing',
    inDays: 9,
    start: '18:00',
    end: '23:30',
    place: 'Computing Lab 1',
    body: [
      'Form a team of up to four or find one on the night. Mentors circulate through the evening and food is provided.',
      'Demos the following afternoon. Every skill level is welcome.',
    ],
  },
  {
    kind: 'event',
    id: 'founders-table',
    title: 'Founders’ Table: your first customers',
    summary: 'A small-group conversation about selling before you build.',
    image: 'startup',
    school: 'business',
    inDays: 12,
    start: '16:00',
    end: '17:30',
    place: 'Business Commons',
    body: [
      'Three local founders share how they found their first ten customers, then work through yours in small groups.',
      'Places are limited so that everyone gets time to talk.',
    ],
  },
];

export const stories: Story[] = [
  {
    kind: 'story',
    id: 'late-library',
    title: 'The reading room that stays open late',
    summary: 'Green lamps, long tables and the quiet hum of revision weeks.',
    image: 'library',
    category: 'Campus life',
    minutes: 3,
    body: [
      'When evening classes end, the reading room fills again. Students claim the long oak tables, switch on the green lamps and settle in.',
      'During revision weeks the library stays open until midnight, with a librarian at the desk and a study-group room you can reserve by the hour.',
      'The rule is simple and kept by everyone: phones face down, voices low, and leave the table as you found it.',
    ],
  },
  {
    kind: 'story',
    id: 'model-studio',
    title: 'Where models become buildings',
    summary: 'A look inside the design studio, a week before review.',
    image: 'drawings',
    school: 'design',
    category: 'Design',
    minutes: 4,
    body: [
      'Balsa offcuts, tracing paper and the smell of glue: review week has arrived in the design studio.',
      'Each model answers a question. Can a roof shade a market all afternoon? Does the courtyard draw a breeze? If it does not, the model is rebuilt.',
      'Students present to peers first, then to visiting architects. The drawings stay on the wall all semester so the next cohort can learn from them.',
    ],
  },
  {
    kind: 'story',
    id: 'rooftop-shift',
    title: 'Sunrise shift on the engineering roof',
    summary: 'Students keep a working solar array healthy, one reading at a time.',
    image: 'solar',
    school: 'engineering',
    category: 'Research',
    minutes: 3,
    body: [
      'Before the first lecture, a small team climbs to the roof with a multimeter and a notebook.',
      'They check connections, log output and look for dust or shading. The readings feed a dataset that first-year students analyze in their own courses.',
      'It is unglamorous work, and it is exactly what the job looks like.',
    ],
  },
  {
    kind: 'story',
    id: 'courtyard',
    title: 'A courtyard built for conversation',
    summary: 'Brick arches, one great tree and nowhere to hurry.',
    image: 'canopy',
    category: 'Campus',
    minutes: 2,
    body: [
      'The courtyard was planned around the tree rather than the other way round.',
      'Arcades give shade on every side, and the paving is wide enough for a whole class to sit in a circle when a tutor decides to teach outside.',
      'Most lasting ideas on campus seem to start here, between two classes.',
    ],
  },
];

export const opportunities: Opportunity[] = [
  {
    kind: 'opportunity',
    id: 'merit-scholarship',
    type: 'Scholarship',
    title: 'Merit Scholarship',
    summary: 'Recognizing students with strong results and clear purpose.',
    value: 'Up to full tuition',
    deadlineInDays: 45,
    eligibility: 'New undergraduate applicants',
    body: [
      'Awards are based on academic record, a short personal statement and one reference.',
      'Recipients keep the award each year by maintaining good standing.',
    ],
  },
  {
    kind: 'opportunity',
    id: 'semester-exchange',
    type: 'Exchange',
    title: 'A semester abroad',
    summary: 'Study at a partner university and bring your credits home.',
    value: 'Credits transfer',
    deadlineInDays: 60,
    eligibility: 'Second-year students and above',
    body: [
      'Choose from partner universities that teach in English or French. Your advisor approves the course plan before you go.',
      'Travel grants are available to students who need them.',
    ],
  },
  {
    kind: 'opportunity',
    id: 'research-assistant',
    type: 'Assistantship',
    title: 'Research assistantships',
    summary: 'Work alongside faculty on projects that matter.',
    value: 'Paid, 10 hours a week',
    deadlineInDays: 21,
    eligibility: 'Year 2 and above, good standing',
    body: [
      'Assistants collect data, run experiments and help write up findings.',
      'Posts run for one semester and can be renewed.',
    ],
  },
];

export const catalog: CatalogItem[] = [...programs, ...courses, ...events, ...stories, ...opportunities, ...schools];

const byId = new Map(catalog.map((item) => [item.id, item]));

export function getItem(id: string | undefined): CatalogItem | undefined {
  return id ? byId.get(id) : undefined;
}

export function getProgram(id: string | undefined): Program | undefined {
  return programs.find((p) => p.id === id);
}

export function getCourse(id: string | undefined): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function getSchool(id: string | undefined): School | undefined {
  return schools.find((s) => s.id === id);
}

export function itemPath(item: CatalogItem): string {
  const section = {
    program: 'programs',
    course: 'courses',
    event: 'events',
    story: 'stories',
    opportunity: 'opportunities',
    school: 'schools',
  }[item.kind];
  return `/${section}/${item.id}`;
}

/** Schools appear once they have something to study. */
export const openSchools = schools.filter((s) => programs.some((p) => p.school === s.id) || courses.some((c) => c.school === s.id));

export function lessonCount(course: StudioCourse): number {
  return course.modules.reduce((n, m) => n + m.lessons.length, 0);
}
