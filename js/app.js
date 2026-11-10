/**
 * Aplicação Principal - Vestibulando ETEC
 * Controlador de Interface, Navegação, Quiz Engine e Gráficos de Evolução.
 */

// Estado da Aplicação
const AppState = {
  currentTab: "quiz",
  quizMode: "study", // "study" (feedback imediato) ou "exam" (simulado cronometrado)
  questions: [],
  currentIndex: 0,
  userAnswers: {}, // { [questionId]: optionId }
  answeredStatus: {}, // { [questionId]: boolean }
  examStartTime: null,
  timerInterval: null,
  secondsElapsed: 0,
  chartInstance: null
};

// Sintetizador de Som com Web Audio API (100% offline, sem arquivos externos)
const SoundEffects = {
  play(type) {
    const profile = StorageService.getProfile();
    if (!profile.soundEnabled) return;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      if (type === "correct") {
        // Acorde agradável em tom maior (Do - Mi - Sol)
        const notes = [523.25, 659.25, 783.99];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
          gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.08);
          osc.stop(ctx.currentTime + idx * 0.08 + 0.35);
        });
      } else if (type === "wrong") {
        // Tom mais grave e suave de erro
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === "complete") {
        // Fanfarra de conclusão
        [440, 554.37, 659.25, 880].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.12);
          gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.12);
          osc.stop(ctx.currentTime + idx * 0.12 + 0.4);
        });
      }
    } catch (e) {
      // Ignora silenciosamente se o navegador restringir áudio
    }
  }
};

// ==========================================
// INICIALIZAÇÃO E NAVEGAÇÃO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Inicializar dados e tela
  initApp();
  setupEventListeners();
  loadQuickQuiz();
});

function initApp() {
  updateStreakUI();
  updateProfileUI();
  lucide.createIcons();
}

