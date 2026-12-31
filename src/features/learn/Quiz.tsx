import { Check, X } from '@phosphor-icons/react';
import { useId, useState } from 'react';
import { Button } from '../../components/Button';
import type { Question } from '../../data/library-types';
import { actions, useStore } from '../../data/store';
import { formatFullDate } from '../../data/dates';
import { rich } from './parts';
import styles from './Quiz.module.css';

/** A set of multiple-choice questions, marked together, with an explanation for each. */
export function Quiz({ questions, storeKey, passMark }: { questions: Question[]; storeKey: string; passMark?: number }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [checked, setChecked] = useState(false);
  const last = useStore((s) => s.quiz)[storeKey];
  const name = useId();
  const answered = answers.filter((a) => a !== null).length;
  const score = answers.filter((a, i) => a === questions[i]!.answer).length;
  const passed = passMark !== undefined && score >= Math.ceil(passMark * questions.length);

  const submit = () => {
    setChecked(true);
    actions.recordQuiz(storeKey, score, questions.length);
  };

  const retry = () => {
    setAnswers(questions.map(() => null));
    setChecked(false);
  };

  return (
    <div className={styles.quiz}>
      {last && !checked && (
        <p className="meta">
          Last attempt: {last.score} of {last.total} on {formatFullDate(new Date(last.at))}.
        </p>
      )}
      <ol>
        {questions.map((question, i) => (
          <li key={question.q}>
            <fieldset disabled={checked} data-state={checked ? (answers[i] === question.answer ? 'right' : 'wrong') : undefined}>
              <legend>
                <span className={styles.index}>{i + 1}</span>
                {rich(question.q)}
              </legend>
              {question.options.map((option, j) => {
                const chosen = answers[i] === j;
                const mark = checked && j === question.answer ? 'right' : checked && chosen ? 'wrong' : undefined;
                return (
                  <label key={option} className={styles.option} data-mark={mark} data-chosen={chosen || undefined}>
                    <input
                      type="radio"
                      name={`${name}-${i}`}
                      checked={chosen}
                      onChange={() => setAnswers((all) => all.map((a, k) => (k === i ? j : a)))}
                    />
                    <span>{rich(option)}</span>
                    {mark === 'right' && <Check size={18} weight="bold" aria-label="Correct answer" />}
                    {mark === 'wrong' && <X size={18} weight="bold" aria-label="Your answer, not correct" />}
                  </label>
                );
              })}
            </fieldset>
            {checked && <p className={styles.why}>{rich(question.why)}</p>}
          </li>
        ))}
      </ol>

      <div className={styles.result} role="status">
        {checked && (
          <p>
            <b>
              {score} of {questions.length} correct.
            </b>{' '}
            {passMark === undefined
              ? score === questions.length
                ? 'All correct.'
                : 'Read the explanations above, then try again if you like.'
              : passed
                ? `You passed: the pass mark is ${Math.round(passMark * 100)}%.`
                : `The pass mark is ${Math.round(passMark * 100)}%. Review the chapters behind the questions you missed.`}
          </p>
        )}
      </div>

      {checked ? (
        <Button variant="secondary" onClick={retry}>
          Try again
        </Button>
      ) : (
        <Button onClick={submit} disabled={answered < questions.length}>
          {answered < questions.length ? `Answer all ${questions.length} to check` : 'Check my answers'}
        </Button>
      )}
    </div>
  );
}
