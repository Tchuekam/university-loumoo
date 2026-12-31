import { Printer } from '@phosphor-icons/react';
import { Navigate, useParams } from 'react-router';
import { NotFound } from '../../app/ErrorPage';
import { Button } from '../../components/Button';
import { blockedInPreview } from '../../components/preview';
import { Mark } from '../../components/Logo';
import { BackButton } from '../../components/ui';
import { useStore } from '../../data/store';
import { certificates, demoStudent } from '../../data/student';
import { useDocumentTitle } from '../../lib/hooks';
import styles from './CertificatePage.module.css';

export function CertificatePage() {
  const { id } = useParams();
  const signedIn = useStore((s) => s.signedIn);
  const certificate = certificates.find((c) => c.id === id);
  useDocumentTitle(certificate?.title ?? 'Certificate');
  if (!signedIn) return <Navigate to="/profile" replace />;
  if (!certificate) return <NotFound />;

  return (
    <div className={`page narrow ${styles.page}`}>
      <div className={styles.top}>
        <BackButton fallback="/profile" />
      </div>
      <article className={styles.sheet}>
        <Mark size={56} />
        <p className={styles.issuer}>Loumoo University</p>
        <h1 className="display-l">{certificate.title}</h1>
        <p className="secondary">{certificate.kind === 'Course' ? 'Certificate of completion, awarded to' : 'Awarded to'}</p>
        <p className={styles.name}>{demoStudent.name}</p>
        <p className={styles.description}>{certificate.description}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Issued</dt>
            <dd>{certificate.issued}</dd>
          </div>
          <div>
            <dt>Student ID</dt>
            <dd>{demoStudent.studentId}</dd>
          </div>
        </dl>
        <p className={styles.sample}>Sample. Not an official document.</p>
      </article>
      <Button variant="secondary" className="no-print" icon={<Printer size={20} aria-hidden />} onClick={() => blockedInPreview('Printing') || window.print()}>
        Print or save as PDF
      </Button>
    </div>
  );
}