function switchTab(tabId) {
  AppState.currentTab = tabId;

  // Atualizar botões da barra de navegação
  document.querySelectorAll(".nav-tab-btn").forEach(btn => {
    const isTarget = btn.dataset.tab === tabId;
    btn.classList.toggle("active-tab", isTarget);
    btn.classList.toggle("text-indigo-600", isTarget);
    btn.classList.toggle("border-indigo-600", isTarget);
    btn.classList.toggle("text-slate-600", !isTarget);
  });

  // Alternar visualização das seções
  document.querySelectorAll(".tab-content").forEach(section => {
    section.classList.add("hidden");
  });

  const activeSection = document.getElementById(`tab-${tabId}`);
  if (activeSection) {
    activeSection.classList.remove("hidden");
  }

  // Ações específicas de cada aba
  if (tabId === "analytics") {
    renderAnalyticsDashboard();
  } else if (tabId === "notebook") {
    renderErrorNotebook();
  } else if (tabId === "settings") {
    loadSettingsUI();
  }

  lucide.createIcons();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateStreakUI() {
  const stats = StorageService.getStats();
  const streakEl = document.getElementById("header-streak-count");
  if (streakEl) streakEl.textContent = stats.streak || 1;
}

function updateProfileUI() {
  const profile = StorageService.getProfile();
  const greetingEl = document.getElementById("user-greeting");
  if (greetingEl) greetingEl.textContent = profile.name || "Sobrinha";
}

// ==========================================
// MOTOR DE TESTE & QUIZ (Gemini Notebook Style)
// ==========================================
function startQuizSession(questions, mode = "study") {
  if (!questions || questions.length === 0) {
    alert("Nenhuma questão encontrada para este filtro.");
    return;
  }

  AppState.questions = questions;
  AppState.currentIndex = 0;
  AppState.userAnswers = {};
  AppState.answeredStatus = {};
  AppState.quizMode = mode;
  AppState.secondsElapsed = 0;

  // Iniciar timer se for simulado
  clearInterval(AppState.timerInterval);
  if (mode === "exam") {
    AppState.examStartTime = Date.now();
    AppState.timerInterval = setInterval(() => {
      AppState.secondsElapsed++;
      updateTimerUI();
    }, 1000);
    document.getElementById("quiz-timer-container")?.classList.remove("hidden");
  } else {
    document.getElementById("quiz-timer-container")?.classList.add("hidden");
  }

  switchTab("quiz");
  renderQuestion();
  renderQuestionNavMatrix();
}

function loadQuickQuiz() {
  // Carrega teste inicial combinando questões oficiais do banco
  const questions = getQuestionsByFilter({ count: 6 });
  startQuizSession(questions, "study");
}

function renderQuestion() {
  const q = AppState.questions[AppState.currentIndex];
  if (!q) return;

  const total = AppState.questions.length;
  const currentNum = AppState.currentIndex + 1;

  // Metadados
  document.getElementById("quiz-progress-text").textContent = `Questão ${currentNum} de ${total}`;
  document.getElementById("quiz-progress-bar").style.width = `${(currentNum / total) * 100}%`;
  
  const tagEl = document.getElementById("quiz-subject-tag");
  tagEl.textContent = q.subjectLabel || "Geral";
  tagEl.className = `px-3 py-1 text-xs font-semibold rounded-full ${getSubjectBadgeColor(q.subject)}`;

  document.getElementById("quiz-topic-text").textContent = q.topic || "";

  // Contexto e Enunciado
  const contextEl = document.getElementById("quiz-context-text");
  if (q.context) {
    contextEl.textContent = q.context;
    contextEl.parentElement.classList.remove("hidden");
  } else {
    contextEl.parentElement.classList.add("hidden");
  }

  document.getElementById("quiz-question-text").textContent = q.question;

  // Renderizar Alternativas
  const optionsContainer = document.getElementById("quiz-options-container");
  optionsContainer.innerHTML = "";

  const isAnswered = Boolean(AppState.answeredStatus[q.id]);
  const userAnswer = AppState.userAnswers[q.id];

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = `w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3 relative ${getOptionStyle(q, opt.id, isAnswered, userAnswer)}`;
    btn.disabled = isAnswered && AppState.quizMode === "study";
    
    btn.innerHTML = `
      <span class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 ${getOptionLetterStyle(q, opt.id, isAnswered, userAnswer)}">
        ${opt.id}
      </span>
      <span class="text-slate-800 text-sm md:text-base pt-1 font-normal leading-relaxed flex-1">${opt.text}</span>
      ${getOptionIcon(q, opt.id, isAnswered, userAnswer)}
    `;

    btn.addEventListener("click", () => handleOptionSelect(q, opt.id));
    optionsContainer.appendChild(btn);
  });

  // Card Didático NotebookLM (Explicação e Análise)
  const explanationCard = document.getElementById("quiz-notebook-explanation");
  if (isAnswered && AppState.quizMode === "study") {
    explanationCard.classList.remove("hidden");
    document.getElementById("explanation-correct-text").textContent = q.explanation || "Sem explicação cadastrada.";
    
    // Análise das alternativas erradas (NotebookLM feature)
    const distractorsBox = document.getElementById("explanation-distractors-box");
    if (q.wrongAnalysis && Object.keys(q.wrongAnalysis).length > 0) {
      distractorsBox.parentElement.classList.remove("hidden");
      distractorsBox.innerHTML = Object.entries(q.wrongAnalysis)
        .map(([key, reason]) => `<div class="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200"><strong class="text-slate-700">Alternativa ${key}:</strong> ${reason}</div>`)
        .join("");
    } else {
      distractorsBox.parentElement.classList.add("hidden");
    }

    // Dica de Ouro
    const tipBox = document.getElementById("explanation-tip-box");
    if (q.studyTip) {
      tipBox.parentElement.classList.remove("hidden");
      tipBox.textContent = q.studyTip;
    } else {
      tipBox.parentElement.classList.add("hidden");
    }
  } else {
    explanationCard.classList.add("hidden");
  }

  // Botões de navegação
  document.getElementById("quiz-prev-btn").disabled = AppState.currentIndex === 0;
  
  const isLast = AppState.currentIndex === total - 1;
  const nextBtn = document.getElementById("quiz-next-btn");
  if (isLast) {
    nextBtn.innerHTML = `Finalizar Teste <i data-lucide="check-circle" class="w-4 h-4 ml-1"></i>`;
  } else {
    nextBtn.innerHTML = `Próxima <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>`;
  }

  renderQuestionNavMatrix();
  lucide.createIcons();
}

