/**
 * Serviço de Armazenamento e Métricas de Evolução
 * Salva no localStorage: histórico de simulados, estatísticas por disciplina,
 * caderno de erros e conquistas.
 */

const STORAGE_KEYS = {
  STATS: "etec_user_stats",
  HISTORY: "etec_test_history",
  ERROR_NOTEBOOK: "etec_error_notebook",
  SAVED_QUESTIONS: "etec_saved_questions",
  USER_PROFILE: "etec_user_profile",
  ACHIEVEMENTS: "etec_achievements"
};

const StorageService = {
  // Inicialização e Perfil
  getProfile() {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (raw) {
      try { return JSON.parse(raw); } catch (e) {}
    }
    return {
      name: "Lorena",
      courseGoal: "Ensino Médio com Técnico - ETEC",
      soundEnabled: true
    };
  },

  saveProfile(profile) {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  },

  // Estatísticas Gerais
  getStats() {
    const defaultStats = {
      totalAnswered: 0,
      totalCorrect: 0,
      totalTests: 0,
      totalTimeSeconds: 0,
      streak: 1,
      lastStudyDate: new Date().toISOString().split("T")[0],
      bySubject: {
        portugues: { answered: 0, correct: 0 },
        matematica: { answered: 0, correct: 0 },
        natureza: { answered: 0, correct: 0 },
        humanas: { answered: 0, correct: 0 }
      }
    };

    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    if (!raw) return defaultStats;
    try {
      const parsed = JSON.parse(raw);
      // Garantir compatibilidade de estrutura
      return {
        ...defaultStats,
        ...parsed,
        bySubject: { ...defaultStats.bySubject, ...(parsed.bySubject || {}) }
      };
    } catch (e) {
      return defaultStats;
    }
  },

  saveStats(stats) {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  },

  // Atualiza Streak (Dias seguidos estudando)
  updateStreak() {
    const stats = this.getStats();
    const today = new Date().toISOString().split("T")[0];
    
    if (stats.lastStudyDate) {
      const lastDate = new Date(stats.lastStudyDate);
      const currentDate = new Date(today);
      const diffTime = currentDate - lastDate;
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        // Dia consecutivo: aumenta a ofensiva
        stats.streak = (stats.streak || 0) + 1;
      } else if (diffDays > 1) {
        // Quebrou a sequência
        stats.streak = 1;
      }
    } else {
      stats.streak = 1;
    }

    stats.lastStudyDate = today;
    this.saveStats(stats);
    return stats.streak;
  },

  // Registrar resultado de uma questão respondida
  recordQuestionResult(question, selectedOptionId, isCorrect) {
    const stats = this.getStats();
    stats.totalAnswered += 1;
    if (isCorrect) stats.totalCorrect += 1;

    // Estatísticas por matéria
    const sub = question.subject;
    if (sub && stats.bySubject[sub]) {
      stats.bySubject[sub].answered += 1;
      if (isCorrect) stats.bySubject[sub].correct += 1;
    }

    this.saveStats(stats);
    this.updateStreak();
    this.checkAchievements();

    // Atualiza Caderno de Erros
    if (!isCorrect) {
      this.addToErrorNotebook(question, selectedOptionId);
    } else {
      // Se acertou uma questão que estava no caderno de erros, marca como dominada
      this.markResolvedInErrorNotebook(question.id);
    }
  },

  // Salvar Simulado Concluído
  saveCompletedTest({
    title,
    questions,
    userAnswers,
    scorePercent,
    timeSpentSeconds
  }) {
    const stats = this.getStats();
    stats.totalTests = (stats.totalTests || 0) + 1;
    stats.totalTimeSeconds = (stats.totalTimeSeconds || 0) + (timeSpentSeconds || 0);
    this.saveStats(stats);

    const history = this.getTestHistory();
    const testRecord = {
      id: "test_" + Date.now(),
      date: new Date().toISOString(),
      formattedDate: new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(new Date()),
      title: title || "Simulado ETEC",
      totalQuestions: questions.length,
      correctCount: questions.filter(q => userAnswers[q.id] === q.correctAnswer).length,
      scorePercent: Math.round(scorePercent),
      timeSpentSeconds: timeSpentSeconds || 0,
      questionsSummary: questions.map(q => ({
        id: q.id,
        subject: q.subject,
        userAnswer: userAnswers[q.id] || null,
        correctAnswer: q.correctAnswer,
        isCorrect: userAnswers[q.id] === q.correctAnswer
      }))
    };

    history.unshift(testRecord);
    // Guarda os últimos 50 simulados
    if (history.length > 50) history.pop();
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));

    this.checkAchievements();
    return testRecord;
  },

  getTestHistory() {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (!raw) return [];
    try { return JSON.parse(raw); } catch (e) { return []; }
  },

  // ==========================================
  // CADERNO DE ERROS (Super Trunfo de Aprovação)
  // ==========================================
  getErrorNotebook() {
    const raw = localStorage.getItem(STORAGE_KEYS.ERROR_NOTEBOOK);
    if (!raw) return [];
    try { return JSON.parse(raw); } catch (e) { return []; }
  },

  saveErrorNotebook(items) {
    localStorage.setItem(STORAGE_KEYS.ERROR_NOTEBOOK, JSON.stringify(items));
  },

  addToErrorNotebook(question, userChoice) {
    const list = this.getErrorNotebook();
    const existingIndex = list.findIndex(item => item.question.id === question.id);
    
    if (existingIndex >= 0) {
      list[existingIndex].wrongCount = (list[existingIndex].wrongCount || 1) + 1;
      list[existingIndex].lastFailedAt = new Date().toISOString();
      list[existingIndex].resolved = false;
      list[existingIndex].lastUserChoice = userChoice;
    } else {
      list.unshift({
        id: "err_" + question.id,
        question: question,
        wrongCount: 1,
        resolved: false,
        lastUserChoice: userChoice,
        addedAt: new Date().toISOString()
      });
    }

    this.saveErrorNotebook(list);
  },

  markResolvedInErrorNotebook(questionId) {
    const list = this.getErrorNotebook();
    const item = list.find(it => it.question.id === questionId);
    if (item) {
      item.resolved = true;
      item.resolvedAt = new Date().toISOString();
      this.saveErrorNotebook(list);
    }
  },

  removeFromErrorNotebook(questionId) {
    let list = this.getErrorNotebook();
    list = list.filter(it => it.question.id !== questionId);
    this.saveErrorNotebook(list);
  },

  // ==========================================
  // QUESTÕES GERADAS PELA IA SALVAS
  // ==========================================
  getSavedAiQuestions() {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_QUESTIONS);
    if (!raw) return [];
    try { return JSON.parse(raw); } catch (e) { return []; }
  },

  saveAiQuestions(newQuestions) {
    const current = this.getSavedAiQuestions();
    const merged = [...newQuestions, ...current];
    // Evita duplicatas por ID
    const unique = [];
    const seen = new Set();
    for (const q of merged) {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        unique.push(q);
      }
    }
    localStorage.setItem(STORAGE_KEYS.SAVED_QUESTIONS, JSON.stringify(unique.slice(0, 300)));
  },

  // ==========================================
  // CONQUISTAS E GAMIFICAÇÃO
  // ==========================================
  getAchievements() {
    const defaultBadges = [
      { id: "first_question", title: "Primeiro Passo", desc: "Respondeu à primeira questão", icon: "🌱", unlocked: false },
      { id: "streak_3", title: "Foco Total", desc: "Manteve 3 dias seguidos de estudo", icon: "🔥", unlocked: false },
      { id: "score_100", title: "Gabaritou!", desc: "Tirou 100% de acertos em um simulado", icon: "🏆", unlocked: false },
      { id: "mat_master", title: "Mente Lógica", desc: "Respondeu 5 questões de Matemática com sucesso", icon: "📐", unlocked: false },
      { id: "pt_master", title: "Gênio dos Textos", desc: "Respondeu 5 questões de Português com sucesso", icon: "📖", unlocked: false },
      { id: "sci_master", title: "Cientista ETEC", desc: "Respondeu 5 questões de Ciências da Natureza", icon: "🔬", unlocked: false },
      { id: "simulados_5", title: "Maratonista", desc: "Concluiu 5 simulados completos", icon: "⚡", unlocked: false }
    ];

    const raw = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
    if (!raw) return defaultBadges;
    try {
      const stored = JSON.parse(raw);
      return defaultBadges.map(b => {
        const found = stored.find(s => s.id === b.id);
        return found ? { ...b, unlocked: found.unlocked } : b;
      });
    } catch (e) {
      return defaultBadges;
    }
  },

  saveAchievements(badges) {
    localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(badges));
  },

  checkAchievements() {
    const stats = this.getStats();
    const history = this.getTestHistory();
    const badges = this.getAchievements();
    let hasChanges = false;

    badges.forEach(b => {
      if (b.unlocked) return;

      if (b.id === "first_question" && stats.totalAnswered >= 1) {
        b.unlocked = true;
        hasChanges = true;
      }
      if (b.id === "streak_3" && stats.streak >= 3) {
        b.unlocked = true;
        hasChanges = true;
      }
      if (b.id === "score_100" && history.some(h => h.scorePercent === 100)) {
        b.unlocked = true;
        hasChanges = true;
      }
      if (b.id === "mat_master" && stats.bySubject.matematica.correct >= 5) {
        b.unlocked = true;
        hasChanges = true;
      }
      if (b.id === "pt_master" && stats.bySubject.portugues.correct >= 5) {
        b.unlocked = true;
        hasChanges = true;
      }
      if (b.id === "sci_master" && stats.bySubject.natureza.correct >= 5) {
        b.unlocked = true;
        hasChanges = true;
      }
      if (b.id === "simulados_5" && stats.totalTests >= 5) {
        b.unlocked = true;
        hasChanges = true;
      }
    });

    if (hasChanges) {
      this.saveAchievements(badges);
    }
    return badges;
  },

  // ==========================================
  // BACKUP E RESTAURAÇÃO
  // ==========================================
  exportAllData() {
    return {
      profile: this.getProfile(),
      stats: this.getStats(),
      history: this.getTestHistory(),
      errorNotebook: this.getErrorNotebook(),
      savedQuestions: this.getSavedAiQuestions(),
      achievements: this.getAchievements(),
      exportedAt: new Date().toISOString()
    };
  },

  importData(jsonData) {
    if (!jsonData || typeof jsonData !== "object") {
      throw new Error("Arquivo de dados inválido.");
    }
    if (jsonData.profile) localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(jsonData.profile));
    if (jsonData.stats) localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(jsonData.stats));
    if (jsonData.history) localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(jsonData.history));
    if (jsonData.errorNotebook) localStorage.setItem(STORAGE_KEYS.ERROR_NOTEBOOK, JSON.stringify(jsonData.errorNotebook));
    if (jsonData.savedQuestions) localStorage.setItem(STORAGE_KEYS.SAVED_QUESTIONS, JSON.stringify(jsonData.savedQuestions));
    if (jsonData.achievements) localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(jsonData.achievements));
    return true;
  },

  // Gerador de mensagem formatada para WhatsApp
  generateWhatsAppReport() {
    const stats = this.getStats();
    const profile = this.getProfile();
    const percent = stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;
    const errorsCount = this.getErrorNotebook().filter(e => !e.resolved).length;

    return `🎯 *Evolução no Vestibulinho ETEC - ${profile.name}*\n` +
      `🔥 *Ofensiva:* ${stats.streak} dias seguidos\n` +
      `📝 *Total de Questões:* ${stats.totalAnswered} resolvidas\n` +
      `✅ *Taxa de Acertos:* ${percent}%\n` +
      `📊 *Simulados Concluídos:* ${stats.totalTests}\n` +
      `📕 *Caderno de Erros:* ${errorsCount} questões para revisar\n\n` +
      `_Desempenho por Área:_\n` +
      `• Português: ${stats.bySubject.portugues.correct}/${stats.bySubject.portugues.answered}\n` +
      `• Matemática: ${stats.bySubject.matematica.correct}/${stats.bySubject.matematica.answered}\n` +
      `• Ciências da Natureza: ${stats.bySubject.natureza.correct}/${stats.bySubject.natureza.answered}\n` +
      `• Ciências Humanas: ${stats.bySubject.humanas.correct}/${stats.bySubject.humanas.answered}\n\n` +
      `Rumo à aprovação na ETEC! 🚀`;
  }
};
