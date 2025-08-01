import { TutorialModule } from '../types';

export const TUTORIAL_MODULES: TutorialModule[] = [
  {
    title: "Módulo 1: Criação de Planilha",
    description: "Aprenda o básico: como criar, nomear e organizar sua planilha com abas.",
    steps: [
      {
        id: "1-1",
        title: "Nomeando a Planilha",
        instruction: "Toda grande análise começa com um nome. Clique na célula A1, digite 'Relatório Anual' e pressione Enter.",
        startingSheetData: {},
        targetCell: 'A1',
        validation: (value) => value.toLowerCase().trim() === 'relatório anual',
        solution: 'Relatório Anual',
        feedback: {
          success: "Ótimo! Sua planilha agora tem um título.",
          error: "Tente novamente. Digite exatamente 'Relatório Anual' na célula A1.",
        },
      },
       {
        id: "1-2",
        title: "Criando Abas",
        instruction: "Organização é tudo! Sua tarefa é criar 3 abas. Por enquanto, nosso simulador já criou as abas 'Vendas', 'Despesas' e 'Reserva' para você. Clique em 'Próximo' para continuar.",
        startingSheetData: { A1: { value: 'Relatório Anual', isReadOnly: true } },
        targetCell: '',
        validation: () => true,
        solution: '',
        feedback: {
            success: "Perfeito! Agora você sabe como organizar sua planilha em diferentes seções.",
            error: ""
        }
      }
    ],
    quiz: {
      question: "Para que servem as abas em uma planilha?",
      options: [
        "Para adicionar mais cores",
        "Para organizar dados em seções separadas",
        "Para aumentar o número de linhas",
        "Para compartilhar a planilha"
      ],
      correctAnswerIndex: 1,
    },
  },
  {
    title: "Módulo 2: Fórmulas Matemáticas",
    description: "Vamos fazer contas! Aprenda a usar as fórmulas essenciais: SOMA, MÉDIA e MÁXIMO.",
    steps: [
       {
        id: "2-1",
        title: "Soma de Vendas",
        instruction: "Vamos calcular o total de vendas. Selecione a célula B11 e insira a fórmula =SOMA(B2:B10) para somar os valores da coluna 'Vendas'.",
        startingSheetData: {
            A1: { value: 'Mês', isReadOnly: true }, B1: { value: 'Vendas', isReadOnly: true }, C1: { value: 'Lucro', isReadOnly: true }, D1: { value: 'Itens', isReadOnly: true },
            A2: { value: 'Jan', isReadOnly: true }, B2: { value: 1200, isReadOnly: true }, C2: { value: 300, isReadOnly: true }, D2: { value: 50, isReadOnly: true },
            A3: { value: 'Fev', isReadOnly: true }, B3: { value: 1500, isReadOnly: true }, C3: { value: 450, isReadOnly: true }, D3: { value: 65, isReadOnly: true },
            A4: { value: 'Mar', isReadOnly: true }, B4: { value: 1800, isReadOnly: true }, C4: { value: 600, isReadOnly: true }, D4: { value: 70, isReadOnly: true },
            A10: { value: '...', isReadOnly: true }, B10: { value: 2000, isReadOnly: true }, C10: { value: 700, isReadOnly: true }, D10: { value: 90, isReadOnly: true },
            A11: { value: 'TOTAL:', isReadOnly: true },
        },
        targetCell: 'B11',
        validation: (value) => value.replace(/\s/g, '').toLowerCase() === '=soma(b2:b10)',
        solution: '=SOMA(B2:B10)',
        feedback: {
          success: "Exato! A fórmula SOMA é perfeita para calcular totais rapidamente.",
          error: "Fórmula incorreta. Use =SOMA(B2:B10) para somar o intervalo de B2 a B10.",
        },
      },
      {
        id: "2-2",
        title: "Média de Lucro",
        instruction: "Agora, encontre o lucro médio. Na célula C11, use a fórmula =MÉDIA(C2:C10).",
        startingSheetData: {
             A1: { value: 'Mês', isReadOnly: true }, B1: { value: 'Vendas', isReadOnly: true }, C1: { value: 'Lucro', isReadOnly: true }, D1: { value: 'Itens', isReadOnly: true },
            A2: { value: 'Jan', isReadOnly: true }, B2: { value: 1200, isReadOnly: true }, C2: { value: 300, isReadOnly: true }, D2: { value: 50, isReadOnly: true },
            A3: { value: 'Fev', isReadOnly: true }, B3: { value: 1500, isReadOnly: true }, C3: { value: 450, isReadOnly: true }, D3: { value: 65, isReadOnly: true },
            A4: { value: 'Mar', isReadOnly: true }, B4: { value: 1800, isReadOnly: true }, C4: { value: 600, isReadOnly: true }, D4: { value: 70, isReadOnly: true },
            A10: { value: '...', isReadOnly: true }, B10: { value: 2000, isReadOnly: true }, C10: { value: 700, isReadOnly: true }, D10: { value: 90, isReadOnly: true },
            A11: { value: 'TOTAL:', isReadOnly: true }, B11: { value: 6500, isReadOnly: true, formula: '=SOMA(B2:B10)' },
        },
        targetCell: 'C11',
        validation: (value) => value.replace(/\s/g, '').toLowerCase() === '=média(c2:c10)',
        solution: '=MÉDIA(C2:C10)',
        feedback: {
          success: "Ótimo! Você calculou a média de lucro com sucesso.",
          error: "Quase lá! A fórmula correta para a média do intervalo C2 a C10 é =MÉDIA(C2:C10).",
        },
      },
    ],
  },
  {
    title: "Módulo 3: Gráficos",
    description: "Transforme números em visuais impactantes com gráficos.",
    steps: [
      {
        id: "3-1",
        title: "Inserindo um Gráfico",
        instruction: "Para criar um gráfico, primeiro selecione os dados. Nosso simulador já pré-selecionou o intervalo A1:B10 para você. Agora, clique em 'Próximo' para simular a inserção de um gráfico de colunas.",
        startingSheetData: {
            A1: { value: 'Mês', isReadOnly: true, className: 'bg-blue-200 dark:bg-blue-800' }, B1: { value: 'Vendas', isReadOnly: true, className: 'bg-blue-200 dark:bg-blue-800' },
            A2: { value: 'Jan', isReadOnly: true, className: 'bg-blue-200 dark:bg-blue-800' }, B2: { value: 1200, isReadOnly: true, className: 'bg-blue-200 dark:bg-blue-800' },
            A3: { value: 'Fev', isReadOnly: true, className: 'bg-blue-200 dark:bg-blue-800' }, B3: { value: 1500, isReadOnly: true, className: 'bg-blue-200 dark:bg-blue-800' },
            A4: { value: 'Mar', isReadOnly: true, className: 'bg-blue-200 dark:bg-blue-800' }, B4: { value: 1800, isReadOnly: true, className: 'bg-blue-200 dark:bg-blue-800' },
        },
        targetCell: '',
        validation: () => true,
        solution: '',
        feedback: {
          success: "Perfeito! Um gráfico foi gerado a partir dos seus dados.",
          error: "",
        },
      },
    ],
  },
  {
    title: "Módulo 4: Preenchimento Automático",
    description: "Economize tempo preenchendo séries de dados automaticamente.",
    steps: [
       {
        id: "4-1",
        title: "Séries Numéricas",
        instruction: "Digite '1' na célula A2. Depois, use a alça de preenchimento (o quadradinho azul no canto da célula) e arraste para baixo para preencher a série. Para este exercício, digite '1, 2, 3' nas células A2, A3 e A4.",
        startingSheetData: { A1: { value: 'Nº', isReadOnly: true } },
        targetCell: 'A4',
        validation: (value) => value === '3',
        solution: '3',
        feedback: {
          success: "Excelente! Você usou o preenchimento automático para criar uma série numérica.",
          error: "Preencha as células A2, A3 e A4 com os números 1, 2 e 3.",
        },
      },
    ],
  },
  {
    title: "Módulo 5: Células Absolutas",
    description: "Aprenda a travar células em suas fórmulas para cálculos consistentes.",
    steps: [
      {
        id: "5-1",
        title: "Calculando Reserva",
        instruction: "A célula B1 contém a % de reserva (10%). Queremos calcular a reserva para cada venda na coluna C. Na célula C2, insira a fórmula =B2*$B$1 para multiplicar a venda pela porcentagem de reserva.",
        startingSheetData: {
            A1: { value: 'Vendas', isReadOnly: true }, B1: { value: '10%', isReadOnly: true }, C1: { value: 'Reserva', isReadOnly: true },
            A2: { value: 1200, isReadOnly: true },
            A3: { value: 1500, isReadOnly: true },
        },
        targetCell: 'C2',
        validation: (value) => value.replace(/\s/g, '').toLowerCase() === '=a2*$b$1',
        solution: '=A2*$B$1',
        feedback: {
          success: "Perfeito! Usar $B$1 trava a referência, garantindo que todas as vendas usem a mesma porcentagem.",
          error: "A fórmula deve ser =A2*$B$1. O '$' antes do 'B' e do '1' cria uma referência absoluta.",
        },
      },
    ],
  },
];