function handleOptionSelect(question, optionId) {
  AppState.userAnswers[question.id] = optionId;
  AppState.answeredStatus[question.id] = true;

  const isCorrect = optionId === question.correctAnswer;

  if (AppState.quizMode === "study") {
    // Efeito sonoro
    SoundEffects.play(isCorrect ? "correct" : "wrong");

    // Gravar no histórico e caderno de erros
    StorageService.recordQuestionResult(question, optionId, isCorrect);
    updateStreakUI();
  }

  renderQuestion();
}

function getOptionStyle(question, optionId, isAnswered, userAnswer) {
  if (!isAnswered) {
    if (userAnswer === optionId) {
      return "border-indigo-600 bg-indigo-50 shadow-sm";
    }
    return "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50";
  }

  // Já respondida no modo Estudo:
  if (AppState.quizMode === "study") {
    if (optionId === question.correctAnswer) {
      return "border-emerald-500 bg-emerald-50 text-emerald-900";
    }
    if (userAnswer === optionId && optionId !== question.correctAnswer) {
      return "border-rose-500 bg-rose-50 text-rose-900";
    }
    return "border-slate-200 bg-white opacity-60";
  }

  // Modo Simulado Cronometrado
  if (userAnswer === optionId) {
    return "border-indigo-600 bg-indigo-50 font-medium";
  }
  return "border-slate-200 bg-white";
}

function getOptionLetterStyle(question, optionId, isAnswered, userAnswer) {
  if (!isAnswered) {
    if (userAnswer === optionId) {
      return "bg-indigo-600 text-white";
    }
    return "bg-slate-100 text-slate-700";
  }

  if (AppState.quizMode === "study") {
    if (optionId === question.correctAnswer) {
      return "bg-emerald-600 text-white";
    }
    if (userAnswer === optionId && optionId !== question.correctAnswer) {
      return "bg-rose-600 text-white";
    }
    return "bg-slate-100 text-slate-400";
  }

  if (userAnswer === optionId) {
    return "bg-indigo-600 text-white";
  }
  return "bg-slate-100 text-slate-700";
}

function getOptionIcon(question, optionId, isAnswered, userAnswer) {
  if (!isAnswered || AppState.quizMode !== "study") return "";
  if (optionId === question.correctAnswer) {
    return `<span class="text-emerald-600 shrink-0 font-bold text-xs bg-emerald-100 px-2 py-1 rounded">Correta ✓</span>`;
  }
  if (userAnswer === optionId && optionId !== question.correctAnswer) {
    return `<span class="text-rose-600 shrink-0 font-bold text-xs bg-rose-100 px-2 py-1 rounded">Sua Escolha ✗</span>`;
  }
  return "";
}

function getSubjectBadgeColor(subject) {
  switch (subject) {
    case "portugues": return "bg-blue-100 text-blue-700 border border-blue-200";
    case "matematica": return "bg-amber-100 text-amber-700 border border-amber-200";
    case "natureza": return "bg-emerald-100 text-emerald-700 border border-emerald-200";
    case "humanas": return "bg-purple-100 text-purple-700 border border-purple-200";
    default: return "bg-indigo-100 text-indigo-700 border border-indigo-200";
  }
}

