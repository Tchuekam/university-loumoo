import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { cx } from '../lib/cx';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'inverse' | 'danger';

interface Look {
  variant?: Variant;
  size?: 'md' | 'sm';
  block?: boolean;
  icon?: ReactNode;
}

const classes = ({ variant = 'primary', size = 'md', block }: Look, extra?: string) =>
  cx(styles.button, styles[variant], styles[size], block && styles.block, extra);

export function Button({
  variant,
  size,
  block,
  icon,
  className,
  children,
  type = 'button',
  ...rest
}: Look & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes({ variant, size, block }, className)} {...rest}>
      {icon}
      {children}
    </button>
  );
}

export function ButtonLink({ variant, size, block, icon, className, children, ...rest }: Look & LinkProps) {
  return (
    <Link viewTransition className={classes({ variant, size, block }, className)} {...rest}>
      {icon}
      {children}
    </Link>
  );
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  tone?: 'plain' | 'soft' | 'overlay';
}

export function IconButton({ label, tone = 'plain', className, children, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button type={type} aria-label={label} className={cx(styles.icon, styles[tone], className)} {...rest}>
      {children}
    </button>
  );
}
