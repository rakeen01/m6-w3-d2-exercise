import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// To capture performance metrics, pass in a logger.
// Example: reportWebVitals(console.log)
// You can also forward results to analytics. More info: https://bit.ly/CRA-vitals
reportWebVitals();
