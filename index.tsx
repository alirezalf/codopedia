/**
 * @author Alireza Labbaf
 * @email alirezalf@gmail.com
 * @phone +989196600545
 * @license MIT - All Rights Reserved
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}