function renderQuestionNavMatrix() {
  const container = document.getElementById("quiz-nav-matrix");
  if (!container) return;
  container.innerHTML = "";

  AppState.questions.forEach((q, idx) => {
    const isCurrent = idx === AppState.currentIndex;
    const isAnswered = Boolean(AppState.answeredStatus[q.id]);
    const isCorrect = AppState.userAnswers[q.id] === q.correctAnswer;

    const dot = document.createElement("button");
    dot.className = `w-8 h-8 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${
      isCurrent ? "ring-2 ring-indigo-600 ring-offset-2 " : ""
    }${
      !isAnswered
        ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
        : AppState.quizMode === "study"
        ? isCorrect
          ? "bg-emerald-500 text-white"
          : "bg-rose-500 text-white"
        : "bg-indigo-600 text-white"
    }`;
    dot.textContent = idx + 1;
    dot.addEventListener("click", () => {
      AppState.currentIndex = idx;
      renderQuestion();
    });
    container.appendChild(dot);
  });
}

function nextQuestion() {
  const total = AppState.questions.length;
  if (AppState.currentIndex < total - 1) {
    AppState.currentIndex++;
    renderQuestion();
  } else {
    finishQuizSession();
  }
}

function prevQuestion() {
  if (AppState.currentIndex > 0) {
    AppState.currentIndex--;
    renderQuestion();
  }
}

function updateTimerUI() {
  const timerEl = document.getElementById("quiz-timer-display");
  if (!timerEl) return;
  const mins = Math.floor(AppState.secondsElapsed / 60);
  const secs = AppState.secondsElapsed % 60;
  timerEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function finishQuizSession() {
  clearInterval(AppState.timerInterval);

  let correctCount = 0;
  AppState.questions.forEach(q => {
    const isCorrect = AppState.userAnswers[q.id] === q.correctAnswer;
    if (isCorrect) correctCount++;

    // Se estava em modo simulado cronometrado, registra os resultados agora
    if (AppState.quizMode === "exam") {
      StorageService.recordQuestionResult(q, AppState.userAnswers[q.id], isCorrect);
    }
  });

  const total = AppState.questions.length;
  const scorePercent = total > 0 ? (correctCount / total) * 100 : 0;

  // Salvar no histórico
  const savedRecord = StorageService.saveCompletedTest({
    title: AppState.quizMode === "exam" ? "Simulado Oficial ETEC" : "Sessão de Estudos",
    questions: AppState.questions,
    userAnswers: AppState.userAnswers,
    scorePercent: scorePercent,
    timeSpentSeconds: AppState.secondsElapsed
  });

  // Tocar som e confete se nota boa!
  if (scorePercent >= 70) {
    SoundEffects.play("complete");
    triggerConfetti();
  }

  // Abrir Modal de Resultado
  showTestResultModal(savedRecord, correctCount, total, scorePercent);
}

function showTestResultModal(testRecord, correct, total, percent) {
  document.getElementById("modal-result-score").textContent = `${Math.round(percent)}%`;
  document.getElementById("modal-result-stats").textContent = `${correct} de ${total} questões acertadas`;
  
  let msg = "Continue praticando! Cada erro é uma oportunidade de aprendizado.";
  if (percent >= 90) msg = "Sensacional! Desempenho digno das primeiras colocações na ETEC! 🌟";
  else if (percent >= 75) msg = "Excelente resultado! Você está muito bem preparada! 🚀";
  else if (percent >= 50) msg = "Bom caminho! Revise os erros no Caderno de Erros para subir ainda mais.";

  document.getElementById("modal-result-feedback").textContent = msg;
  document.getElementById("result-modal").classList.remove("hidden");
}

function closeResultModal() {
  document.getElementById("result-modal").classList.add("hidden");
  switchTab("analytics");
}

function triggerConfetti() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
}

