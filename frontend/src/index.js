import React from 'react';
import ReactDOM from 'react-dom/client';
// CRITICAL: This loads your custom CSS file
import './index.css'; 
import NovelNestApp from './novel_nest.jsx'; // Your main application component

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <NovelNestApp />
  </React.StrictMode>
);