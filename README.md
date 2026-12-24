# Vibe Code Editor

A browser-based AI code editor with an integrated coding assistant powered by CodeLlama through Ollama.

## Demo

**YouTube:** [Watch Project Demo](https://youtu.be/gWq9nNvf7fk?si=9GLYd6RkrLNh1fM2)

## Features

- AI-powered coding assistant
- Code review, fixing and optimization
- Multiple project templates
- Interactive code editor with live preview
- GitHub and Google authentication
- Local AI support using Ollama and CodeLlama

## Tech Stack

Next.js · React · TypeScript · Tailwind CSS · MongoDB · Prisma · Auth.js · Ollama · CodeLlama · Docker

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/alamtaufeeq854/vibe-code-editor.git
cd vibe-code-editor
```

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="your-mongodb-connection-string"
AUTH_SECRET="your-auth-secret"

AUTH_GITHUB_ID="your-github-client-id"
AUTH_GITHUB_SECRET="your-github-client-secret"

AUTH_GOOGLE_ID="your-google-client-id"
AUTH_GOOGLE_SECRET="your-google-client-secret"
```

Add your own MongoDB and OAuth credentials.

### Run Locally

```bash
npm run dev
```

Open http://localhost:3000.

## Local AI Setup

Install [Ollama](https://ollama.com/download) and download CodeLlama:

```bash
ollama pull codellama
```

Run the model:

```bash
ollama run codellama
```

## Docker

Pull the published image:

```bash
docker pull taufeeqalam/vibe-code-editor:latest
```

Create a `.env` file in your working directory with the environment variables listed above, then run:

```bash
docker run -d -p 3000:3000 --env-file .env --name vibecode-app taufeeqalam/vibe-code-editor:latest
```

Open http://localhost:3000.

**Docker Hub Image:** [vibe-code-editor](https://hub.docker.com/r/taufeeqalam/vibe-code-editor)

## Connect With Me

 · [LinkedIn](https://linkedin.com/in/alamtaufeeq854)
 · [X](https://x.com/alamtaufeeq854)
 · [GitHub](https://github.com/alamtaufeeq854)