// ==========================================
// GERADOR DE QUESTÕES COM IA (GEMINI)
// ==========================================
async function handleGenerateAiQuestions() {
  const subject = document.getElementById("gen-subject-select").value;
  const topic = document.getElementById("gen-topic-input").value;
  const notesText = document.getElementById("gen-notes-input").value;
  const difficulty = document.getElementById("gen-difficulty-select").value;
  const count = parseInt(document.getElementById("gen-count-select").value, 10) || 5;

  if (!GeminiService.hasApiKey()) {
    openApiKeyModal();
    return;
  }

  const btn = document.getElementById("btn-run-generate");
  const originalHtml = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i> Gerando questões no estilo NotebookLM...`;
  lucide.createIcons();

  try {
    const generated = await GeminiService.generateQuestions({
      subject,
      topic,
      notesText,
      difficulty,
      count
    });

    // Salvar as questões no banco local
    StorageService.saveAiQuestions(generated);

    // Iniciar sessão de estudos com as novas questões geradas!
    startQuizSession(generated, "study");
    alert(`Sucesso! ${generated.length} novas questões foram criadas pelo Gemini e já estão prontas para você resolver.`);
  } catch (err) {
    alert(`Erro ao gerar questões: ${err.message}\nVerifique sua chave de API nas configurações.`);
  } finally {
    btn.disabled = false;
    btn.innerHTML = originalHtml;
    lucide.createIcons();
  }
}

// ==========================================
// CADERNO DE ERROS (REVISÃO INTELIGENTE)
// ==========================================
function renderErrorNotebook() {
  const container = document.getElementById("error-notebook-list");
  const filterSub = document.getElementById("error-subject-filter")?.value || "all";
  let items = StorageService.getErrorNotebook();

  if (filterSub !== "all") {
    items = items.filter(it => it.question.subject === filterSub);
  }

  const unresolvedCount = items.filter(it => !it.resolved).length;
  document.getElementById("error-count-badge").textContent = `${unresolvedCount} pendentes`;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
        <div class="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
          ✨
        </div>
        <h3 class="text-lg font-bold text-slate-800">Seu Caderno de Erros está vazio!</h3>
        <p class="text-slate-500 text-sm max-w-md mx-auto mt-2">
          À medida que você fizer testes e simulados, qualquer questão que você errar virá automaticamente para cá para você refazer e memorizar.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(item => {
    const q = item.question;
    const isResolved = item.resolved;
    return `
      <div class="bg-white rounded-2xl border ${isResolved ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200'} p-6 transition-all hover:shadow-md">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 text-xs font-semibold rounded-full ${getSubjectBadgeColor(q.subject)}">${q.subjectLabel}</span>
            <span class="text-xs text-slate-400 font-medium">${q.topic || ''}</span>
          </div>
          <div class="flex items-center gap-2">
            ${isResolved 
              ? `<span class="text-xs bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">✓ Dominada</span>` 
              : `<span class="text-xs bg-rose-100 text-rose-700 font-bold px-2 py-0.5 rounded-full">Errou ${item.wrongCount || 1}x</span>`}
          </div>
        </div>

        <p class="text-slate-800 font-medium text-sm md:text-base mb-4 leading-relaxed">${q.question}</p>

        <div class="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs md:text-sm text-slate-700 space-y-2 mb-4">
          <div><strong class="text-emerald-700 font-bold">Resposta Correta (${q.correctAnswer}):</strong> ${q.explanation || ''}</div>
          ${q.studyTip ? `<div class="text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200">💡 <strong>Dica da ETEC:</strong> ${q.studyTip}</div>` : ''}
        </div>

        <div class="flex items-center justify-end gap-3 pt-2">
          <button onclick="retrySingleQuestion('${q.id}')" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors">
            <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Refazer Questão
          </button>
          <button onclick="removeQuestionFromNotebook('${q.id}')" class="px-3 py-2 text-slate-400 hover:text-rose-600 text-xs font-medium transition-colors">
            Remover
          </button>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

function retrySingleQuestion(questionId) {
  const notebook = StorageService.getErrorNotebook();
  const found = notebook.find(it => it.question.id === questionId);
  if (found) {
    startQuizSession([found.question], "study");
  }
}

function removeQuestionFromNotebook(questionId) {
  if (confirm("Deseja remover esta questão do caderno de erros?")) {
    StorageService.removeFromErrorNotebook(questionId);
    renderErrorNotebook();
  }
}

// ==========================================
// PAINEL DE DESEMPENHO E EVOLUÇÃO
// ==========================================
function renderAnalyticsDashboard() {
  const stats = StorageService.getStats();
  const history = StorageService.getTestHistory();
  const badges = StorageService.getAchievements();

  // Cards Principais
  document.getElementById("stat-total-answered").textContent = stats.totalAnswered || 0;
  
  const percentGlobal = stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;
  document.getElementById("stat-accuracy-rate").textContent = `${percentGlobal}%`;
  document.getElementById("stat-total-tests").textContent = stats.totalTests || 0;
  document.getElementById("stat-streak-days").textContent = stats.streak || 1;

  // Barras por Matéria
  renderSubjectProgressBar("portugues", stats.bySubject.portugues);
  renderSubjectProgressBar("matematica", stats.bySubject.matematica);
  renderSubjectProgressBar("natureza", stats.bySubject.natureza);
  renderSubjectProgressBar("humanas", stats.bySubject.humanas);

  // Gráfico de Evolução Temporal
  renderEvolutionChart(history);

  // Lista de Simulados Recentes
  renderRecentTestsList(history);

  // Medalhas / Conquistas
  renderBadgesGrid(badges);

  lucide.createIcons();
}

function renderSubjectProgressBar(key, data) {
  const total = data.answered || 0;
  const correct = data.correct || 0;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

  const barEl = document.getElementById(`sub-bar-${key}`);
  const pctEl = document.getElementById(`sub-pct-${key}`);
  const countEl = document.getElementById(`sub-count-${key}`);

  if (barEl) barEl.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (countEl) countEl.textContent = `${correct}/${total} acertos`;
}

function renderEvolutionChart(history) {
  const ctx = document.getElementById("evolution-chart")?.getContext("2d");
  if (!ctx) return;

  if (AppState.chartInstance) {
    AppState.chartInstance.destroy();
  }

  // Ordenar cronologicamente (do mais antigo ao mais novo)
  const sorted = [...history].reverse().slice(-12);

  const labels = sorted.map((h, i) => `Simulado ${i + 1}`);
  const dataPoints = sorted.map(h => h.scorePercent);

  // Se não houver dados, exibe dados modelo
  const displayLabels = labels.length > 0 ? labels : ["Início"];
  const displayData = dataPoints.length > 0 ? dataPoints : [0];

  AppState.chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: displayLabels,
      datasets: [
        {
          label: "Aproveitamento (%)",
          data: displayData,
          borderColor: "#4f46e5",
          backgroundColor: "rgba(79, 70, 229, 0.08)",
          fill: true,
          tension: 0.35,
          borderWidth: 3,
          pointBackgroundColor: "#4f46e5",
          pointRadius: 5,
          pointHoverRadius: 7
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          min: 0,
          max: 100,
          ticks: {
            callback: value => `${value}%`
          },
          grid: {
            color: "#f1f5f9"
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: context => `Nota: ${context.parsed.y}%`
          }
        }
      }
    }
  });
}

