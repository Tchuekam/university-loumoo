import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import './design/tokens.css';
import './design/base.css';
import './design/motion.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { router } from './app/router';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
