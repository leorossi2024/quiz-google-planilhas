import React, { useState, useEffect } from 'react';
import { TutorialModule, SheetData, CellValue } from '../types';
import InstructionsPanel from './InstructionsPanel';
import Spreadsheet from './Spreadsheet';
import CheckIcon from './icons/CheckIcon';

interface ModuleWrapperProps {
  module: TutorialModule;
  onModuleComplete: (quizScore: number) => void;
}

const ModuleWrapper: React.FC<ModuleWrapperProps> = ({ module, onModuleComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [sheetData, setSheetData] = useState<SheetData>(module.steps[0].startingSheetData);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'solution', message: string } | null>(null);
  const [isStepCompleted, setIsStepCompleted] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);

  const currentStep = module.steps[currentStepIndex];

  useEffect(() => {
    setSheetData(currentStep.startingSheetData);
    setIsStepCompleted(currentStep.validation('')); // Auto-complete steps without validation
    setFeedback(null);
  }, [currentStepIndex, module]);
  
  const handleCellChange = (cellId: string, value: CellValue) => {
    if (cellId === currentStep.targetCell) {
      const stringValue = String(value);
      if (currentStep.validation(stringValue)) {
        setFeedback({ type: 'success', message: currentStep.feedback.success });
        setIsStepCompleted(true);
      } else {
        setFeedback({ type: 'error', message: currentStep.feedback.error });
        setIsStepCompleted(false);
      }
    }
    setSheetData(prev => ({ ...prev, [cellId]: { ...prev[cellId], value }}));
  };

  const handleShowSolution = () => {
    if(currentStep.targetCell) {
      handleCellChange(currentStep.targetCell, currentStep.solution);
    }
  };

  const handleNext = () => {
    if (currentStepIndex < module.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      if(module.quiz) {
        setShowQuiz(true);
      } else {
        onModuleComplete(0); // No quiz, score is 0
      }
    }
  };

  const handleQuizSubmit = () => {
    if (selectedQuizOption === null) return;
    const score = selectedQuizOption === module.quiz!.correctAnswerIndex ? 1 : 0;
    onModuleComplete(score);
  };

  if (showQuiz && module.quiz) {
    return (
      <div className="w-full max-w-3xl mx-auto p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl animate-fade-in">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">{module.quiz.question}</h3>
        <div className="space-y-3">
          {module.quiz.options.map((option, index) => (
            <button
              key={index}
              onClick={() => setSelectedQuizOption(index)}
              className={`w-full text-left p-4 rounded-lg transition-colors ${selectedQuizOption === index ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}
            >
              {option}
            </button>
          ))}
        </div>
        <button
          onClick={handleQuizSubmit}
          disabled={selectedQuizOption === null}
          className="mt-6 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg text-xl transition-all disabled:bg-slate-500"
        >
          Confirmar Resposta
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full h-full">
      <InstructionsPanel
        stepTitle={currentStep.title}
        instruction={currentStep.instruction}
        onShowSolution={handleShowSolution}
        onNext={handleNext}
        isStepCompleted={isStepCompleted}
      />
      <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-2xl shadow-lg">
        <Spreadsheet
          data={sheetData}
          onCellChange={handleCellChange}
          activeCell={currentStep.targetCell}
        />
        {feedback && (
          <div className={`mt-4 p-3 rounded-lg flex items-center gap-3 text-white ${
            feedback.type === 'success' ? 'bg-emerald-500' :
            feedback.type === 'error' ? 'bg-red-500' : 'bg-amber-500'
          }`}>
            <CheckIcon className="w-6 h-6 flex-shrink-0" />
            <span>{feedback.message}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModuleWrapper;