function renderRecentTestsList(history) {
  const listEl = document.getElementById("recent-tests-list");
  if (!listEl) return;

  if (history.length === 0) {
    listEl.innerHTML = `<div class="p-6 text-center text-slate-400 text-sm">Nenhum simulado finalizado ainda. Faça seu primeiro teste!</div>`;
    return;
  }

  listEl.innerHTML = history.slice(0, 5).map(h => `
    <div class="p-4 border-b border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">
      <div>
        <h4 class="font-bold text-slate-800 text-sm">${h.title}</h4>
        <span class="text-xs text-slate-400">${h.formattedDate} • ${h.totalQuestions} questões</span>
      </div>
      <div class="text-right">
        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold ${
          h.scorePercent >= 75 ? 'bg-emerald-100 text-emerald-700' : h.scorePercent >= 50 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
        }">
          ${h.scorePercent}%
        </span>
        <div class="text-[11px] text-slate-400 mt-0.5">${h.correctCount}/${h.totalQuestions} acertos</div>
      </div>
    </div>
  `).join("");
}

function renderBadgesGrid(badges) {
  const container = document.getElementById("badges-grid");
  if (!container) return;

  container.innerHTML = badges.map(b => `
    <div class="p-4 rounded-2xl border ${b.unlocked ? 'border-amber-200 bg-amber-50/30' : 'border-slate-200 bg-slate-50 opacity-50'} text-center transition-all">
      <div class="text-3xl mb-2">${b.icon}</div>
      <div class="font-bold text-xs text-slate-800">${b.title}</div>
      <div class="text-[11px] text-slate-500 mt-1 leading-snug">${b.desc}</div>
    </div>
  `).join("");
}

