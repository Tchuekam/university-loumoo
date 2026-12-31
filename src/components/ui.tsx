/** Small presentational pieces shared by several screens. */
import { ArrowLeft, CaretRight } from '@phosphor-icons/react';
import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { code39 } from '../lib/barcode';
import { cx } from '../lib/cx';
import { IconButton } from './Button';
import styles from './ui.module.css';

/** Goes back where the person came from, or to `fallback` on a direct visit. */
export function BackButton({ fallback, tone = 'soft', className }: { fallback: string; tone?: 'soft' | 'overlay'; className?: string }) {
  const navigate = useNavigate();
  const { key } = useLocation();
  return (
    <IconButton
      label="Back"
      tone={tone}
      className={className}
      onClick={() => (key === 'default' ? navigate(fallback, { viewTransition: true }) : navigate(-1))}
    >
      <ArrowLeft size={20} weight="bold" aria-hidden />
    </IconButton>
  );
}

export function SectionHeader({ title, action, id }: { title: string; action?: ReactNode; id?: string }) {
  return (
    <div className={styles.sectionHeader}>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      {action}
    </div>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} viewTransition className={styles.textLink}>
      {children}
    </Link>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <span
      className={styles.progress}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <span style={{ width: `${value}%` }} />
    </span>
  );
}

export function Avatar({ name, photo, size = 44 }: { name: string; photo: string | null; size?: number }) {
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
  return (
    <span className={styles.avatar} style={{ width: size, height: size, fontSize: size * 0.4 }} aria-hidden>
      {photo ? <img src={photo} alt="" /> : initials}
    </span>
  );
}

interface RowProps {
  icon?: ReactNode;
  title: ReactNode;
  detail?: ReactNode;
  trailing?: ReactNode;
  to?: string;
  onClick?: () => void;
}

/** A tappable line in a list; becomes a link or a button as needed. */
export function Row({ icon, title, detail, trailing, to, onClick }: RowProps) {
  const content = (
    <>
      {icon && <span className={styles.rowIcon}>{icon}</span>}
      <span className={styles.rowText}>
        <span className={styles.rowTitle}>{title}</span>
        {detail && <span className="meta">{detail}</span>}
      </span>
      <span className={styles.rowTrailing}>
        {trailing}
        {(to || onClick) && <CaretRight size={16} weight="bold" aria-hidden />}
      </span>
    </>
  );
  if (to) {
    return (
      <Link to={to} viewTransition className={styles.row}>
        {content}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button type="button" className={styles.row} onClick={onClick}>
        {content}
      </button>
    );
  }
  return <div className={styles.row}>{content}</div>;
}

export function RowList({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx(styles.rows, className)}>{children}</div>;
}

export function EmptyState({ art, title, body, action }: { art?: ReactNode; title: string; body: string; action?: ReactNode }) {
  return (
    <div className={styles.empty}>
      {art}
      <h2 className="display-m">{title}</h2>
      <p className="secondary">{body}</p>
      {action}
    </div>
  );
}

export function Barcode({ value, height = 56 }: { value: string; height?: number }) {
  const { bars, width } = code39(value);
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      width="100%"
      height={height}
      role="img"
      aria-label={`Barcode for ${value}`}
      shapeRendering="crispEdges"
    >
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} y={0} width={bar.width} height={height} fill="currentColor" />
      ))}
    </svg>
  );
}

export function Field({ label, error, hint, children, htmlFor }: { label: string; error?: string; hint?: string; children: ReactNode; htmlFor: string }) {
  return (
    <div className={styles.field}>
      <label htmlFor={htmlFor} className={styles.label}>
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${htmlFor}-hint`} className="meta">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${htmlFor}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClass = styles.input ?? '';

export function Switch({ checked, onChange, label, detail }: { checked: boolean; onChange: (next: boolean) => void; label: string; detail?: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className={styles.row} onClick={() => onChange(!checked)}>
      <span className={styles.rowText}>
        <span className={styles.rowTitle}>{label}</span>
        {detail && <span className="meta">{detail}</span>}
      </span>
      <span className={styles.switch} data-on={checked} aria-hidden>
        <span />
      </span>
    </button>
  );
}

export function Segmented<T extends string>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (next: T) => void;
}) {
  return (
    <div className={styles.segmented} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
