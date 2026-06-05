/* ============================================================
   ForçaAgro – script.js
   Quiz interativo + navegação mobile
   ============================================================ */

/* ---------- Navegação mobile ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

/* Fecha menu ao clicar num link */
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ============================================================
   QUIZ
   ============================================================ */

const perguntas = [
  {
    texto: "O que é agricultura sustentável?",
    opcoes: [
      "Um modelo que prioriza apenas o aumento da produtividade a qualquer custo",
      "Uma forma de produzir alimentos que equilibra necessidades econômicas, sociais e ambientais",
      "A prática de cultivar somente plantas nativas, sem qualquer tecnologia",
      "Um sistema agrícola exclusivo de grandes propriedades rurais"
    ],
    correta: 1
  },
  {
    texto: "Qual das técnicas abaixo é mais eficiente para economizar água na irrigação?",
    opcoes: [
      "Irrigação por inundação de todo o campo",
      "Irrigação apenas nas horas de maior calor do dia",
      "Irrigação por gotejamento localizado junto às raízes das plantas",
      "Uso de mangueiras com jato forte e contínuo"
    ],
    correta: 2
  },
  {
    texto: "Para que serve a rotação de culturas?",
    opcoes: [
      "Aumentar o uso de agrotóxicos para maior proteção",
      "Cultivar a mesma planta durante todos os anos para maior eficiência",
      "Quebrar ciclos de pragas e doenças e melhorar a fertilidade do solo",
      "Reduzir a quantidade de chuva necessária para a produção"
    ],
    correta: 2
  },
  {
    texto: "O que é o plantio direto?",
    opcoes: [
      "Plantar sementes diretamente de helicóptero sobre o campo",
      "Uma técnica que dispensa o preparo do solo com aração, mantendo a cobertura morta",
      "O cultivo de plantas sem uso de qualquer adubo",
      "A prática de irrigar logo após o plantio das sementes"
    ],
    correta: 1
  },
  {
    texto: "Qual é um dos principais benefícios da compostagem para a agricultura?",
    opcoes: [
      "Eliminar todos os microrganismos do solo",
      "Aumentar a acidez do solo para favorecer certas plantas",
      "Transformar resíduos orgânicos em adubo natural, enriquecendo o solo",
      "Substituir completamente a necessidade de irrigação"
    ],
    correta: 2
  },
  {
    texto: "O que significa ILPF na agricultura brasileira?",
    opcoes: [
      "Irrigação Livre Por Fontes",
      "Instituto de Lavoura e Pecuária Familiar",
      "Integração Lavoura-Pecuária-Floresta",
      "Insumos Locais Para Fazendas"
    ],
    correta: 2
  },
  {
    texto: "Qual prática contribui diretamente para a conservação do solo e prevenção da erosão?",
    opcoes: [
      "Retirar toda a vegetação nativa ao redor das lavouras",
      "Construir terraços e manter cobertura vegetal no solo",
      "Usar maquinários pesados com frequência para revolver o solo",
      "Irrigar o solo em excesso durante todo o dia"
    ],
    correta: 1
  },
  {
    texto: "Como a biodiversidade beneficia a agricultura sustentável?",
    opcoes: [
      "Ela não tem nenhuma influência sobre a produção agrícola",
      "Reduz a necessidade de água nas lavouras de forma direta",
      "Polinizadores, predadores naturais de pragas e microrganismos do solo aumentam a produtividade de forma natural",
      "A biodiversidade dificulta o trabalho dos agricultores"
    ],
    correta: 2
  },
  {
    texto: "De que forma os agricultores podem reduzir o desperdício de alimentos na propriedade?",
    opcoes: [
      "Colhendo os alimentos antes do amadurecimento e jogando fora o excesso",
      "Usando embalagens plásticas não recicláveis para conservação",
      "Aproveitando resíduos para compostagem, melhorando colheita e armazenamento e diversificando a produção",
      "Plantando apenas uma espécie para simplificar a logística"
    ],
    correta: 2
  },
  {
    texto: "Por que o uso de energia solar nas propriedades rurais é considerado uma prática sustentável?",
    opcoes: [
      "Porque a energia solar polui tanto quanto as fontes tradicionais",
      "Porque reduz a dependência de fontes não renováveis, diminui custos e emite menos gases de efeito estufa",
      "Porque a energia solar funciona apenas em grandes latifúndios",
      "Porque elimina completamente a necessidade de mão de obra no campo"
    ],
    correta: 1
  }
];

/* ----- Estado do quiz ----- */
let indicePergunta = 0;
let acertos        = 0;
let respondida     = false;

/* ----- Elementos ----- */
const quizScreen     = document.getElementById('quizScreen');
const resultScreen   = document.getElementById('resultScreen');
const progressFill   = document.getElementById('progressFill');
const questionCounter= document.getElementById('questionCounter');
const scoreDisplay   = document.getElementById('scoreDisplay');
const questionText   = document.getElementById('questionText');
const quizOptions    = document.getElementById('quizOptions');
const quizFeedback   = document.getElementById('quizFeedback');
const nextBtn        = document.getElementById('nextBtn');
const restartBtn     = document.getElementById('restartBtn');

const resultEmoji    = document.getElementById('resultEmoji');
const resultTitle    = document.getElementById('resultTitle');
const resultDesc     = document.getElementById('resultDesc');
const finalScore     = document.getElementById('finalScore');
const resultBarFill  = document.getElementById('resultBarFill');

