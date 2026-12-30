import { ArrowsClockwise } from '@phosphor-icons/react';
import { useState } from 'react';
import { Button } from '../../components/Button';
import { Mark } from '../../components/Logo';
import { Avatar, Barcode } from '../../components/ui';
import { demoStudent } from '../../data/student';
import styles from './StudentCard.module.css';

/** The digital student card: identity on the front, a scannable barcode on the back. */
export function StudentCard({ program, photo }: { program: string; photo: string | null }) {
  const [flipped, setFlipped] = useState(false);
  const flip = () => setFlipped((f) => !f);

  return (
    <div className={styles.wrap}>
      {/* Tapping the card flips it too; the button below is the keyboard equivalent. */}
      <div className={styles.card} data-flipped={flipped || undefined} onClick={flip}>
        <div className={styles.front} inert={flipped}>
          <div className={styles.row}>
            <span className={styles.brand}>
              <Mark size={22} inverted />
              Loumoo University
            </span>
            <span>Student · Sample</span>
          </div>
          <div className={styles.identity}>
            <Avatar name={demoStudent.name} photo={photo} size={64} />
            <span>
              <span className={styles.name}>{demoStudent.name}</span>
              <span>
                {program} · Year {demoStudent.year}
              </span>
            </span>
          </div>
          <div className={styles.row}>
            <span>{demoStudent.studentId}</span>
            <span>Valid to {demoStudent.cardValidUntil}</span>
          </div>
        </div>
        <div className={styles.back} inert={!flipped}>
          <Barcode value={demoStudent.studentId} height={72} />
          <span className={styles.number}>{demoStudent.studentId}</span>
          <span className={styles.note}>Show this at the library, labs and exams. Sample card.</span>
        </div>
      </div>
      <Button variant="ghost" size="sm" onClick={flip} icon={<ArrowsClockwise size={18} aria-hidden />}>
        {flipped ? 'Show card front' : 'Show barcode'}
      </Button>
    </div>
  );
}
