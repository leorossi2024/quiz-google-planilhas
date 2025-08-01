import React from 'react';

interface FinalReportProps {
  quizScores: number[];
  totalQuizzes: number;
  onRestart: () => void;
}

const FinalReport: React.FC<FinalReportProps> = ({ quizScores, totalQuizzes, onRestart }) => {
  const totalScore = quizScores.reduce((sum, score) => sum + score, 0);
  const percentage = totalQuizzes > 0 ? (totalScore / totalQuizzes) * 100 : 0;

  let message = "";
  if (percentage < 50) {
    message = "Você começou a jornada! Continue praticando para dominar o Google Planilhas.";
  } else if (percentage < 90) {
    message = "Ótimo trabalho! Você já tem uma base sólida. Alguns detalhes a mais e você será um expert.";
  } else {
    message = "Incrível! Você demonstrou um excelente conhecimento. Você é um mestre das planilhas! 🥇";
  }

  return (
    <div className="w-full max-w-3xl mx-auto p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl text-center flex flex-col items-center transition-all duration-500 animate-fade-in">
      <h2 className="text-4xl font-extrabold text-slate-800 dark:text-white mb-4">Tutorial Concluído!</h2>
      
      <p className="text-xl text-slate-600 dark:text-slate-300 mb-6">Este é o seu relatório de desempenho:</p>
      
      <div className="text-7xl font-bold text-emerald-500 mb-6">
        {totalScore} / {totalQuizzes}
        <span className="text-3xl text-slate-500 dark:text-slate-400"> acertos nos quizzes</span>
      </div>

      <div className="mb-8 p-6 bg-slate-100 dark:bg-slate-700 rounded-xl w-full">
        <p className="text-lg text-slate-700 dark:text-slate-200 max-w-md mx-auto">{message}</p>
      </div>

      <p className="text-slate-500 dark:text-slate-400 mb-2 text-sm">
        Para aprofundar, baixe a planilha modelo (link simulado):
      </p>
      <a href="#" onClick={(e) => e.preventDefault()} className="text-blue-500 hover:underline mb-8">
        Relatorio_Anual_Modelo.xlsx
      </a>

      <button
        onClick={onRestart}
        className="w-full max-w-sm bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg text-2xl transition-transform transform hover:scale-105"
      >
        Reiniciar Tutorial
      </button>
    </div>
  );
};

export default FinalReport;
