/** Sample student data for the demo sign-in. All fictional. */
import type { Announcement, Assignment, Certificate, ClassSlot, Student, TermRecord } from './types';

export const demoStudent: Student = {
  name: 'Amara Bello',
  firstName: 'Amara',
  studentId: 'LU-25-0418',
  email: 'amara.bello@students.loumoo.example',
  programId: 'bsc-computer-science',
  year: 2,
  advisor: 'Dr. Helen Adeyemi',
  expectedGraduation: 'June 2028',
  cardValidUntil: 'Aug 2028',
};

export const initialEnrolment = ['algorithms', 'machine-learning', 'design-thinking', 'academic-writing'];

export const initialCompletedLessons: Record<string, string[]> = {
  algorithms: ['big-o', 'recursion', 'divide', 'greedy'],
  'machine-learning': ['framing', 'features'],
  'design-thinking': ['interviews', 'empathy'],
  'academic-writing': ['thesis', 'paragraphs', 'structure', 'citations', 'editing'],
};

/** Weekly timetable for every course the demo student could take. */
export const classSlots: ClassSlot[] = [
  { courseId: 'algorithms', weekday: 1, start: '09:00', end: '10:30', room: 'Room B204', type: 'Lecture' },
  { courseId: 'academic-writing', weekday: 1, start: '14:00', end: '15:30', room: 'Library 3', type: 'Seminar' },
  { courseId: 'machine-learning', weekday: 2, start: '10:00', end: '11:30', room: 'Hall A', type: 'Lecture' },
  { courseId: 'design-thinking', weekday: 3, start: '09:00', end: '12:00', room: 'Studio 2', type: 'Studio' },
  { courseId: 'algorithms', weekday: 3, start: '14:00', end: '16:00', room: 'Lab 1', type: 'Lab' },
  { courseId: 'machine-learning', weekday: 4, start: '11:00', end: '13:00', room: 'Lab 4', type: 'Lab' },
  { courseId: 'academic-writing', weekday: 5, start: '10:00', end: '11:00', room: 'Writing Lab', type: 'Seminar' },
  { courseId: 'human-anatomy', weekday: 2, start: '14:00', end: '16:00', room: 'Anatomy Lab', type: 'Lab' },
  { courseId: 'entrepreneurial-finance', weekday: 4, start: '15:00', end: '17:00', room: 'Business 1', type: 'Seminar' },
  { courseId: 'solar-installation', weekday: 5, start: '13:00', end: '16:00', room: 'Roof Workshop', type: 'Lab' },
  { courseId: 'mooting', weekday: 2, start: '16:00', end: '18:00', room: 'Moot Court', type: 'Seminar' },
];

export const assignments: Assignment[] = [
  {
    id: 'alg-ps4',
    courseId: 'algorithms',
    title: 'Problem set 4: graph traversal',
    dueInDays: 1,
    points: 20,
    brief: 'Model three campus problems as graphs and solve each with breadth-first or depth-first search.',
    deliverables: ['A short write-up explaining each model', 'Code with tests', 'Complexity of each solution'],
  },
  {
    id: 'dt-prototype',
    courseId: 'design-thinking',
    title: 'Prototype and test plan',
    dueInDays: 3,
    points: 25,
    brief: 'Bring a paper prototype and a plan to test it with three people who match your user.',
    deliverables: ['Photos of the prototype', 'Test tasks and success signals', 'Consent note for participants'],
  },
  {
    id: 'aw-review',
    courseId: 'academic-writing',
    title: 'Literature review draft',
    dueInDays: 6,
    points: 30,
    brief: 'A 1,200-word draft that groups at least eight sources by idea and names the gap you will address.',
    deliverables: ['Draft in DOCX or PDF', 'Reference list', 'Two questions for your reviewer'],
  },
  {
    id: 'ml-eval',
    courseId: 'machine-learning',
    title: 'Model evaluation report',
    dueInDays: 11,
    points: 35,
    brief: 'Evaluate two models on the same data and recommend one, including how each treats different groups.',
    deliverables: ['Report of up to four pages', 'Notebook with results', 'One-page model card'],
  },
  {
    id: 'alg-ps3',
    courseId: 'algorithms',
    title: 'Problem set 3: dynamic programming',
    dueInDays: -6,
    points: 20,
    brief: 'Solve three problems with dynamic programming and give the recurrence for each.',
    deliverables: ['Write-up', 'Code with tests'],
    grade: { score: '18 / 20', feedback: 'Clear recurrences and tight analysis. Watch the memory bound on question 3.' },
  },
  {
    id: 'dt-empathy',
    courseId: 'design-thinking',
    title: 'Empathy map and insights',
    dueInDays: -10,
    points: 15,
    brief: 'Map two interviews and write three insights that surprised you.',
    deliverables: ['Two maps', 'Three insights'],
    grade: { score: '14 / 15', feedback: 'Strong observation of contradictions. Push the third insight further.' },
  },
];

export const academicRecord: TermRecord[] = [
  {
    term: '2025/26 · Semester 1',
    courses: [
      { code: 'CS 101', title: 'Introduction to Programming', credits: 6, grade: 'A' },
      { code: 'MA 110', title: 'Discrete Mathematics', credits: 6, grade: 'B+' },
      { code: 'CS 120', title: 'Digital Systems', credits: 6, grade: 'A-' },
      { code: 'EN 100', title: 'Communication Skills', credits: 4, grade: 'A' },
    ],
  },
  {
    term: '2025/26 · Semester 2',
    courses: [
      { code: 'CS 201', title: 'Data Structures', credits: 6, grade: 'A-' },
      { code: 'MA 120', title: 'Linear Algebra', credits: 6, grade: 'B' },
      { code: 'CS 210', title: 'Web Foundations', credits: 6, grade: 'A' },
      { code: 'PH 130', title: 'Ethics in Computing', credits: 4, grade: 'A-' },
    ],
  },
];

export const certificates: Certificate[] = [
  {
    id: 'deans-list',
    title: 'Dean’s List',
    kind: 'Honor',
    issued: 'July 2026',
    description: 'Awarded for outstanding academic results in the 2025/26 academic year.',
  },
  {
    id: 'web-foundations',
    title: 'Web Foundations',
    kind: 'Course',
    issued: 'June 2026',
    description: 'Completed CS 210 with distinction, including a deployed team project.',
  },
  {
    id: 'build-night',
    title: 'Build Night Finalist',
    kind: 'Achievement',
    issued: 'March 2026',
    description: 'Recognized as a finalist in the campus 24-hour hackathon.',
  },
];

export const announcements: Announcement[] = [
  {
    id: 'exam-timetable',
    from: 'Registrar',
    title: 'Semester 1 exam timetable is published',
    body: 'Check your times and rooms. Report clashes to the Registrar within five working days.',
    daysAgo: 1,
  },
  {
    id: 'library-hours',
    from: 'Library',
    title: 'Open until midnight during revision weeks',
    body: 'The reading room and two study-group rooms stay open late. Bring your student card.',
    daysAgo: 2,
  },
  {
    id: 'registration',
    from: 'Registrar',
    title: 'Semester 2 course registration opens Monday',
    body: 'Meet your advisor first if you want to change your plan or add an elective.',
    daysAgo: 4,
  },
];
