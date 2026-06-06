/* ═══════════════════════════════════════════════
   script.js
   Tema: Otimização do Uso de Solo e Recursos
   Responsabilidades:
     1. Gerar folhas animadas no fundo
     2. Gerar círculos decorativos do hero
     3. Revelar elementos no scroll (IntersectionObserver)
     4. Lógica completa do quiz interativo
   ═══════════════════════════════════════════════ */

// ──────────────────────────────────────────────
// 1. FOLHAS ANIMADAS (fundo decorativo)
// ──────────────────────────────────────────────
function criarFolhas() {
  var container = document.getElementById('leavesBg');
  if (!container) return;

  var cores = ['#52b788', '#2d6a4f', '#8b5e3c', '#c9a84c', '#40916c', '#74c69d'];
  var totalFolhas = 24;

  for (var i = 0; i < totalFolhas; i++) {
    var folha = document.createElement('div');
    folha.className = 'leaf';

    var tamanho = Math.random() * 20 + 8;
    var duracaoAnimacao = Math.random() * 20 + 14;
    var atrasoAnimacao  = Math.random() * 22;
    var posicaoEsquerda = Math.random() * 100;
    var cor = cores[Math.floor(Math.random() * cores.length)];

    folha.style.left              = posicaoEsquerda + '%';
    folha.style.width             = tamanho + 'px';
    folha.style.height            = tamanho + 'px';
    folha.style.background        = cor;
    folha.style.animationDuration = duracaoAnimacao + 's';
    folha.style.animationDelay    = atrasoAnimacao + 's';

    container.appendChild(folha);
  }
}

// ──────────────────────────────────────────────
// 2. CÍRCULOS DECORATIVOS DO HERO
// ──────────────────────────────────────────────
function criarCirculosHero() {
  var container = document.getElementById('heroCircles');
  if (!container) return;

  var tamanhos = [280, 480, 680, 920];

  tamanhos.forEach(function (tamanho, indice) {
    var circulo = document.createElement('span');
    circulo.style.width            = tamanho + 'px';
    circulo.style.height           = tamanho + 'px';
    circulo.style.animationDelay   = (indice * 1.6) + 's';
    container.appendChild(circulo);
  });
}

// ──────────────────────────────────────────────
// 3. REVELAR ELEMENTOS NO SCROLL
// ──────────────────────────────────────────────
function iniciarRevealScroll() {
  var elementos = document.querySelectorAll('.reveal');

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.13 });

  elementos.forEach(function (el) {
    observador.observe(el);
  });
}

// ──────────────────────────────────────────────
// 4. QUIZ INTERATIVO
// ──────────────────────────────────────────────
var perguntas = [
  {
    pergunta: 'Quanto tempo a natureza leva para formar apenas 1 cm de solo fértil?',
    opcoes: ['10 anos', '100 anos', '500 anos', '1 000 anos'],
    correta: 2,
    feedback: 'O solo demora cerca de 500 anos para formar apenas 1 cm de camada fértil. ' +
              'Por isso, protegê-lo é uma das prioridades da agricultura sustentável.'
  },
  {
    pergunta: 'Qual técnica agrícola consiste em semear sem revolver o solo?',
    opcoes: ['Aração profunda', 'Plantio direto', 'Monocultura intensiva', 'Queimada controlada'],
    correta: 1,
    feedback: 'O plantio direto preserva a estrutura do solo, retém umidade e reduz ' +
              'a erosão causada pela chuva e pelo vento.'
  },
  {
    pergunta: 'A irrigação por gotejamento pode reduzir o uso de água em até:',
    opcoes: ['10%', '30%', '45%', '60%'],
    correta: 3,
    feedback: 'O gotejamento aplica água diretamente na raiz, reduzindo o desperdício ' +
              'em até 60% comparado à irrigação por inundação.'
  },
  {
    pergunta: 'O que é adubação verde?',
    opcoes: [
      'Usar tintas verdes nas plantações',
      'Plantar espécies que enriquecem o solo com nutrientes',
      'Irrigar com água tratada de cor verde',
      'Cobrir o solo com lona plástica verde'
    ],
    correta: 1,
    feedback: 'A adubação verde usa plantas como crotalária e feijão-guandu para ' +
              'fixar nitrogênio no solo, substituindo parte dos fertilizantes minerais.'
  },
  {
    pergunta: 'Segundo a FAO (2015), qual percentual dos solos do mundo está degradado?',
    opcoes: ['5%', '15%', '33%', '50%'],
    correta: 2,
    feedback: 'A FAO estimou que 33% dos solos globais estão degradados — um alerta ' +
              'urgente que reforça a necessidade de práticas agrícolas sustentáveis.'
  },
  {
    pergunta: 'Para que serve a agricultura de precisão?',
    opcoes: [
      'Plantar qualquer cultura sem precisar de solo',
      'Aplicar insumos exatamente onde e na quantidade necessária',
      'Eliminar completamente o trabalho humano no campo',
      'Cultivar plantas em ambientes totalmente fechados'
    ],
    correta: 1,
    feedback: 'A agricultura de precisão usa drones, sensores e inteligência artificial ' +
              'para otimizar o uso de insumos, reduzindo custos e impacto ambiental.'
  }
];

// Estado do quiz
var perguntaAtual = 0;
var pontuacao     = 0;
var respondeu     = false;

