import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.scss';

// Entry point for the React app
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);