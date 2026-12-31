import { CheckCircle } from '@phosphor-icons/react';
import { useState, type FormEvent } from 'react';
import { Button, ButtonLink } from '../../components/Button';
import { Sheet } from '../../components/Sheet';
import { Field, inputClass, ProgressBar } from '../../components/ui';
import { upcomingIntakes } from '../../data/dates';
import { actions, getState } from '../../data/store';
import { demoStudent } from '../../data/student';
import type { Opportunity, Program } from '../../data/types';
import styles from './ApplySheet.module.css';

interface Draft {
  intake: string;
  name: string;
  email: string;
  statement: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_STATEMENT = 20;

type Errors = Partial<Record<keyof Draft, string>>;

function validate(step: string, draft: Draft): Errors {
  const errors: Errors = {};
  if (step === 'intake' && !draft.intake) errors.intake = 'Choose when you want to start.';
  if (step === 'you') {
    if (draft.name.trim().length < 2) errors.name = 'Enter your full name.';
    if (!EMAIL.test(draft.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  }
  if (step === 'why' && draft.statement.trim().length < MIN_STATEMENT) {
    errors.statement = `Write at least ${MIN_STATEMENT} characters.`;
  }
  return errors;
}

function initialDraft(): Draft {
  const signedIn = getState().signedIn;
  return {
    intake: '',
    name: signedIn ? demoStudent.name : '',
    email: signedIn ? demoStudent.email : '',
    statement: '',
  };
}

export function ApplySheet({ target, open, onClose }: { target: Program | Opportunity; open: boolean; onClose: () => void }) {
  const steps = target.kind === 'program' ? ['intake', 'you', 'why', 'review'] : ['you', 'why', 'review'];
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState<Draft>(initialDraft);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const step = steps[index]!;

  const update = (patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setErrors({});
  };

  const close = () => {
    onClose();
    if (done) {
      // Start fresh next time, once the sheet has slid away.
      setTimeout(() => {
        setDone(false);
        setIndex(0);
        setDraft(initialDraft());
      }, 450);
    }
  };

  const next = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(step, draft);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const first = Object.keys(found)[0];
      requestAnimationFrame(() => document.getElementById(`apply-${first}`)?.focus());
      return;
    }
    if (step !== 'review') {
      setIndex(index + 1);
      return;
    }
    actions.apply({
      targetId: target.id,
      intake: target.kind === 'program' ? draft.intake : 'Next available',
      name: draft.name.trim(),
      email: draft.email.trim(),
      statement: draft.statement.trim(),
    });
    setDone(true);
  };

  if (done) {
    return (
      <Sheet open={open} onClose={close} title="Application saved">
        <div className={styles.done}>
          <CheckCircle size={72} weight="fill" className={styles.check} aria-hidden />
          <p className="lead">Your application for {target.title} is in your Profile, where you can follow its status.</p>
          <p className="meta">This is a preview, so nothing has been sent to a university.</p>
          <ButtonLink to="/profile" block onClick={close}>
            View applications
          </ButtonLink>
          <Button variant="ghost" block onClick={close}>
            Done
          </Button>
        </div>
      </Sheet>
    );
  }

  return (
    <Sheet
      open={open}
      onClose={close}
      title={target.kind === 'program' ? `Apply: ${target.title}` : target.title}
      footer={
        <div className={styles.buttons}>
          {index > 0 && (
            <Button variant="secondary" onClick={() => setIndex(index - 1)}>
              Back
            </Button>
          )}
          <Button type="submit" form="apply-form" className={styles.next}>
            {step === 'review' ? 'Submit application' : 'Continue'}
          </Button>
        </div>
      }
    >
      <p className="meta" aria-live="polite">
        Step {index + 1} of {steps.length}
      </p>
      <ProgressBar value={Math.round(((index + 1) / steps.length) * 100)} label="Application progress" />
      <form id="apply-form" className={styles.form} onSubmit={next} noValidate>
        {step === 'intake' && (
          <fieldset className={styles.choices} aria-describedby={errors.intake ? 'apply-intake-error' : undefined}>
            <legend>When would you like to start?</legend>
            {upcomingIntakes(new Date()).map((intake, i) => (
              <label key={intake}>
                <input
                  id={i === 0 ? 'apply-intake' : undefined}
                  type="radio"
                  name="intake"
                  checked={draft.intake === intake}
                  onChange={() => update({ intake })}
                />
                <span>{intake}</span>
              </label>
            ))}
            {errors.intake && (
              <p id="apply-intake-error" className={styles.error}>
                {errors.intake}
              </p>
            )}
          </fieldset>
        )}

        {step === 'you' && (
          <>
            <Field label="Full name" htmlFor="apply-name" error={errors.name}>
              <input
                id="apply-name"
                className={inputClass}
                autoComplete="name"
                value={draft.name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'apply-name-error' : undefined}
                onChange={(e) => update({ name: e.target.value })}
              />
            </Field>
            <Field label="Email" htmlFor="apply-email" error={errors.email}>
              <input
                id="apply-email"
                className={inputClass}
                type="email"
                autoComplete="email"
                inputMode="email"
                value={draft.email}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'apply-email-error' : undefined}
                onChange={(e) => update({ email: e.target.value })}
              />
            </Field>
          </>
        )}

        {step === 'why' && (
          <Field
            label={target.kind === 'program' ? 'Why this program?' : 'Why are you a good fit?'}
            htmlFor="apply-statement"
            error={errors.statement}
            hint="A few honest sentences are enough."
          >
            <textarea
              id="apply-statement"
              className={inputClass}
              rows={5}
              value={draft.statement}
              aria-invalid={Boolean(errors.statement)}
              aria-describedby={errors.statement ? 'apply-statement-error' : 'apply-statement-hint'}
              onChange={(e) => update({ statement: e.target.value })}
            />
          </Field>
        )}

        {step === 'review' && (
          <dl className={styles.review}>
            {target.kind === 'program' && (
              <div>
                <dt>Starting</dt>
                <dd>{draft.intake}</dd>
              </div>
            )}
            <div>
              <dt>Name</dt>
              <dd>{draft.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{draft.email}</dd>
            </div>
            <div>
              <dt>Statement</dt>
              <dd>{draft.statement}</dd>
            </div>
          </dl>
        )}
      </form>
    </Sheet>
  );
}
