import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AIChat from './components/AIChat';
import { UIProvider } from './context/UIContext';

const App: React.FC = () => {
  return (
    <UIProvider>
      <div className="bg-primary min-h-screen text-slate-200 selection:bg-accent selection:text-primary">
        <Navbar />
        <main>
          <Home />
        </main>
        <AIChat />
      </div>
    </UIProvider>
  );
};

export default App;