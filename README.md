# 🎓 Vestibulando ETEC - Guia de Testes & Gerador IA

Aplicativo web interativo desenvolvido especialmente para preparação no **Vestibulinho ETEC (Centro Paula Souza)**, replicando a funcionalidade de **Testes e Guia de Estudos do Google NotebookLM (Gemini Notebook)**.

Totalmente pronto para hospedagem gratuita no **GitHub Pages**, responsivo para celular (PWA) e computador, com acompanhamento de evolução, caderno de erros inteligente e gerador de questões inéditas via IA.

---

## ✨ Principais Funcionalidades

### 1. 📝 Modo Praticar & Teste (Inspirado no Gemini Notebook)
- **Modo Estudo (Feedback Imediato):** Ao assinalar a alternativa, o aluno recebe feedback na hora com:
  - 🎯 **Explicação da Resposta Certa:** Justificativa didática passo a passo.
  - 🔍 **Análise dos Distratores:** Por que cada uma das outras alternativas está incorreta (recurso idêntico ao NotebookLM).
  - 💡 **Dica de Ouro da ETEC:** Dica de memorização e conceitos mais cobrados na banca.
- **Modo Simulado Cronometrado:** Simula a prova real com cronômetro, navegação livre entre questões e relatório final de desempenho com confetes comemorativos!

### 2. 💡 Gerador de Questões com Inteligência Artificial (Google Gemini)
- Gera questões inéditas e contextualizadas no padrão oficial da ETEC (9º ano).
- Escolha a disciplina (*Português, Matemática, Ciências da Natureza, Ciências Humanas ou Multidisciplinar*).
- Escolha o tópico específico (ex: *"Áreas e Perímetros"*, *"Era Vargas"*, *"Ecologia e Cadeias Alimentares"*).
- **Função NotebookLM:** Cole o resumo da aula ou texto do livro para a IA gerar perguntas diretamente sobre o que ela acabou de ler!
- Funciona com a **chave gratuita do Google Gemini API** (salva com segurança no navegador do aluno).

### 3. 📕 Caderno de Erros Inteligente
- O método de estudo mais comprovado para aprovação: qualquer questão que ela errar é catalogada automaticamente.
- Ela pode filtrar por matéria, rever onde errou e clicar em **"Refazer Questão"** até dominar o conteúdo.

### 4. 📊 Painel de Desempenho & Evolução
- **Gráfico de Linha Temporal:** Exibe visualmente a subida das notas a cada simulado.
- **Taxa de Domínio por Área:** Barras de progresso com porcentagem de acertos em Língua Portuguesa, Matemática, Ciências da Natureza e Ciências Humanas.
- **Sistema de Ofensiva (Streak):** Contador de dias seguidos estudando para manter a disciplina em alta.
- **Mural de Conquistas:** Medalhas desbloqueadas automaticamente conforme ela atinge metas.
- **Compartilhamento no WhatsApp:** Botão de 1 clique que gera um resumo formatado para ela mandar para o tio ou pais comemorarem a evolução!

---

## 🚀 Como Publicar no GitHub Pages (Passo a Passo Rápido)

O projeto é 100% estático (HTML, CSS e JavaScript), o que significa que o **GitHub hospeda gratuitamente com HTTPS e velocidade máxima**.

### Método 1: Pelo Terminal / Linha de Comando (Recomendado)

1. Abra o terminal na pasta deste projeto:
   ```bash
   git init
   git add .
   git commit -m "Publicar Vestibulando ETEC"
   git branch -M main
   ```

2. Crie um novo repositório no seu GitHub (ex: `vestibulando-etec`) e vincule:
   ```bash
   git remote add origin https://github.com/SEU-USUARIO/vestibulando-etec.git
   git push -u origin main
   ```

3. No site do GitHub, vá no seu repositório:
   - Clique em **Settings** (Configurações) > **Pages** (no menu lateral esquerdo).
   - Em **Branch**, selecione `main` e a pasta `/(root)`.
   - Clique em **Save**.
   - Em cerca de 1 minuto, o link estará no ar: `https://SEU-USUARIO.github.io/vestibulando-etec/`.

---

### Método 2: Diretamente pelo Navegador (Sem usar terminal)

1. Acesse [github.com/new](https://github.com/new) e crie um repositório com o nome que desejar (ex: `vestibulando-etec`), marcando como **Public**.
2. Clique no link **"uploading an existing file"**.
3. Arraste todos os arquivos da pasta para a página do GitHub:
   - `index.html`
   - `manifest.json`
   - Pasta `css/`
   - Pasta `js/`
4. Clique no botão verde **Commit changes**.
5. Vá em **Settings** > **Pages**, selecione a branch `main` e clique em **Save**. Pronto!

---

## 📱 Como a sua Sobrinha pode Instalar no Celular (Como App)

O site possui tecnologia PWA (Progressive Web App):
- **No Android (Google Chrome):** Ao abrir o link, basta tocar nos 3 pontinhos no canto superior e escolher **"Adicionar à tela inicial"** ou **"Instalar aplicativo"**.
- **No iPhone (Safari):** Abra o link, toque no ícone de compartilhar (quadrado com seta para cima) e selecione **"Adicionar à Tela de Início"**.
- O ícone com o capelo 🎓 aparecerá junto com os outros aplicativos do celular dela!

---

## 🔑 Como Obter a Chave Gratuita da API do Gemini (Opcional)

O aplicativo já vem com um **banco pré-carregado de questões reais da ETEC** que funciona 100% offline e sem precisar de nenhuma chave.

Caso queira ativar a geração de questões infinitas com IA:
1. Acesse o [Google AI Studio](https://aistudio.google.com/app/apikey) com qualquer conta Google.
2. Clique no botão **"Create API Key"** (ou "Get API key").
3. Copie a chave (ela começa com `AIzaSy...`).
4. No aplicativo, abra a aba **Configurações** (ou clique no botão de gerar questões), cole a chave e salve.

---

## 💾 Armazenamento e Privacidade
- Todos os dados, histórico de simulados e caderno de erros ficam gravados diretamente no armazenamento local (`localStorage`) do dispositivo da sua sobrinha.
- Nenhum dado pessoal é enviado para servidores externos.
- Há botões para **Baixar Backup (.json)** e **Restaurar Backup** na aba de configurações.
