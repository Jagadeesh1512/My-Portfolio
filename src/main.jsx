import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import App from './App.jsx';
import './styles/index.css';

const root = createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <App />
        </Suspense>
      </MotionConfig>
    </LazyMotion>
  </React.StrictMode>,
);
