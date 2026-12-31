/**
 * Everything the person does is kept here and saved to localStorage.
 * There is no server yet: swap these actions for API calls when there is one.
 */
import { useSyncExternalStore } from 'react';
import { initialCompletedLessons, initialEnrolment } from './student';

export interface Application {
  id: string;
  targetId: string;
  intake: string;
  name: string;
  email: string;
  statement: string;
  submittedAt: string;
  /** Made while signed out, so it stays visible without an account. */
  guest: boolean;
}

export interface Submission {
  fileName: string;
  fileSize: number;
  note: string;
  submittedAt: string;
}

export interface Appointment {
  id: string;
  startsAt: string;
  topic: string;
}

/** Latest attempt at a chapter check or final assessment, keyed "course/chapter". */
export interface QuizResult {
  score: number;
  total: number;
  attempts: number;
  at: string;
}

export type ThemeChoice = 'system' | 'light' | 'dark';

export interface Preferences {
  theme: ThemeChoice;
  reduceMotion: boolean;
  deadlineAlerts: boolean;
  announcementAlerts: boolean;
  eventAlerts: boolean;
}

export interface State {
  version: 1;
  signedIn: boolean;
  saved: string[];
  enrolled: string[];
  completed: Record<string, string[]>;
  quiz: Record<string, QuizResult>;
  submissions: Record<string, Submission>;
  registrations: string[];
  applications: Application[];
  appointments: Appointment[];
  readNotifications: string[];
  recentSearches: string[];
  photo: string | null;
  prefs: Preferences;
}

export const STORAGE_KEY = 'loumoo-university:v1';

export function createInitialState(): State {
  return {
    version: 1,
    signedIn: true,
    saved: [],
    enrolled: [...initialEnrolment],
    completed: structuredClone(initialCompletedLessons),
    quiz: {},
    submissions: {},
    registrations: [],
    applications: [],
    appointments: [],
    readNotifications: [],
    recentSearches: [],
    photo: null,
    prefs: {
      theme: 'system',
      reduceMotion: false,
      deadlineAlerts: true,
      announcementAlerts: true,
      eventAlerts: true,
    },
  };
}

/** Accepts stored JSON only where each field still has the expected shape. */
export function parseState(raw: string | null): State {
  const fallback = createInitialState();
  if (!raw) return fallback;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return fallback;
  }
  if (typeof data !== 'object' || data === null || (data as { version?: unknown }).version !== 1) return fallback;
  const source = data as Record<string, unknown>;
  const result = { ...fallback } as unknown as Record<string, unknown>;
  for (const [key, initial] of Object.entries(fallback)) {
    const value = source[key];
    if (value === undefined) continue;
    if (key === 'photo') {
      if (value === null || typeof value === 'string') result[key] = value;
    } else if (key === 'prefs') {
      result[key] = { ...fallback.prefs, ...(typeof value === 'object' && value ? value : {}) };
    } else if (Array.isArray(initial)) {
      if (Array.isArray(value)) result[key] = value;
    } else if (typeof value === typeof initial && value !== null && !Array.isArray(value)) {
      result[key] = value;
    }
  }
  return result as unknown as State;
}

function readStorage(): string | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage blocked: run from memory
  }
}

let state = parseState(readStorage());
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function setState(update: (current: State) => State): void {
  const next = update(state);
  if (next === state) return;
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Quota or privacy mode: the session still works, it just is not kept.
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    state = parseState(event.newValue);
    emit();
  });
}

export const getState = () => state;
export const subscribeStore = subscribe;

/** Select a slice. Return existing references, not freshly built objects. */
export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state), () => selector(state));
}

/** What the current visitor may see: everything when signed in, only guest applications otherwise. */
export function visibleApplications(applications: Application[], signedIn: boolean): Application[] {
  return signedIn ? applications : applications.filter((a) => a.guest);
}

const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
const without = <V,>(record: Record<string, V>, key: string) => {
  const { [key]: _removed, ...rest } = record;
  return rest;
};

export const actions = {
  signIn: () => setState((s) => ({ ...s, signedIn: true })),
  signOut: () => setState((s) => ({ ...s, signedIn: false })),
  toggleSaved: (id: string) => setState((s) => ({ ...s, saved: toggle(s.saved, id) })),
  enroll: (courseId: string) =>
    setState((s) => (s.enrolled.includes(courseId) ? s : { ...s, enrolled: [...s.enrolled, courseId] })),
  leaveCourse: (courseId: string) =>
    setState((s) => ({ ...s, enrolled: s.enrolled.filter((id) => id !== courseId) })),
  completeLesson: (courseId: string, lessonId: string) =>
    setState((s) => {
      const done = s.completed[courseId] ?? [];
      return done.includes(lessonId) ? s : { ...s, completed: { ...s.completed, [courseId]: [...done, lessonId] } };
    }),
  recordQuiz: (key: string, score: number, total: number) =>
    setState((s) => ({
      ...s,
      quiz: { ...s.quiz, [key]: { score, total, attempts: (s.quiz[key]?.attempts ?? 0) + 1, at: new Date().toISOString() } },
    })),
  submitAssignment: (assignmentId: string, submission: Omit<Submission, 'submittedAt'>) =>
    setState((s) => ({
      ...s,
      submissions: { ...s.submissions, [assignmentId]: { ...submission, submittedAt: new Date().toISOString() } },
    })),
  withdrawSubmission: (assignmentId: string) =>
    setState((s) => ({ ...s, submissions: without(s.submissions, assignmentId) })),
  toggleRegistration: (eventId: string) =>
    setState((s) => ({ ...s, registrations: toggle(s.registrations, eventId) })),
  apply: (application: Omit<Application, 'id' | 'submittedAt' | 'guest'>) =>
    setState((s) => ({
      ...s,
      applications: [{ ...application, id: uid(), submittedAt: new Date().toISOString(), guest: !s.signedIn }, ...s.applications],
    })),
  withdrawApplication: (id: string) =>
    setState((s) => ({ ...s, applications: s.applications.filter((a) => a.id !== id) })),
  bookAppointment: (startsAt: string, topic: string) =>
    setState((s) => ({ ...s, appointments: [...s.appointments, { id: uid(), startsAt, topic }] })),
  cancelAppointment: (id: string) =>
    setState((s) => ({ ...s, appointments: s.appointments.filter((a) => a.id !== id) })),
  markNotificationsRead: (ids: string[]) =>
    setState((s) => {
      const unread = ids.filter((id) => !s.readNotifications.includes(id));
      return unread.length === 0 ? s : { ...s, readNotifications: [...s.readNotifications, ...unread] };
    }),
  addRecentSearch: (term: string) =>
    setState((s) => {
      const clean = term.trim();
      if (!clean) return s;
      const others = s.recentSearches.filter((t) => t.toLowerCase() !== clean.toLowerCase());
      return { ...s, recentSearches: [clean, ...others].slice(0, 5) };
    }),
  clearRecentSearches: () => setState((s) => ({ ...s, recentSearches: [] })),
  setPhoto: (photo: string | null) => setState((s) => ({ ...s, photo })),
  setPref: <K extends keyof Preferences>(key: K, value: Preferences[K]) =>
    setState((s) => ({ ...s, prefs: { ...s.prefs, [key]: value } })),
  reset: () => setState(() => createInitialState()),
};
