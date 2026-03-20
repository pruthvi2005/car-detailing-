import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Side-effect import: the project uses a legacy static `script.js` for
// gallery/admin/slider logic. Import it so it is present in `dist/` too.
import '../script.js';

// Only mount React when a `#root` element exists.
// Your `index.html` pages are static and may not include `#root`.
const rootEl = document.getElementById('root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
