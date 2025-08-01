import { QuestionType } from '../types';

export const QUIZ_QUESTIONS: QuestionType[] = [
  {
    question: "1. O que é um 'sprite' no Scratch?",
    options: {
      A: { text: "A tela onde o jogo acontece.", feedback: "🤔 Quase! A tela é o 'Palco'. O sprite é outra coisa que vive no palco." },
      B: { text: "Um personagem ou objeto que você pode programar.", feedback: "✔️ Exato! Sprites são os atores do seu projeto, seja um gato, uma nave espacial ou uma bola." },
      C: { text: "Um bloco de código de movimento.", feedback: "⚠️ Blocos de movimento controlam um sprite, mas não são o sprite em si." },
      D: { text: "O som que um personagem faz.", feedback: "⚠️ Sons podem ser adicionados a um sprite, mas o sprite é o próprio personagem ou objeto." }
    },
    correctAnswer: 'B'
  },
  {
    question: "2. No Scratch, para que serve o bloco da 'bandeira verde'?",
    options: {
      A: { text: "Para parar todo o programa.", feedback: "🤔 O sinal de 'Pare' (vermelho) é que para tudo. A bandeira verde faz o contrário!" },
      B: { text: "Para iniciar a execução dos scripts principais.", feedback: "✔️ Certíssimo! A bandeira verde é como o botão de 'play' do seu projeto." },
      C: { text: "Para apagar todos os personagens.", feedback: "❌ Não, para isso você precisaria de um script específico. A bandeira não faz isso sozinha." },
      D: { text: "Para mudar o cenário do palco.", feedback: "🤔 Você pode programar isso para acontecer quando a bandeira verde é clicada, mas a função principal dela é dar a partida." }
    },
    correctAnswer: 'B'
  },
  {
    question: "3. Qual a principal diferença entre um algoritmo e um código?",
    options: {
      A: { text: "Não existe diferença, são a mesma coisa.", feedback: "🤔 Eles são muito relacionados, mas não são iguais! Um vem antes do outro." },
      B: { text: "Algoritmo é o passo a passo; código é escrever isso numa linguagem que o computador entende.", feedback: "✔️ Perfeito! O algoritmo é a receita do bolo, e o código é como você escreve essa receita para o 'cozinheiro' computador." },
      C: { text: "Código é mais difícil que algoritmo.", feedback: "🤔 Nem sempre. Um algoritmo complexo pode ser bem difícil de criar, e o código ser só a tradução dele." },
      D: { text: "Algoritmo só é usado em matemática.", feedback: "❌ Algoritmos estão em toda parte, desde uma receita de bolo até as regras de um jogo!" }
    },
    correctAnswer: 'B'
  },
  {
    question: "4. Se o seu personagem no Scratch não está fazendo o que você programou, o que você deve fazer?",
    options: {
      A: { text: "Apagar tudo e começar de novo.", feedback: "🤔 Calma! Essa é uma solução muito drástica. Tente investigar o problema primeiro." },
      B: { text: "Verificar seus blocos de código um por um, procurando o erro. (Isso se chama 'debugar'!)", feedback: "✔️ Exatamente! Investigar o código, ou 'debugar', é uma das habilidades mais importantes de um programador!" },
      C: { text: "Pedir para um amigo fazer para você.", feedback: "🤔 Pedir ajuda é ótimo, mas tentar resolver o problema é como você mais aprende!" },
      D: { text: "Trocar de personagem (sprite).", feedback: "🤔 O problema raramente está no desenho do personagem. O mais provável é que esteja nos blocos de código." }
    },
    correctAnswer: 'B'
  },
  {
    question: "5. O que é um 'loop' (ou laço de repetição) em programação?",
    options: {
      A: { text: "Um erro que faz o programa travar.", feedback: "🤔 Um loop infinito pode travar, mas o loop em si é uma ferramenta super útil!" },
      B: { text: "Uma forma de fazer um conjunto de ações se repetir várias vezes.", feedback: "✔️ Isso mesmo! Loops nos ajudam a não ter que escrever os mesmos blocos de código um milhão de vezes." },
      C: { text: "Um bloco que só executa uma vez.", feedback: "🤔 Isso seria o oposto de um loop." },
      D: { text: "Um tipo de personagem no Scratch.", feedback: "❌ Loop é um conceito de programação, uma ideia, não um personagem." }
    },
    correctAnswer: 'B'
  },
  {
    question: "6. No Scratch, o que faz um bloco condicional como 'Se < > então'?",
    options: {
      A: { text: "Executa uma ação para sempre.", feedback: "🤔 Para isso usamos o bloco 'sempre'. O condicional é para tomar decisões." },
      B: { text: "Verifica se uma condição é verdadeira para então executar uma ação.", feedback: "✔️ Exato! É como tomar uma decisão: 'SE estiver chovendo, ENTÃO eu levo o guarda-chuva.'" },
      C: { text: "Faz o personagem falar algo.", feedback: "🤔 O bloco 'diga' faz o personagem falar, mas o 'Se' é o que decide SE ele deve falar ou não." },
      D: { text: "Inicia o programa.", feedback: "🤔 A bandeira verde é que costuma iniciar o programa." }
    },
    correctAnswer: 'B'
  },
  {
    question: "7. O que significa 'decompor' um problema em programação?",
    options: {
      A: { text: "Desistir do problema porque é muito difícil.", feedback: "❌ Pelo contrário! É uma técnica para fazer os problemas difíceis parecerem fáceis." },
      B: { text: "Quebrar um problema grande em partes menores e mais fáceis de resolver.", feedback: "✔️ Perfeito! Como montar um quebra-cabeça gigante: você foca em uma parte de cada vez." },
      C: { text: "Escrever o código de trás para frente.", feedback: "😅 Interessante, mas não é isso. A ordem lógica é importante." },
      D: { text: "Usar o menor número de blocos possível.", feedback: "🤔 Economizar blocos é bom, mas 'decompor' é sobre organizar as ideias antes de codificar." }
    },
    correctAnswer: 'B'
  },
  {
    question: "8. Qual destes é um exemplo de Inteligência Artificial que podemos simular no Scratch?",
    options: {
      A: { text: "Fazer um sprite pular quando a tecla de espaço é pressionada.", feedback: "🤔 Isso é uma instrução direta e programada. A IA envolve um pouco mais de 'inteligência'." },
      B: { text: "Um jogo onde o inimigo segue sempre o mesmo caminho.", feedback: "🤔 Isso é um padrão fixo e previsível. A IA poderia fazer o inimigo se adaptar ao jogador." },
      C: { text: "Um 'chatbot' que responde a perguntas do usuário de forma inteligente.", feedback: "✔️ Sim! Programar um sprite para conversar e entender o que o usuário digita é um ótimo e divertido exemplo de IA." },
      D: { text: "Mudar a cor de um sprite a cada segundo.", feedback: "🤔 Isso é uma repetição programada, não uma decisão inteligente." }
    },
    correctAnswer: 'C'
  },
  {
    question: "9. Para que serve a extensão 'Texto para Fala' (Text to Speech) no Scratch?",
    options: {
      A: { text: "Para traduzir o que o usuário escreve.", feedback: "🤔 A extensão 'Tradutor' faz isso. A 'Texto para Fala' tem outra função legal." },
      B: { text: "Para fazer o computador ler um texto em voz alta.", feedback: "✔️ Exatamente! Com ela, seus sprites podem literalmente falar com você, tornando seus projetos mais acessíveis e divertidos." },
      C: { text: "Para reconhecer o que o usuário fala no microfone.", feedback: "🤔 Isso seria o contrário, 'Fala para Texto'. A extensão do Scratch faz o computador falar." },
      D: { text: "Para criar blocos de texto maiores.", feedback: "❌ A extensão é sobre som, não sobre a aparência do texto na tela." }
    },
    correctAnswer: 'B'
  },
  {
    question: "10. O que é 'reconhecimento de padrões', um conceito importante em IA?",
    options: {
      A: { text: "Desenhar padrões bonitos para o fundo do palco.", feedback: "🤔 Isso é design. O conceito de IA é sobre identificar padrões em informações e dados." },
      B: { text: "Identificar tendências ou coisas que se repetem em um conjunto de informações.", feedback: "✔️ Perfeito! É como um detetive que encontra pistas que se repetem para resolver um caso." },
      C: { text: "Criar uma senha padrão para todos os seus projetos.", feedback: "⚠️ Isso não é muito seguro! O reconhecimento de padrões é sobre análise de dados." },
      D: { text: "Repetir o mesmo código várias vezes.", feedback: "🤔 Isso é um loop. O reconhecimento de padrões é o que nos ajuda a decidir o que colocar DENTRO do loop." }
    },
    correctAnswer: 'B'
  },
  {
    question: "11. Você quer que seu sprite-gato mie somente QUANDO o sprite-rato chegar perto. Qual bloco é o mais indicado?",
    options: {
      A: { text: "Um bloco 'sempre' com o som de miado dentro.", feedback: "🤔 Assim ele miaria o tempo todo, não só quando o rato está perto! Seria um gato bem barulhento." },
      B: { text: "Um bloco 'Se <distância até o rato < 50> então toque o som de miado'.", feedback: "✔️ Ótima lógica! Usar um condicional ('Se') com um sensor ('distância até') é a solução perfeita de um programador." },
      C: { text: "Apenas o bloco de som 'toque o som miau'.", feedback: "🤔 Isso tocaria o som apenas uma vez no início, sem verificar a posição do rato." },
      D: { text: "O bloco da bandeira verde.", feedback: "🤔 A bandeira verde inicia o script, mas a decisão de miar precisa de um condicional para checar a distância." }
    },
    correctAnswer: 'B'
  },
  {
    question: "12. O que significa 'debugar' um programa?",
    options: {
      A: { text: "Adicionar mais 'bugs' (insetos) para deixar mais divertido.", feedback: "😅 'Bug' em programação significa um erro. Definitivamente não queremos mais deles!" },
      B: { text: "Encontrar e corrigir erros no código.", feedback: "✔️ Exato! É o processo de ser um detetive, caçar e consertar os 'bugs' que impedem seu programa de funcionar." },
      C: { text: "Deixar o código mais rápido.", feedback: "🤔 Isso se chama 'otimização'. Debugar é sobre corrigir o que está quebrado." },
      D: { text: "Desenhar os personagens e cenários.", feedback: "🤔 Isso é a parte de design gráfico. Debugar é focado na lógica do código." }
    },
    correctAnswer: 'B'
  },
  {
    question: "13. Qual a vantagem de usar 'variáveis' em um projeto do Scratch?",
    options: {
      A: { text: "Deixar o código mais colorido.", feedback: "🤔 As cores dos blocos ajudam a organizar, mas as variáveis têm uma função muito mais poderosa." },
      B: { text: "Guardar informações que podem mudar, como uma pontuação de jogo.", feedback: "✔️ Perfeito! Variáveis são como caixinhas onde guardamos números ou textos que podem ser atualizados durante o jogo." },
      C: { text: "Fazer o sprite se mover mais rápido.", feedback: "🤔 A velocidade é controlada por blocos de movimento, embora uma variável possa ser usada para definir QUANTO ele se move." },
      D: { text: "Elas não têm muita vantagem, só complicam.", feedback: "❌ Pelo contrário! Elas são essenciais para criar jogos, animações e projetos complexos e interativos." }
    },
    correctAnswer: 'B'
  },
  {
    question: "14. Como a Inteligência Artificial pode ajudar um personagem de jogo a ser mais desafiador?",
    options: {
      A: { text: "Deixando o personagem invencível.", feedback: "🤔 Isso seria frustrante, não desafiador. Um bom desafio é aquele que podemos vencer com estratégia." },
      B: { text: "Fazendo o personagem aprender com os movimentos do jogador e se adaptar.", feedback: "✔️ Sim! Uma IA pode fazer o oponente reagir às suas táticas, tornando o jogo muito mais interessante e menos previsível." },
      C: { text: "Dando ao personagem mais pontos de vida.", feedback: "🤔 Isso só o torna mais demorado de derrotar, não necessariamente mais 'inteligente'." },
      D: { text: "Fazendo o personagem se mover de forma aleatória.", feedback: "🤔 Movimentos aleatórios podem ser imprevisíveis, mas não são estratégicos. Aprender com o jogador é mais inteligente." }
    },
    correctAnswer: 'B'
  },
  {
    question: "15. O que são 'eventos' no Scratch?",
    options: {
      A: { text: "Festas de aniversário para os sprites.", feedback: "😅 Seria divertido! Mas em programação, eventos são outra coisa." },
      B: { text: "Blocos que iniciam scripts quando algo específico acontece (ex: tecla pressionada, clique no sprite).", feedback: "✔️ Exatamente! São os 'gatilhos' que fazem as coisas acontecerem no seu projeto no momento certo." },
      C: { text: "Erros inesperados no programa.", feedback: "🤔 Erros são 'bugs'. Eventos são ações programadas e esperadas." },
      D: { text: "Os diferentes cenários de um projeto.", feedback: "🤔 Os cenários são os 'palcos' (backdrops). Eventos são as ações que acontecem neles." }
    },
    correctAnswer: 'B'
  },
  {
    question: "16. Você está criando um quiz. Qual a melhor ferramenta para guardar o número de acertos do jogador?",
    options: {
      A: { text: "Um novo sprite.", feedback: "🤔 O sprite poderia mostrar a pontuação na tela, mas não é o ideal para guardá-la. Para guardar um número, usamos outra coisa." },
      B: { text: "Um bloco de som.", feedback: "🤔 O som pode dar um feedback de acerto, mas não armazena o total de pontos." },
      C: { text: "Uma variável chamada 'pontuação'.", feedback: "✔️ Perfeito! Uma variável é ideal para armazenar e atualizar um valor como a pontuação. A cada acerto, você soma 1 a ela." },
      D: { text: "Uma nova fantasia para o personagem.", feedback: "🤔 A fantasia muda a aparência, mas não guarda um número." }
    },
    correctAnswer: 'C'
  },
  {
    question: "17. O que é um 'modelo' em Machine Learning (Aprendizado de Máquina)?",
    options: {
      A: { text: "Um sprite modelo para copiar e colar.", feedback: "🤔 No Scratch, isso seria duplicar um sprite. O conceito de modelo em IA é mais abstrato." },
      B: { text: "Um sistema 'treinado' com exemplos para poder fazer previsões ou tomar decisões.", feedback: "✔️ Exato! Como quando você treina um modelo no Scratch para reconhecer se você está feliz ou triste pela webcam." },
      C: { text: "Um modelo de projeto pronto do Scratch.", feedback: "🤔 Projetos prontos são bons para aprender, mas um 'modelo' de IA é algo que o próprio programa constrói com dados." },
      D: { text: "O design visual do seu jogo.", feedback: "🤔 Isso é a parte artística. O modelo de IA é a 'inteligência' por trás das cenas." }
    },
    correctAnswer: 'B'
  },
  {
    question: "18. No pensamento computacional, o que é 'abstração'?",
    options: {
      A: { text: "Ficar pensando em outra coisa enquanto programa.", feedback: "😅 É importante manter o foco! Abstração, na verdade, é uma técnica para ajudar a focar." },
      B: { text: "Focar nos detalhes importantes de um problema e ignorar o que não é relevante.", feedback: "✔️ Isso mesmo! É como olhar um mapa: você foca nas ruas e destinos, e não na cor de cada casa ou no tipo de cada árvore." },
      C: { text: "Usar o maior número de blocos possível.", feedback: "❌ A abstração geralmente ajuda a simplificar e usar menos blocos, não mais." },
      D: { text: "Desenhar personagens abstratos.", feedback: "🤔 A arte pode ser abstrata, mas o conceito aqui é sobre simplificar problemas e ideias." }
    },
    correctAnswer: 'B'
  },
  {
    question: "19. Qual bloco você usaria para fazer um sprite 'conversar' com o usuário e esperar por uma resposta?",
    options: {
      A: { text: "O bloco 'diga [ ] por 2 segs'.", feedback: "🤔 Esse bloco mostra um balão de fala, mas não para pra ouvir o que o usuário tem a dizer." },
      B: { text: "O bloco 'pense [ ]'.", feedback: "🤔 O balão de pensamento também não espera por uma resposta. É só para mostrar o que o sprite está 'pensando'." },
      C: { text: "O bloco 'pergunte [Qual o seu nome?] e espere'.", feedback: "✔️ Perfeito! Este bloco faz a pergunta e guarda a resposta do usuário na variável 'resposta' para você usar no seu código." },
      D: { text: "O bloco 'toque o som'.", feedback: "❌ O som é para áudio, não para interação com texto escrito." }
    },
    correctAnswer: 'C'
  },
  {
    question: "20. Qual o objetivo de usar programação e IA para resolver problemas?",
    options: {
      A: { text: "Provar que você é mais inteligente que o computador.", feedback: "🤔 É uma parceria! Usamos a velocidade do computador para nos ajudar a sermos ainda mais inteligentes e criativos." },
      B: { text: "Substituir completamente o pensamento humano.", feedback: "❌ De jeito nenhum! O objetivo é criar ferramentas que ampliem nossa própria inteligência, não que a substituam." },
      C: { text: "Automatizar tarefas e analisar dados para encontrar soluções criativas.", feedback: "✔️ Exatamente! É sobre usar a tecnologia como uma ferramenta poderosa para nos ajudar a resolver desafios complexos." },
      D: { text: "Criar programas que nunca cometem erros.", feedback: "🤔 Esse é um ideal quase impossível. Uma parte importante da programação é saber como encontrar e consertar os erros!" }
    },
    correctAnswer: 'C'
  }
];
