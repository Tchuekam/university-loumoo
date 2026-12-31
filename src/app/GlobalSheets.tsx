import { CalendarCheck, CaretDown, MapPin, Clock } from '@phosphor-icons/react';
import { useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { Mark } from '../components/Logo';
import { Sheet } from '../components/Sheet';
import { showToast } from '../components/toast';
import { Field, inputClass } from '../components/ui';
import { addDays, atTime, formatDayMonth, formatWeekday } from '../data/dates';
import { actions, useStore } from '../data/store';
import { demoStudent } from '../data/student';
import { closeSheet, openSheet, useGlobalSheet } from './sheets';
import styles from './GlobalSheets.module.css';

export function GlobalSheets() {
  const sheet = useGlobalSheet();
  return (
    <>
      <SignInSheet open={sheet === 'sign-in'} />
      <HelpSheet open={sheet === 'help'} />
      <AdvisingSheet open={sheet === 'advising'} />
    </>
  );
}

function SignInSheet({ open }: { open: boolean }) {
  return (
    <Sheet open={open} onClose={closeSheet} title="Sign in">
      <div className={styles.signIn}>
        <Mark size={56} />
        <p className="lead">Your classes, assignments, records and student card live behind your university account.</p>
        <Button
          block
          onClick={() => {
            actions.signIn();
            closeSheet();
            showToast(`Signed in as ${demoStudent.name}`);
          }}
        >
          Continue as demo student
        </Button>
        <p className="meta">This preview has no real accounts yet, so it asks for no password. Signing in loads a sample student and keeps everything on this device.</p>
      </div>
    </Sheet>
  );
}

const faqs = [
  {
    q: 'How do I apply?',
    a: 'Open any degree in Discover and choose Apply. You can follow the status of each application in your Profile.',
  },
  {
    q: 'Where do I find my timetable?',
    a: 'In My University, choose Timetable. You can add your weekly classes to your phone calendar from there.',
  },
  {
    q: 'What if two exams clash?',
    a: 'Tell the Registrar within five working days of the timetable being published so another slot can be arranged.',
  },
  {
    q: 'How do I get a transcript?',
    a: 'Open Academic record to view your results and print an unofficial copy. Official transcripts come from the Registrar.',
  },
];

function HelpSheet({ open }: { open: boolean }) {
  return (
    <Sheet open={open} onClose={closeSheet} title="Student help">
      <div className={styles.faq}>
        {faqs.map((f) => (
          <details key={f.q} name="faq">
            <summary>
              {f.q}
              <CaretDown size={16} weight="bold" aria-hidden />
            </summary>
            <p className="secondary">{f.a}</p>
          </details>
        ))}
      </div>
      <div className={styles.contact}>
        <h3 className="title">Visit student services</h3>
        <p className="secondary">
          <MapPin size={16} aria-hidden /> Main Courtyard, ground floor
        </p>
        <p className="secondary">
          <Clock size={16} aria-hidden /> Weekdays, 08:00 to 17:00
        </p>
        <Button variant="secondary" block onClick={() => openSheet('advising')}>
          Book an advising session
        </Button>
      </div>
    </Sheet>
  );
}

function AdvisingSheet({ open }: { open: boolean }) {
  const appointments = useStore((s) => s.appointments);
  const [slot, setSlot] = useState<string>();
  const [topic, setTopic] = useState('Course planning');

  const slots = useMemo(() => {
    if (!open) return [];
    const list: Date[] = [];
    let day = new Date();
    while (list.length < 6) {
      day = addDays(day, 1);
      if (day.getDay() === 0 || day.getDay() === 6) continue;
      list.push(atTime(day, '10:00'), atTime(day, '14:30'));
    }
    const taken = new Set(appointments.map((a) => a.startsAt));
    return list.filter((d) => !taken.has(d.toISOString()));
  }, [open, appointments]);

  const confirm = () => {
    if (!slot) return;
    actions.bookAppointment(slot, topic);
    setSlot(undefined);
    closeSheet();
    showToast('Advising session booked');
  };

  return (
    <Sheet
      open={open}
      onClose={closeSheet}
      title="Academic advising"
      footer={
        <Button block disabled={!slot} onClick={confirm} icon={<CalendarCheck size={20} aria-hidden />}>
          Confirm session
        </Button>
      }
    >
      <p className="secondary">
        Thirty minutes with {demoStudent.advisor}, your academic advisor.
      </p>
      <fieldset className={styles.slots}>
        <legend>Choose a time</legend>
        {slots.map((date) => {
          const value = date.toISOString();
          return (
            <label key={value}>
              <input type="radio" name="slot" value={value} checked={slot === value} onChange={() => setSlot(value)} />
              <span>
                <b>{formatWeekday(date)}</b>
                <span className="meta">
                  {formatDayMonth(date)}, {date.toTimeString().slice(0, 5)}
                </span>
              </span>
            </label>
          );
        })}
      </fieldset>
      <Field label="What would you like to discuss?" htmlFor="advising-topic">
        <select id="advising-topic" className={inputClass} value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>Course planning</option>
          <option>Study skills</option>
          <option>Exchange and internships</option>
          <option>Something else</option>
        </select>
      </Field>
    </Sheet>
  );
}
