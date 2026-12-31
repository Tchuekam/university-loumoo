import { BookmarkSimple, Camera, ChatsCircle, Envelope, GraduationCap, Question, UserFocus } from '@phosphor-icons/react';
import { useRef, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router';
import { openSheet } from '../../app/sheets';
import { Button, ButtonLink } from '../../components/Button';
import { Sheet } from '../../components/Sheet';
import { showToast } from '../../components/toast';
import { Avatar, Row, RowList, SectionHeader, Segmented, Switch } from '../../components/ui';
import { getItem, itemPath } from '../../data/catalog';
import { formatFullDate } from '../../data/dates';
import { actions, useStore, visibleApplications, type Application, type ThemeChoice } from '../../data/store';
import { certificates, demoStudent } from '../../data/student';
import type { Program } from '../../data/types';
import { resizeImage } from '../../lib/files';
import { useDocumentTitle } from '../../lib/hooks';
import styles from './ProfilePage.module.css';
import { StudentCard } from './StudentCard';

export function ProfilePage() {
  useDocumentTitle('Profile');
  const signedIn = useStore((s) => s.signedIn);
  const applications = visibleApplications(useStore((s) => s.applications), signedIn);

  return (
    <div className={`page narrow ${styles.profile}`}>
      {signedIn ? <Identity /> : <SignedOut />}
      {applications.length > 0 && <Applications applications={applications} />}
      {signedIn && <Achievements />}
      {signedIn && <AcademicInfo />}
      <Collection />
      <Settings />
      <Support />
      <Footer signedIn={signedIn} />
    </div>
  );
}

function SignedOut() {
  return (
    <header className={styles.signedOut}>
      <h1 className="display-l">Profile</h1>
      <p className="lead">Sign in to see your student card, academic details and certificates.</p>
      <Button onClick={() => openSheet('sign-in')}>Sign in</Button>
    </header>
  );
}

function useProgramTitle(): string {
  const program = getItem(demoStudent.programId) as Program | undefined;
  return program ? `${program.award} ${program.title}` : '';
}

function Identity() {
  const photo = useStore((s) => s.photo);
  const input = useRef<HTMLInputElement>(null);
  const program = useProgramTitle();

  const choose = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      actions.setPhoto(await resizeImage(file));
      showToast('Photo updated');
    } catch {
      showToast('That file could not be read as a picture');
    }
  };

  return (
    <>
      <header className={styles.identity}>
        <span className={styles.photo}>
          <Avatar name={demoStudent.name} photo={photo} size={96} />
          <button type="button" className={styles.camera} aria-label="Change your photo" onClick={() => input.current?.click()}>
            <Camera size={18} weight="fill" aria-hidden />
          </button>
          <input ref={input} type="file" accept="image/*" className="visually-hidden" tabIndex={-1} aria-hidden onChange={choose} />
        </span>
        <h1 className="display-l">{demoStudent.name}</h1>
        <p className="secondary">
          {program} · Year {demoStudent.year}
        </p>
        {photo && (
          <Button variant="ghost" size="sm" onClick={() => actions.setPhoto(null)}>
            Remove photo
          </Button>
        )}
      </header>
      <StudentCard program={program} photo={photo} />
    </>
  );
}

const steps = ['Saved', 'In review', 'Decision'];

function Applications({ applications }: { applications: Application[] }) {
  const [withdrawing, setWithdrawing] = useState<Application | null>(null);
  return (
    <section aria-labelledby="applications-title">
      <SectionHeader id="applications-title" title="Applications" />
      <ul className={styles.applications}>
        {applications.map((application) => {
          const target = getItem(application.targetId);
          if (!target) return null;
          return (
            <li key={application.id}>
              <Link to={itemPath(target)} viewTransition className={styles.applicationTitle}>
                {target.title}
              </Link>
              <p className="meta">
                {target.kind === 'program' ? `Starting ${application.intake} · ` : ''}Saved {formatFullDate(new Date(application.submittedAt))}
              </p>
              <ol className={styles.timeline} aria-label="Status: saved on this device">
                {steps.map((step, index) => (
                  <li key={step} data-done={index === 0 || undefined} aria-current={index === 0 ? 'step' : undefined}>
                    {step}
                  </li>
                ))}
              </ol>
              <Button variant="danger" size="sm" className={styles.withdraw} onClick={() => setWithdrawing(application)}>
                Withdraw
              </Button>
            </li>
          );
        })}
      </ul>
      <p className="meta">Preview: applications stay on this device and are not sent to admissions.</p>

      <Sheet
        open={withdrawing !== null}
        onClose={() => setWithdrawing(null)}
        title="Withdraw application?"
        footer={
          <>
            <Button
              variant="danger"
              block
              onClick={() => {
                if (withdrawing) actions.withdrawApplication(withdrawing.id);
                setWithdrawing(null);
                showToast('Application withdrawn');
              }}
            >
              Withdraw application
            </Button>
            <Button variant="secondary" block onClick={() => setWithdrawing(null)}>
              Keep it
            </Button>
          </>
        }
      >
        <p className="secondary">This removes the application and your statement. You can apply again later.</p>
      </Sheet>
    </section>
  );
}