/* ----- Inicializar / Reiniciar ----- */
function iniciarQuiz() {
  indicePergunta = 0;
  acertos        = 0;
  respondida     = false;

  quizScreen.style.display   = 'block';
  resultScreen.style.display = 'none';

  renderizarPergunta();
}

/* ----- Renderizar pergunta atual ----- */
function renderizarPergunta() {
  respondida = false;
  const pergunta = perguntas[indicePergunta];
  const total    = perguntas.length;

  /* Progresso */
  const pct = Math.round(((indicePergunta) / total) * 100);
  progressFill.style.width = Math.max(pct, 8) + '%';

  /* Contadores */
  questionCounter.textContent = `Pergunta ${indicePergunta + 1} de ${total}`;
  scoreDisplay.textContent    = `✅ ${acertos} acerto${acertos !== 1 ? 's' : ''}`;

  /* Texto */
  questionText.textContent = pergunta.texto;

  /* Feedback limpo */
  quizFeedback.textContent  = '';
  quizFeedback.className    = 'quiz-feedback';

  /* Botão próxima */
  nextBtn.style.display = 'none';

  /* Opções */
  const letras = ['A', 'B', 'C', 'D'];
  quizOptions.innerHTML = '';

  pergunta.opcoes.forEach((opcao, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="opt-letter">${letras[idx]}</span> ${opcao}`;
    btn.addEventListener('click', () => responder(idx, btn));
    quizOptions.appendChild(btn);
  });
}

/* ----- Processar resposta ----- */
function responder(indice, btnClicado) {
  if (respondida) return;
  respondida = true;

  const pergunta = perguntas[indicePergunta];
  const correta  = pergunta.correta;

  /* Desabilitar todos os botões */
  const botoes = quizOptions.querySelectorAll('.option-btn');
  botoes.forEach(b => b.disabled = true);

  if (indice === correta) {
    acertos++;
    btnClicado.classList.add('correct');
    quizFeedback.textContent = '✅ Resposta correta! Muito bem!';
    quizFeedback.className   = 'quiz-feedback correct';
  } else {
    btnClicado.classList.add('incorrect');
    botoes[correta].classList.add('correct');
    quizFeedback.textContent = `❌ Incorreto. A resposta certa era a opção ${['A','B','C','D'][correta]}.`;
    quizFeedback.className   = 'quiz-feedback incorrect';
  }

  /* Atualizar placar */
  scoreDisplay.textContent = `✅ ${acertos} acerto${acertos !== 1 ? 's' : ''}`;

  /* Exibir botão próxima / resultado */
  nextBtn.style.display = 'inline-block';
  if (indicePergunta === perguntas.length - 1) {
    nextBtn.textContent = 'Ver resultado 🏆';
  } else {
    nextBtn.textContent = 'Próxima →';
  }
}

/* ----- Avançar pergunta ----- */
nextBtn.addEventListener('click', () => {
  indicePergunta++;
  if (indicePergunta < perguntas.length) {
    renderizarPergunta();
  } else {
    mostrarResultado();
  }
});

/* ----- Tela de resultado ----- */
function mostrarResultado() {
  quizScreen.style.display   = 'none';
  resultScreen.style.display = 'block';

  const pct = Math.round((acertos / perguntas.length) * 100);

  finalScore.textContent = acertos;

  /* Barra animada */
  setTimeout(() => { resultBarFill.style.width = pct + '%'; }, 100);

  /* Feedback personalizado */
  let emoji, titulo, descricao;

  if (acertos === 10) {
    emoji    = '🏆';
    titulo   = 'Parabéns, mestre da sustentabilidade!';
    descricao= 'Você acertou todas as questões! Seu conhecimento sobre agricultura sustentável é exemplar. Continue espalhando essa consciência!';
  } else if (acertos >= 8) {
    emoji    = '🌟';
    titulo   = 'Excelente desempenho!';
    descricao= 'Você mostrou um ótimo domínio do tema. Pequenos detalhes ainda podem ser aperfeiçoados, mas você já está no caminho certo!';
  } else if (acertos >= 6) {
    titulo   = 'Bom trabalho!';
    emoji    = '🌱';
    descricao= 'Você tem uma base sólida sobre agricultura sustentável. Explore mais sobre as práticas que você ainda não conhece bem e volte para superar essa pontuação!';
  } else if (acertos >= 4) {
    emoji    = '📚';
    titulo   = 'Você está aprendendo!';
    descricao= 'Há bastante espaço para crescer. Releia as seções sobre boas práticas e tente o quiz novamente — você vai se surpreender com a evolução!';
  } else {
    emoji    = '🌾';
    titulo   = 'Todo começo é válido!';
    descricao= 'A jornada pelo conhecimento sustentável está apenas começando. Explore o conteúdo do site, especialmente as boas práticas, e tente o quiz de novo!';
  }

  resultEmoji.textContent = emoji;
  resultTitle.textContent = titulo;
  resultDesc.textContent  = descricao;
}

/* ----- Reiniciar ----- */
restartBtn.addEventListener('click', () => {
  resultBarFill.style.width = '0%';
  iniciarQuiz();
  /* Rola suavemente para o quiz */
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
});

/* ----- Iniciar ao carregar ----- */
iniciarQuiz();
