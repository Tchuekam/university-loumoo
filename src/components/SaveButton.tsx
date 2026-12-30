import { BookmarkSimple } from '@phosphor-icons/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { actions, useStore } from '../data/store';
import { cx } from '../lib/cx';
import { IconButton } from './Button';
import styles from './SaveButton.module.css';
import { showToast } from './toast';

interface SaveButtonProps {
  id: string;
  title: string;
  tone?: 'overlay' | 'soft' | 'plain';
  className?: string;
}

export function SaveButton({ id, title, tone = 'overlay', className }: SaveButtonProps) {
  const saved = useStore((s) => s.saved).includes(id);
  const [bump, setBump] = useState(false);
  const navigate = useNavigate();

  return (
    <IconButton
      tone={tone}
      label={saved ? `Remove ${title} from saved` : `Save ${title}`}
      aria-pressed={saved}
      data-tone={tone}
      className={cx(className, saved && styles.saved, bump && styles.bump)}
      onAnimationEnd={() => setBump(false)}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        actions.toggleSaved(id);
        if (!saved) {
          setBump(true);
          showToast('Saved to your collection', { label: 'View', run: () => navigate('/profile/saved', { viewTransition: true }) });
        }
      }}
    >
      <BookmarkSimple size={20} weight={saved ? 'fill' : 'regular'} aria-hidden />
    </IconButton>
  );
}
