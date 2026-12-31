import { Printer } from '@phosphor-icons/react';
import { Navigate } from 'react-router';
import { Button } from '../../components/Button';
import { blockedInPreview } from '../../components/preview';
import { BackButton } from '../../components/ui';
import { getItem } from '../../data/catalog';
import { gradeSummary } from '../../data/selectors';
import { useStore } from '../../data/store';
import { academicRecord, demoStudent } from '../../data/student';
import { useDocumentTitle } from '../../lib/hooks';
import styles from './RecordPage.module.css';

export function RecordPage() {
  useDocumentTitle('Academic record');
  const signedIn = useStore((s) => s.signedIn);
  if (!signedIn) return <Navigate to="/my" replace />;

  const { credits, gpa } = gradeSummary(academicRecord);
  const program = getItem(demoStudent.programId);

  return (
    <div className={`page narrow ${styles.record}`}>
      <div className={styles.top}>
        <BackButton fallback="/my" />
      </div>
      <header className={styles.header}>
        <h1 className="display-l">Academic record</h1>
        <p className="secondary">
          {demoStudent.name} · {demoStudent.studentId} · {program?.title}
        </p>
      </header>

      <dl className={styles.totals}>
        <div>
          <dt>Grade point average</dt>
          <dd>{gpa.toFixed(2)}</dd>
        </div>
        <div>
          <dt>Credits earned</dt>
          <dd>{credits}</dd>
        </div>
      </dl>

      {academicRecord.map((term) => (
        <section key={term.term} className={styles.term}>
          <table>
            <caption>{term.term}</caption>
            <thead>
              <tr>
                <th scope="col">Course</th>
                <th scope="col">Credits</th>
                <th scope="col">Grade</th>
              </tr>
            </thead>
            <tbody>
              {term.courses.map((c) => (
                <tr key={c.code}>
                  <th scope="row">
                    {c.title}
                    <span className="meta">{c.code}</span>
                  </th>
                  <td>{c.credits}</td>
                  <td>
                    <b>{c.grade}</b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      <p className="meta">Unofficial preview built from sample data. Official transcripts come from the Registrar.</p>
      <Button variant="secondary" className={`no-print ${styles.print}`} icon={<Printer size={20} aria-hidden />} onClick={() => blockedInPreview('Printing') || window.print()}>
        Print or save as PDF
      </Button>
    </div>
  );
}