function Achievements() {
  return (
    <section aria-labelledby="certificates-title">
      <SectionHeader id="certificates-title" title="Achievements" />
      <ul className={styles.certificates}>
        {certificates.map((certificate) => (
          <li key={certificate.id}>
            <Link to={`/profile/certificates/${certificate.id}`} viewTransition className={styles.certificate} data-kind={certificate.kind}>
              <span className={styles.medal} aria-hidden />
              <span className={styles.certificateTitle}>{certificate.title}</span>
              <span className={styles.certificateMeta}>
                {certificate.kind} · {certificate.issued}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AcademicInfo() {
  const program = useProgramTitle();
  return (
    <section aria-labelledby="academic-title">
      <SectionHeader id="academic-title" title="Academic" />
      <RowList>
        <Row icon={<GraduationCap size={22} aria-hidden />} title={program} detail={`Graduating ${demoStudent.expectedGraduation}`} to={`/programs/${demoStudent.programId}`} />
        <Row icon={<UserFocus size={22} aria-hidden />} title={demoStudent.advisor} detail="Academic advisor" onClick={() => openSheet('advising')} />
        <Row icon={<Envelope size={22} aria-hidden />} title="University email" detail={demoStudent.email} />
      </RowList>
      <ButtonLink to="/my/record" variant="secondary" block className={styles.record}>
        View academic record
      </ButtonLink>
    </section>
  );
}

function Collection() {
  const count = useStore((s) => s.saved.length);
  return (
    <section aria-labelledby="collection-title">
      <SectionHeader id="collection-title" title="Your collection" />
      <RowList>
        <Row
          icon={<BookmarkSimple size={22} aria-hidden />}
          title="Saved"
          detail={count === 0 ? 'Keep programs, events and stories here' : `${count} ${count === 1 ? 'item' : 'items'}`}
          to="/profile/saved"
        />
      </RowList>
    </section>
  );
}

function Settings() {
  const prefs = useStore((s) => s.prefs);
  return (
    <section aria-labelledby="settings-title">
      <SectionHeader id="settings-title" title="Settings" />
      <div className={styles.appearance}>
        <p id="appearance-label">Appearance</p>
        <Segmented<ThemeChoice>
          label="Appearance"
          value={prefs.theme}
          options={[
            { value: 'system', label: 'Auto' },
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
          onChange={(theme) => actions.setPref('theme', theme)}
        />
      </div>
      <RowList>
        <Switch label="Reduce motion" detail="Calmer screen changes" checked={prefs.reduceMotion} onChange={(v) => actions.setPref('reduceMotion', v)} />
        <Switch label="Deadlines and grades" detail="In My University notifications" checked={prefs.deadlineAlerts} onChange={(v) => actions.setPref('deadlineAlerts', v)} />
        <Switch label="Events" checked={prefs.eventAlerts} onChange={(v) => actions.setPref('eventAlerts', v)} />
        <Switch label="Announcements" checked={prefs.announcementAlerts} onChange={(v) => actions.setPref('announcementAlerts', v)} />
      </RowList>
    </section>
  );
}

function Support() {
  return (
    <section aria-labelledby="support-title">
      <SectionHeader id="support-title" title="Support" />
      <RowList>
        <Row icon={<Question size={22} aria-hidden />} title="Help and contacts" detail="Common questions and where to find us" onClick={() => openSheet('help')} />
        <Row icon={<ChatsCircle size={22} aria-hidden />} title="Book academic advising" detail="Thirty minutes with your advisor" onClick={() => openSheet('advising')} />
      </RowList>
    </section>
  );
}

function Footer({ signedIn }: { signedIn: boolean }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <footer className={styles.footer}>
      {signedIn && (
        <Button
          variant="secondary"
          block
          onClick={() => {
            actions.signOut();
            window.scrollTo({ top: 0 });
            showToast('Signed out', { label: 'Undo', run: actions.signIn });
          }}
        >
          Sign out
        </Button>
      )}
      <p className="meta">Preview build. Names, programs and records are sample data stored on this device.</p>
      <Button variant="ghost" size="sm" onClick={() => setConfirming(true)}>
        Reset demo data
      </Button>
      <Sheet
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Reset demo data?"
        footer={
          <Button
            variant="danger"
            block
            onClick={() => {
              actions.reset();
              setConfirming(false);
              window.scrollTo({ top: 0 });
              showToast('Demo data reset');
            }}
          >
            Reset everything
          </Button>
        }
      >
        <p className="secondary">Saved items, applications, submissions and settings on this device go back to how they started.</p>
      </Sheet>
    </footer>
  );
}
