export type CellValue = string | number | null;

export interface CellData {
  value: CellValue;
  formula?: string;
  isReadOnly?: boolean;
  className?: string;
}

export type SheetData = Record<string, CellData>; // e.g. { "A1": { value: 'Name' }, "B1": { value: 100 } }

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface QuestionType {
  question: string;
  options: {
    [key: string]: {
      text: string;
      feedback: string;
    };
  };
  correctAnswer: string;
}

export interface TutorialStep {
  id: string;
  title: string;
  instruction: string;
  startingSheetData: SheetData;
  targetCell?: string; // Cell the user needs to interact with
  validation: (value: string) => boolean; // Function to validate user input
  solution: string; // The correct value/formula for the solution button
  feedback: {
    success: string;
    error: string;
  };
}

export interface TutorialModule {
  title: string;
  description: string;
  steps: TutorialStep[];
  quiz?: QuizQuestion;
}
