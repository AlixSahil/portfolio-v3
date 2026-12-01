import React from 'react';
import { createRoot } from 'react-dom/client';
import { LazyMotion, MotionConfig } from 'motion/react';
import App from './App.jsx';
import './styles.css';

const loadFeatures = () => import('./motionFeatures.js').then(mod => mod.default);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>
  </React.StrictMode>
);
