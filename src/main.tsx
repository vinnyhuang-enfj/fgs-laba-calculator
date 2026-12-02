import React from 'react';
import ReactDOM from 'react-dom/client';
import Site from './Site';
import './index.css';

import './design-system.css';

import './responsive.css';
import './fgs-site.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Site />
  </React.StrictMode>
);