// Compartilhar WhatsApp
function shareProgressWhatsApp() {
  const message = StorageService.generateWhatsAppReport();
  const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ==========================================
// CONFIGURAÇÕES E MODAIS
// ==========================================
function loadSettingsUI() {
  const keyInput = document.getElementById("setting-api-key");
  if (keyInput) keyInput.value = GeminiService.getApiKey();

  const profile = StorageService.getProfile();
  const nameInput = document.getElementById("setting-name");
  if (nameInput) nameInput.value = profile.name || "Lorena";

  const soundCheckbox = document.getElementById("setting-sound");
  if (soundCheckbox) soundCheckbox.checked = Boolean(profile.soundEnabled);
}

function saveSettingsForm() {
  const keyInput = document.getElementById("setting-api-key");
  if (keyInput) GeminiService.setApiKey(keyInput.value);

  const profile = StorageService.getProfile();
  profile.name = document.getElementById("setting-name")?.value || "Sobrinha";
  profile.soundEnabled = document.getElementById("setting-sound")?.checked ?? true;
  StorageService.saveProfile(profile);

  updateProfileUI();
  alert("Configurações salvas com sucesso!");
}

function openApiKeyModal() {
  document.getElementById("api-key-modal").classList.remove("hidden");
}

function closeApiKeyModal() {
  document.getElementById("api-key-modal").classList.add("hidden");
}

function saveApiKeyFromModal() {
  const val = document.getElementById("modal-api-key-input")?.value;
  if (val) {
    GeminiService.setApiKey(val);
    closeApiKeyModal();
    alert("Chave Gemini salva com sucesso! Agora você pode gerar questões ilimitadas com IA.");
  }
}

function downloadBackup() {
  const data = StorageService.exportAllData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `vestibulando_etec_backup_${new Date().toISOString().split("T")[0]}.json`;
  a.click();
}

function uploadBackupFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      StorageService.importData(parsed);
      alert("Dados restaurados com sucesso!");
      location.reload();
    } catch (err) {
      alert("Arquivo de backup inválido: " + err.message);
    }
  };
  reader.readAsText(file);
}

// ==========================================
// CONFIGURAÇÃO DOS EVENT LISTENERS
// ==========================================
function setupEventListeners() {
  // Navegação por abas
  document.querySelectorAll(".nav-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });

  // Botões de navegação no Quiz
  document.getElementById("quiz-prev-btn")?.addEventListener("click", prevQuestion);
  document.getElementById("quiz-next-btn")?.addEventListener("click", nextQuestion);

  // Iniciar novo simulado pelo menu
  document.getElementById("btn-start-full-exam")?.addEventListener("click", () => {
    const questions = getQuestionsByFilter({ count: 15 });
    startQuizSession(questions, "exam");
  });

  document.getElementById("btn-start-study-mode")?.addEventListener("click", () => {
    const questions = getQuestionsByFilter({ count: 8 });
    startQuizSession(questions, "study");
  });

  // Filtro de matérias no quiz
  document.getElementById("quiz-filter-subject")?.addEventListener("change", (e) => {
    const questions = getQuestionsByFilter({ subject: e.target.value, count: 8 });
    startQuizSession(questions, AppState.quizMode);
  });

  // Gerador IA
  document.getElementById("btn-run-generate")?.addEventListener("click", handleGenerateAiQuestions);

  // Filtro de erros
  document.getElementById("error-subject-filter")?.addEventListener("change", renderErrorNotebook);

  // WhatsApp Share
  document.getElementById("btn-share-whatsapp")?.addEventListener("click", shareProgressWhatsApp);

  // Modal Fechamento
  document.getElementById("btn-close-result-modal")?.addEventListener("click", closeResultModal);
}
