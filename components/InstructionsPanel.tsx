import React from 'react';
import LightbulbIcon from './icons/LightbulbIcon';

interface InstructionsPanelProps {
  stepTitle: string;
  instruction: string;
  onShowSolution: () => void;
  onNext: () => void;
  isStepCompleted: boolean;
}

const InstructionsPanel: React.FC<InstructionsPanelProps> = ({
  stepTitle,
  instruction,
  onShowSolution,
  onNext,
  isStepCompleted,
}) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg h-full flex flex-col">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
        {stepTitle}
      </h2>
      <p className="text-slate-600 dark:text-slate-300 mb-6 flex-grow">
        {instruction}
      </p>

      <div className="space-y-4">
        <button
          onClick={onShowSolution}
          className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105"
        >
          <LightbulbIcon className="w-5 h-5" />
          Ver Solução
        </button>
        <button
          onClick={onNext}
          disabled={!isStepCompleted}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg text-xl transition-all disabled:bg-slate-500 disabled:cursor-not-allowed transform enabled:hover:scale-105"
        >
          {isStepCompleted ? 'Próximo Passo' : 'Complete a tarefa'}
        </button>
      </div>
    </div>
  );
};

export default InstructionsPanel;
