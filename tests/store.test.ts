import { beforeEach, describe, expect, it } from 'vitest';
import { courses } from '../src/data/catalog';
import { buildNotifications } from '../src/data/notifications';
import { actions, createInitialState, getState, parseState, visibleApplications } from '../src/data/store';

beforeEach(() => actions.reset());

describe('parseState', () => {
  it('falls back to a fresh state for missing, broken or unknown data', () => {
    for (const raw of [null, 'not json', '42', '{"version":99,"saved":["x"]}']) {
      expect(parseState(raw)).toEqual(createInitialState());
    }
  });

  it('keeps fields of the right shape and drops the rest', () => {
    const state = parseState(JSON.stringify({ version: 1, saved: ['a'], enrolled: 'oops', signedIn: 'yes', photo: 5, prefs: { theme: 'dark' } }));
    expect(state.saved).toEqual(['a']);
    expect(state.enrolled).toEqual(createInitialState().enrolled);
    expect(state.signedIn).toBe(true);
    expect(state.photo).toBeNull();
    expect(state.prefs).toMatchObject({ theme: 'dark', deadlineAlerts: true });
  });
});

describe('actions', () => {
  it('toggles saved items', () => {
    actions.toggleSaved('open-day');
    expect(getState().saved).toEqual(['open-day']);
    actions.toggleSaved('open-day');
    expect(getState().saved).toEqual([]);
  });

  it('enrolls and completes lessons once', () => {
    actions.enroll('mooting');
    actions.enroll('mooting');
    expect(getState().enrolled.filter((id) => id === 'mooting')).toHaveLength(1);
    actions.completeLesson('mooting', 'a');
    actions.completeLesson('mooting', 'a');
    expect(getState().completed.mooting).toEqual(['a']);
  });

  it('keeps the five most recent searches without repeats', () => {
    for (const term of ['a', 'b', 'c', 'd', 'e', 'f', 'B', '  ']) actions.addRecentSearch(term);
    expect(getState().recentSearches).toEqual(['B', 'f', 'e', 'd', 'c']);
  });

  it('records and withdraws submissions', () => {
    actions.submitAssignment('alg-ps4', { fileName: 'a.pdf', fileSize: 10, note: '' });
    expect(getState().submissions['alg-ps4']?.fileName).toBe('a.pdf');
    actions.withdrawSubmission('alg-ps4');
    expect(getState().submissions).toEqual({});
  });

  it('hides a student’s applications after sign out but keeps guest ones', () => {
    const draft = { targetId: 'ba-architecture', intake: 'September', name: 'N', email: 'n@example.com', statement: 'x' };
    actions.apply(draft);
    actions.signOut();
    actions.apply({ ...draft, targetId: 'llb-law' });
    const { applications } = getState();
    expect(visibleApplications(applications, false).map((a) => a.targetId)).toEqual(['llb-law']);
    expect(visibleApplications(applications, true)).toHaveLength(2);
  });
});

describe('notifications', () => {
  const now = new Date(2026, 11, 30, 12, 0);
  const build = () => buildNotifications(getState(), courses, now);

  it('lists deadlines within a week, soonest first, and drops submitted work', () => {
    const due = () => build().filter((n) => n.kind === 'deadline').map((n) => n.assignmentId);
    expect(due()).toEqual(['alg-ps4', 'dt-prototype', 'aw-review']);
    actions.submitAssignment('alg-ps4', { fileName: 'a.pdf', fileSize: 1, note: '' });
    expect(due()).toEqual(['dt-prototype', 'aw-review']);
  });

  it('respects the alert settings', () => {
    actions.setPref('deadlineAlerts', false);
    actions.setPref('eventAlerts', false);
    expect(new Set(build().map((n) => n.kind))).toEqual(new Set(['announcement']));
    actions.setPref('announcementAlerts', false);
    expect(build()).toEqual([]);
  });

  it('writes each date once', () => {
    const details = build().filter((n) => n.kind === 'event').map((n) => n.detail);
    expect(details.length).toBeGreaterThan(0);
    for (const detail of details) expect(detail).not.toMatch(/(\w{3} \d+), \1/);
  });
});
