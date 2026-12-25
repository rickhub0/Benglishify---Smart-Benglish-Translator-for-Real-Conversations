# Vercel frontend + Cloudflare Workers AI

The original website remains hosted on Vercel. The /api/translate and /api/grammar endpoints proxy bounded requests to the dedicated Cloudflare Worker. No Gemini or OpenAI API key is required. The optional private BENGLISH_AI_URL overrides the dedicated worker URL. Free plan limits apply; common known offline phrases remain available, while unknown text and grammar checks report a temporary limit rather than inventing output. Keep the account on the Free plan to preserve the zero-cost requirement. The Chrome extension targets https://benglishify.in/api/translate.

Run npm ci, npm test, npm run lint, and npm run build. Deploy the Worker separately from worker/ using npm ci and the local Cloudflare CLI in that directory. Keep Worker observability off by default; do not log raw text. See the official [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) for free capacity.
