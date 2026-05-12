# Interview Question Generator

A small Next.js app that generates calibrated interview questions for any role using the Google Gemini API.

## Run locally

```bash
# 1. Install dependencies
npm install

# 2. Add your Gemini key
# then open .env.local and paste your key from https://aistudio.google.com/app/apikey

# 3. Start the dev server
npm run dev
```

Open <http://localhost:3000>.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo at <https://vercel.com/new>.
3. In **Settings → Environment Variables**, add `GEMINI_API_KEY` with your key.
4. Deploy.

## Project layout

```
app/
  api/generate/route.ts   Server route. Holds the API key, calls Gemini.
  components/             QuestionForm, QuestionList, Loading.
  page.tsx                Main page, owns the view state.
  layout.tsx              Fonts + global styles.
lib/
  prompt.ts               The prompt sent to Gemini, kept in one place.
  types.ts                Shared types between client and server.
```
