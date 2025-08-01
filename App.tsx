import React, { useState, useCallback } from 'react';
import { TUTORIAL_MODULES } from './constants/tutorialData';
import FinalReport from './components/FinalReport';
import ModuleWrapper from './components/ModuleWrapper';

const App: React.FC = () => {
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [quizScores, setQuizScores] = useState<number[]>([]);
  const [showReport, setShowReport] = useState(false);

  const handleModuleComplete = useCallback((quizScore: number) => {
    setQuizScores(prev => [...prev, quizScore]);
    const nextModuleIndex = currentModuleIndex + 1;
    if (nextModuleIndex < TUTORIAL_MODULES.length) {
      setCurrentModuleIndex(nextModuleIndex);
    } else {
      setShowReport(true);
    }
  }, [currentModuleIndex]);

  const handleRestart = useCallback(() => {
    setCurrentModuleIndex(0);
    setQuizScores([]);
    setShowReport(false);
  }, []);

  const currentModule = TUTORIAL_MODULES[currentModuleIndex];
  const progressPercentage = (currentModuleIndex / TUTORIAL_MODULES.length) * 100;

  return (
    <main className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-white flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .animate-fade-in { animation: fadeIn 0.5s ease-in-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div className="w-full max-w-7xl mb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white mb-2 text-center">
          Tutorial Interativo de Google Planilhas
        </h1>
        <p className="text-center text-slate-500 dark:text-slate-400 mb-6">
          {showReport || !currentModule ? "Veja seu resultado final!" : `Módulo ${currentModuleIndex + 1}: ${currentModule.title}`}
        </p>
        
        {!showReport && (
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
            <div 
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        )}
      </div>

      <div className="w-full max-w-7xl flex-grow flex items-center justify-center">
        {showReport ? (
          <FinalReport 
            quizScores={quizScores}
            totalQuizzes={TUTORIAL_MODULES.filter(m => m.quiz).length}
            onRestart={handleRestart}
          />
        ) : (
          currentModule && <ModuleWrapper 
            key={currentModuleIndex}
            module={currentModule} 
            onModuleComplete={handleModuleComplete}
          />
        )}
      </div>
      
      <footer className="mt-8 text-sm text-slate-500">
        Criado para ensinar planilhas de forma prática e divertida.
      </footer>
    </main>
  );
};

export default App;