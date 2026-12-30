import { useRouteError } from 'react-router';
import { Button, ButtonLink } from '../components/Button';
import { Photo } from '../components/Photo';
import { EmptyState } from '../components/ui';
import { useDocumentTitle } from '../lib/hooks';

export function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <div className="page narrow" style={{ paddingTop: 'var(--s-7)' }}>
      <EmptyState
        art={
          <Photo
            id="arches"
            ratio={1}
            sizes="14rem"
            alt=""
            style={{ width: '14rem', borderRadius: '999px 999px var(--r-m) var(--r-m)' }}
          />
        }
        title="This page wandered off campus"
        body="The link may be old, or the page may have moved."
        action={<ButtonLink to="/">Back to Discover</ButtonLink>}
      />
    </div>
  );
}

export function RouteError() {
  const error = useRouteError();
  console.error(error);
  return (
    <div className="page narrow" style={{ paddingTop: 'var(--s-9)' }}>
      <EmptyState
        title="Something went wrong"
        body="The screen could not be shown. Your information is still saved on this device."
        action={<Button onClick={() => window.location.reload()}>Try again</Button>}
      />
    </div>
  );
}
