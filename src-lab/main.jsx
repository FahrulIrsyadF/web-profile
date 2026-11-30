import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './global.css';
import { initPalette } from './lib/palettes';
import { initOrnament } from './lib/ornament';

initPalette();
initOrnament();

createRoot(document.getElementById('root')).render(<App />);
