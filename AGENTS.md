# AGENTS.md

## Project and scope

Monkey Malls is a demo Telegram chatbot for a fictional shopping mall company, built for a junior developer application. It answers questions about stores, restaurants, cinema sessions and opening hours across six malls in England.

Keep changes small, readable and easy to explain in a code review or presentation. Prefer the existing structure and dependencies. Add infrastructure or broader abstractions only when the task needs them. See `README.md` for setup and demo conversations.

## Architecture

- `src/app.ts`: default Hono app export and route registration.
- `src/index.ts`: Node.js entry point; serves the app on port 3000 with `@hono/node-server`.
- `src/api/telegram.ts`: `POST /endpoints/telegram/webhooks`; parses updates and forwards supported private-chat messages.
- `src/service/telegram/inbound/`: Zod validation of Telegram updates. Text and voice are recognized; voice receives a text-only support message. Other update types are ignored.
- `src/domains/conversation/`: contact/session lookup, `/reset`, agent invocation, history persistence and response delivery.
- `src/agents/main/`: AI SDK `ToolLoopAgent`, OpenAI model configuration, prompt and tools.
- `src/service/telegram/`: custom outbound Telegram API integration.
- `src/service/db/`: SQLite/libSQL connection and Drizzle schema for contacts and chat sessions. History includes model messages and tool interactions.
- `src/service/mockMallCompanyAPI/`: local mock API and fictional store/cinema datasets. Store search uses Fuse.js; cinema listings cover today and the next three days.
- `src/data/shoppings.ts`: mall names, IDs, aliases, cities and opening hours, included in the prompt.

## Commands and environment

Use npm; the repository has a `package-lock.json`. Keep the lockfile in sync when changing dependencies.

- `npm install`: install dependencies when needed.
- `npx --no-install tsc --noEmit`: check TypeScript without generating build files.
- `npm run build`: compile TypeScript and resolve aliases with `tsc-alias` into `dist/`.
- `npm start`: run the compiled app.
- `npm run dev`: human development with tsx watch mode; do not start it just to verify agent changes.
- `npx drizzle-kit push`: apply the schema to the configured database for local setup; this is a database mutation, not a validation command.

Environment variables are documented in `.env.sample`: `DB_FILE_NAME`, `TELEGRAM_API_TOKEN` and `OPENAI_API_KEY`. Do not print or commit secrets, conversation data or the local database. Update `.env.sample` and the README if configuration changes.

## Coding conventions

- Use strict TypeScript and ESM. Keep `.js` extensions in local imports, including `@/` aliases pointing into `src/`.
- Follow existing service boundaries: HTTP handling in routes, conversation flow in the domain, external integrations in services and model-facing wrappers in agent tools.
- Define tool inputs with Zod and register tools in `src/agents/main/tools/index.ts`.
- Several service/helpers return `[error, result]` tuples. Check returned errors when using them; `await` alone does not establish success.
- Keep source comments, prompt instructions and user-facing defaults in English, following the existing project. The agent can respond in another language when requested.
- Edit source files rather than generated `dist/` output.

## Agent behavior

- Preserve mall disambiguation and follow-up context. Similar names and shared aliases are intentional demo cases.
- Use tools for store/restaurant search and cinema listings; use the supplied mall context for regular hours and locations. Do not invent missing data.
- Use `Europe/London` for current time and cinema sessions, including daylight-saving changes. Do not rely on the server's local timezone.
- `getCurrentDateTimeTool` supplies fresh temporal context for relative dates, open-now questions and upcoming sessions. Do not reuse an old timestamp from conversation history.
- Keep changing timestamps out of the static prompt; obtain them through the tool. Keep prompt changes aligned with tool names, inputs and actual behavior.
- `/reset` closes the active session; the next text message starts a new one. It does not delete previous history.
- Keep demo data fictional and internally consistent across mall IDs, store branches, movie IDs and schedules.

## Verification

There is currently no automated test suite or test script. Run the TypeScript check for code changes, and the full build when changing imports, configuration or startup behavior. Use focused local checks for the behavior affected by the task. Do not add a test framework for a small change unless the task calls for it.

For HTTP checks, use the Hono CLI instead of starting a server. Run `npx --no-install hono --help` first. Pass `src/app.ts` to commands that load the app, for example:

```sh
DB_FILE_NAME='file::memory:' TELEGRAM_API_TOKEN='local-check' npx --no-install hono routes src/app.ts
```

Use `hono request` for a single request and `hono batch` for multiple requests. Importing the app initializes the database and constructs the Telegram client, so use an isolated database and placeholder credentials for checks that do not require live services. An in-memory database has no application tables unless explicitly initialized.

Do not send valid private-chat messages through the webhook during routine local checks: they can invoke the model, persist conversation data and send Telegram messages. Use mocks or an isolated setup for conversation checks. Registering a Telegram webhook replaces the bot's current webhook; do not do this as part of routine verification.

Report what was checked and distinguish local verification from live Telegram/LLM testing. When changing user-visible behavior or setup, update the relevant README examples or instructions.

## Dependency and API documentation

- Hono: fetch `https://hono.dev/llms.txt` to find the relevant page, then fetch that page with `Accept: text/markdown`.
- AI SDK: use the official documentation at `https://ai-sdk.dev/docs/introduction` for agents, tool calling and message history, and `https://ai-sdk.dev/providers/ai-sdk-providers/openai` for the OpenAI provider. Match examples to the installed `ai` and `@ai-sdk/openai` versions in `package.json`.
- Telegram Bot API: use `https://core.telegram.org/bots/api` (Markdown: `https://core.telegram.org/bots/api.md`) for webhook updates, outgoing requests, API limits and error responses. The integration uses HTTP directly, so keep local types and Zod schemas aligned with the relevant API fields.
- Drizzle: consult documentation matching the installed version when changing queries, schema or database setup.
