/**
 * Serviço de Integração com o Google Gemini API
 * Replicando a experiência do Gemini Notebook (NotebookLM) para o Vestibulinho ETEC.
 */

const GeminiService = {
  // Salva a chave de forma segura no localStorage do navegador do usuário
  getApiKey() {
    return localStorage.getItem("etec_gemini_api_key") || "";
  },

  setApiKey(key) {
    if (!key) {
      localStorage.removeItem("etec_gemini_api_key");
    } else {
      localStorage.setItem("etec_gemini_api_key", key.trim());
    }
  },

  hasApiKey() {
    return Boolean(this.getApiKey());
  },

  /**
   * Gera questões inéditas no padrão Vestibulinho ETEC usando o Gemini
   */
  async generateQuestions({
    subject = "multidisciplinar",
    topic = "",
    notesText = "",
    difficulty = "media",
    count = 5
  }) {
    const apiKey = this.getApiKey();
    if (!apiKey) {
      throw new Error("Chave da API Gemini não configurada. Por favor, adicione sua chave nas Configurações.");
    }

    const subjectMap = {
      portugues: "Língua Portuguesa (Interpretação de textos, figuras de linguagem, concordância, coesão, gramática aplicada)",
      matematica: "Matemática (Porcentagem, razão e proporção, regra de três, geometria plana, equações, raciocínio lógico)",
      natureza: "Ciências da Natureza (Biologia, Física e Química básicas do 9º ano: ecologia, corpo humano, matéria e energia)",
      humanas: "Ciências Humanas (História do Brasil e Geral, Geografia física e urbana, cidadania e atualidades)",
      multidisciplinar: "Prova Geral Vestibulinho ETEC (Questões interdisciplinares equilibradas entre todas as áreas)"
    };

    const targetSubject = subjectMap[subject] || subjectMap.multidisciplinar;

    const systemPrompt = `Você é um professor especialista na banca examinadora do VESTIBULINHO ETEC (Centro Paula Souza - SP), voltado para estudantes que concluíram o 9º ano do Ensino Fundamental.
Sua missão é criar questões de alta qualidade, contextualizadas e educativas, inspiradas no estilo do Google NotebookLM (Gemini Notebook).

DIRETRIZES ESSENCIAIS DO VESTIBULINHO ETEC:
1. Nível de escolaridade: 9º ano do Ensino Fundamental (candidatos de 14 a 16 anos).
2. Linguagem clara, contextualizada, conectada a situações cotidianas, notícias, ciência, cidadania ou sustentabilidade.
3. Exatamente 5 alternativas identificadas pelas letras A, B, C, D e E.
4. Apenas UMA alternativa correta.
5. Os distratores (opções incorretas) devem ser plausíveis, baseados em erros conceituais comuns ou armadilhas ('pegadinhas') que os alunos cometem.
6. Forneça uma explicação detalhada e pedagógica de cada alternativa e uma dica de memorização para o dia da prova.

RETORNE APENAS UM JSON VÁLIDO obedecendo rigorosamente à seguinte estrutura:
{
  "questions": [
    {
      "id": "gen_1",
      "subject": "${subject}",
      "subjectLabel": "${subject === 'multidisciplinar' ? 'Interdisciplinar' : targetSubject.split(' (')[0]}",
      "topic": "Tópico específico abordado",
      "difficulty": "${difficulty}",
      "context": "Texto base, situação-problema ou fragmento motivador (1 a 3 parágrafos envolventes)",
      "question": "Enunciado da pergunta",
      "options": [
        { "id": "A", "text": "Texto da alternativa A" },
        { "id": "B", "text": "Texto da alternativa B" },
        { "id": "C", "text": "Texto da alternativa C" },
        { "id": "D", "text": "Texto da alternativa D" },
        { "id": "E", "text": "Texto da alternativa E" }
      ],
      "correctAnswer": "A",
      "explanation": "Explicação completa e didática de por que a resposta correta é a verdadeira",
      "wrongAnalysis": {
        "B": "Por que a alternativa B está incorreta",
        "C": "Por que a alternativa C está incorreta",
        "D": "Por que a alternativa D está incorreta",
        "E": "Por que a alternativa E está incorreta"
      },
      "studyTip": "Dica prática de fixação no estilo caderno de estudos (dica de ouro para a prova)"
    }
  ]
}`;

    let userInstruction = `Gere exatamente ${count} questões com nível de dificuldade '${difficulty}' para a área: ${targetSubject}.\n`;

    if (topic && topic.trim()) {
      userInstruction += `Foco principal no tema: "${topic.trim()}".\n`;
    }

    if (notesText && notesText.trim()) {
      userInstruction += `\nUTILIZE COMO FONTE BASE O SEGUINTE MATERIAL DE ESTUDO ENVIADO PELO ALUNO (assim como no Gemini Notebook):\n"""\n${notesText.trim()}\n"""\nCrie questões que testem a compreensão profunda desse texto base.`;
    }

    // Tentar modelos recomendados: gemini-2.5-flash e fallback
    const modelsToTry = ["gemini-2.5-flash", "gemini-1.5-flash"];
    let lastError = null;

    for (const model of modelsToTry) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              contents: [
                {
                  role: "user",
                  parts: [
                    { text: systemPrompt },
                    { text: userInstruction }
                  ]
                }
              ],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.7,
                topP: 0.95
              }
            })
          }
        );

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          const errMsg = errData.error?.message || `Erro HTTP ${response.status}`;
          throw new Error(`[${model}] ${errMsg}`);
        }

        const data = await response.json();
        const candidate = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!candidate) {
          throw new Error("Resposta da IA vazia.");
        }

        const parsed = JSON.parse(candidate);
        if (!parsed.questions || !Array.isArray(parsed.questions)) {
          throw new Error("Formato JSON de questões inválido retornado pela IA.");
        }

        // Garantir IDs únicos
        const timestamp = Date.now();
        return parsed.questions.map((q, idx) => ({
          ...q,
          id: `ai_${timestamp}_${idx}`,
          isAiGenerated: true
        }));
      } catch (err) {
        lastError = err;
        console.warn(`Tentativa com ${model} falhou:`, err.message);
        // Tenta o próximo modelo
      }
    }

    throw lastError || new Error("Falha ao comunicar com o serviço Gemini.");
  }
};
