# RV FITNESS - Aplicativo de Treino, Check-in e Metas (PWA Mobile)

Este é um projeto completo em **React + TypeScript + Vite + Express + Tailwind CSS**, configurado como **Progressive Web App (PWA)** para poder ser instalado como **aplicativo nativo no Android e iPhone (iOS)**.

---

## 📱 COMO INSTALAR O APLICATIVO NO CELULAR (ANDROID E IPHONE)

O projeto possui suporte a **PWA (Progressive Web App)** nativo com manifesto e ícone do app.

### 🤖 No Android (Google Chrome)
1. Acesse o site do seu projeto no navegador Chrome do seu celular.
2. O aplicativo exibirá um botão ou banner **"Instalar RV FITNESS"**.
3. Se não aparecer automaticamente: toque nos **3 pontinhos (⋮)** no canto superior direito do Chrome.
4. Selecione **"Instalar aplicativo"** ou **"Adicionar à Tela inicial"**.
5. O ícone da **RV FITNESS** aparecerá na sua tela inicial funcionando em tela cheia como um app nativo!

### 🍎 No iPhone / iPad (Safari)
1. Acesse o site do projeto pelo navegador **Safari**.
2. Toque no ícone de **Compartilhar** 📤 (o quadrado com uma seta para cima na barra inferior do Safari).
3. Role as opções para baixo e toque em **"Adicionar à Tela de Início"** (Add to Home Screen).
4. Toque em **"Adicionar"** no canto superior direito.
5. Pronto! O app estará instalado no seu iPhone com o ícone oficial da RV FITNESS.

---

## 🐙 COMO CRIAR E SUBIR O REPOSITÓRIO NO GITHUB

### Opção A: Pelo menu do Google AI Studio (Mais Fácil)
1. No canto superior do ambiente AI Studio, clique no menu de exportação ou engrenagem ⚙️.
2. Selecione **"Export to GitHub"** (Exportar para o GitHub) ou **"Download ZIP"**.
3. Siga o assistente na tela para conectar sua conta do GitHub e criar o repositório em 1 clique!

---

### Opção B: Pelo seu computador (Terminal / Git)
Se você baixou os arquivos no seu computador, abra a pasta no terminal e siga estes comandos:

```bash
# 1. Inicialize o repositório local
git init

# 2. Adicione todos os arquivos
git add .

# 3. Crie o primeiro commit
git commit -m "feat: versão oficial RV FITNESS com suporte PWA"

# 4. Crie um novo repositório no seu perfil do GitHub (https://github.com/new)
# E conecte com os comandos do GitHub:
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/rv-fitness.git
git push -u origin main
```

---

## 🌐 COMO PUBLICAR ONLINE GRATUITAMENTE (Vercel / Netlify)

Para conseguir acessar do celular e instalar o app, basta publicar seu repositório no **Vercel** ou **Netlify**:

### Publicando na Vercel (Recomendado):
1. Acesse [vercel.com](https://vercel.com) e faça login com sua conta do GitHub.
2. Clique em **"Add New Project"** > Selecione o repositório **rv-fitness**.
3. Clique em **"Deploy"**.
4. Em menos de 1 minuto você terá um link HTTPS público (exemplo: `https://rv-fitness.vercel.app`).
5. Abra esse link no seu celular Android ou iPhone e instale o aplicativo!

---

## 💻 COMO RODAR NO VS CODE LOCALMENTE

### 1️⃣ Requisitos Prévios
Você precisa ter o **Node.js** instalado. Baixe a versão LTS em: [nodejs.org](https://nodejs.org/).

### 2️⃣ Passo a Passo
1. Abra a pasta no **VS Code**.
2. Abra o terminal integrado (`Ctrl + '`).
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesse no navegador: **`http://localhost:3000`**

---

## 🛠️ COMANDOS DO PROJETO

- `npm run dev` — Inicia o servidor local de desenvolvimento na porta 3000.
- `npm run build` — Compila o projeto em arquivos otimizados na pasta `dist/`.
- `npm run lint` — Executa a validação de tipos do TypeScript.