// Referências aos elementos do DOM
var elNumPergunta  = document.getElementById('questionNum');
var elTextPergunta = document.getElementById('questionText');
var elOpcoes       = document.getElementById('optionsList');
var elFeedback     = document.getElementById('feedbackBox');
var elPontuacao    = document.getElementById('scoreTag');
var elBtnProxima   = document.getElementById('btnNext');
var elAreaPergunta = document.getElementById('questionArea');
var elResultado    = document.getElementById('resultScreen');
var elBarraProgresso = document.getElementById('progressBar');

// Carrega a pergunta atual na tela
function carregarPergunta() {
  respondeu = false;

  var dados = perguntas[perguntaAtual];

  // Atualiza barra de progresso
  var progresso = (perguntaAtual / perguntas.length) * 100;
  elBarraProgresso.style.width = progresso + '%';

  // Atualiza número e texto da pergunta
  elNumPergunta.textContent  = 'Pergunta ' + (perguntaAtual + 1) + ' de ' + perguntas.length;
  elTextPergunta.textContent = dados.pergunta;

  // Limpa e recria opções
  elOpcoes.innerHTML = '';
  dados.opcoes.forEach(function (textoOpcao, indice) {
    var botao = document.createElement('button');
    botao.className   = 'quiz-option';
    botao.textContent = textoOpcao;
    botao.addEventListener('click', function () {
      verificarResposta(indice);
    });
    elOpcoes.appendChild(botao);
  });

  // Limpa feedback
  elFeedback.className   = 'quiz-feedback';
  elFeedback.textContent = '';

  // Esconde botão Próxima
  elBtnProxima.className = 'btn-next';

  // Atualiza placar
  elPontuacao.textContent = 'Acertos: ' + pontuacao;
}

// Verifica a opção selecionada
function verificarResposta(indiceSelecionado) {
  if (respondeu) return;
  respondeu = true;

  var dados  = perguntas[perguntaAtual];
  var botoes = elOpcoes.querySelectorAll('.quiz-option');

  // Desabilita todos e destaca resposta correta
  botoes.forEach(function (btn, i) {
    btn.disabled = true;
    if (i === dados.correta) {
      btn.classList.add('correta');
    }
  });

  if (indiceSelecionado === dados.correta) {
    // Acertou
    pontuacao++;
    elFeedback.className   = 'quiz-feedback mostrar ok';
    elFeedback.textContent = '✅ ' + dados.feedback;
  } else {
    // Errou
    botoes[indiceSelecionado].classList.add('errada');
    elFeedback.className   = 'quiz-feedback mostrar erro';
    elFeedback.textContent = '❌ Não foi desta vez! ' + dados.feedback;
  }

  // Atualiza placar e exibe botão Próxima
  elPontuacao.textContent = 'Acertos: ' + pontuacao;
  elBtnProxima.className  = 'btn-next mostrar';
}

// Avança para a próxima pergunta ou exibe resultado
function avancar() {
  perguntaAtual++;
  if (perguntaAtual < perguntas.length) {
    carregarPergunta();
  } else {
    exibirResultado();
  }
}

// Exibe a tela de resultado final
function exibirResultado() {
  elBarraProgresso.style.width = '100%';
  elAreaPergunta.style.display = 'none';
  elResultado.className        = 'quiz-result mostrar';

  var elEmoji = document.getElementById('resultEmoji');
  var elNota  = document.getElementById('resultScore');
  var elMsg   = document.getElementById('resultMsg');

  elNota.textContent = pontuacao + ' / ' + perguntas.length;

  var emoji, mensagem;

  if (pontuacao === perguntas.length) {
    emoji     = '🏆';
    mensagem  = 'Parabéns! Pontuação perfeita! Você domina os conceitos de ' +
                'otimização do solo e recursos naturais. Continue assim!';
  } else if (pontuacao >= 4) {
    emoji     = '🌿';
    mensagem  = 'Muito bem! Você tem um ótimo conhecimento sobre agricultura sustentável. ' +
                'Revise os pontos que errou e continue aprendendo!';
  } else if (pontuacao >= 2) {
    emoji     = '🌱';
    mensagem  = 'Bom início! Ainda há muito a explorar sobre práticas sustentáveis. ' +
                'Que tal reler o conteúdo acima e tentar novamente?';
  } else {
    emoji     = '🪴';
    mensagem  = 'Não desanime! A sustentabilidade é um aprendizado contínuo. ' +
                'Leia o conteúdo com calma e tente de novo!';
  }

  elEmoji.textContent = emoji;
  elMsg.textContent   = mensagem;
}

// Reinicia o quiz do zero
function reiniciarQuiz() {
  perguntaAtual            = 0;
  pontuacao                = 0;
  elAreaPergunta.style.display = '';
  elResultado.className    = 'quiz-result';
  carregarPergunta();
}

// ──────────────────────────────────────────────
// EVENTOS
// ──────────────────────────────────────────────
elBtnProxima.addEventListener('click', avancar);
document.getElementById('btnRestart').addEventListener('click', reiniciarQuiz);

// ──────────────────────────────────────────────
// INICIALIZAÇÃO (após o DOM estar carregado)
// ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  criarFolhas();
  criarCirculosHero();
  iniciarRevealScroll();
  carregarPergunta();
});
