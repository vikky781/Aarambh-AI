import React, { useState } from 'react';
import Landing from './pages/Landing';
import ChatInterface from './components/ChatInterface';
import Dashboard from './components/Dashboard';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [started, setStarted] = useState(false);
  const [language, setLanguage] = useState('en'); // 'en' or 'hi'
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div className="h-screen w-full flex justify-center bg-gray-100 font-sans">
      {/* Mobile Constraint */}
      <div className="w-full max-w-md h-full bg-warm-50 shadow-2xl overflow-hidden relative border-x border-gray-200">
        <AnimatePresence mode="wait">
          {!started ? (
            <Landing
              key="landing"
              onStart={(lang) => {
                setLanguage(lang);
                setStarted(true);
              }}
            />
          ) : (
            <ChatInterface
              key="chat"
              language={language}
              onBack={() => setStarted(false)}
              onShowDashboard={() => setShowDashboard(true)}
            />
          )}

          {started && showDashboard && (
            <Dashboard key="dashboard" onClose={() => setShowDashboard(false)} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
