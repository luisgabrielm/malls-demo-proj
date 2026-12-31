# The Agent Monkey - Demo Application Project

This is a demo application by Luis Gabriel for a junior developer role at The Agile Monkeys.

The idea was to build a simple Telegram chatbot for a fictional shopping mall company named Monkey Malls. It's inspired by AI Findr and my years of experience at Multiplan.

There are six different malls set up, intentionally with similar names. The bot is able to answer questions about stores, restaurants, movie sessions and business hours.

## The goal

This project demonstrates my approach to building a simple backend application and an LLM agent, integrating external services and managing conversation state. Its scope is intentionally limited to keep the implementation focused and easy to review, balancing breadth and depth.

I wrote most of the code manually to showcase my understanding and judgement, drawing on my experience at Multiplan without reusing proprietary material or production code. I used Codex occasionally for assistance while keeping the implementation and technical decisions my own. In a professional setting, I would make broader use of coding agents alongside established software development practices.

## Demo

[Try the bot on Telegram](https://t.me/MonkeyMallsBot) (The bot might be slow on the first message as the Railway environment sleeps when inactive)

Send the bot a message in a private Telegram chat. Here are some examples:

### Stores and restaurants

- “Where is Nike at Oakwood Centre?”
- “Is there a Waterstones at Brookside Gardens?”
- “Where can I find Wagamama at Oakwood North?”

### Cinema listings

- “What movies are showing at Summit Plaza?”
- “Are there IMAX screenings of Dune: Part Three at Summit Plaza tomorrow?”

### Opening hours

- “What time do stores close at Brookside Square on Sundays?”

### Conversation context

Send these messages in sequence:

1. “Where is Nike at Oakwood Centre?”
2. “And where is Starbucks?”
3. “What time do restaurants close there on Sundays?”

### Mall clarification

Ask “Is there a Nike at Oakwood?” The bot should ask which Oakwood mall you mean. Reply “The one in Manchester” to continue.

Send `/reset` to clear the conversation history.

All mall locations, store branches and cinema schedules in this demo are fictional.

## Tech Stack

This project is written in **TypeScript** and runs on **Node.js**. **Hono** is the server framework used.

The agent is powered by Vercel's **AI SDK**. The custom Telegram integration uses the official API.

**SQLite** with **Drizzle** is the chosen persistence layer.

**Fuse.js** is used to search the mock store data.

## How it works - Quick data flow overview

When a user sends a message, Telegram sends a webhook request to `POST /endpoints/telegram/webhooks` in [`src/api/telegram.ts`](src/api/telegram.ts). The endpoint parses and validates the payload, forwarding supported events from private chats to the `handleNewMessageWebhook` handler in [`src/domains/conversation/index.ts`](src/domains/conversation/index.ts).

For text messages, the handler finds or creates the contact and their active session in the database. It appends the new message to the conversation history and generates a response using the agent defined in [`src/agents/main/index.ts`](src/agents/main/index.ts).

The agent has access to tools that retrieve information relevant to the user's query. The functions in [`src/service/mockMallCompanyAPI/index.ts`](src/service/mockMallCompanyAPI/index.ts) simulate an external API for searching stores and listing movie sessions. Mall locations and opening hours are included directly in the agent's instructions.

After the agent returns its response, the handler saves the updated conversation history, including tool interactions, to SQLite. It then sends the final response as native Telegram Rich Markdown through `sendRichMessage`, so formatting such as bold mall names and lists renders in supported Telegram apps. Command and service messages use ordinary plain-text `sendMessage` replies.

Use an up-to-date official Telegram app for the demo. Apps without Rich Message support may show an unsupported-message notice. Markdown is passed directly to Telegram without conversion or automatic fallback; delivery errors are logged. Conversation history keeps the original model output.

## Project structure

- [`src/api/`](src/api/) — HTTP routes, including the Telegram webhook endpoint.
- [`src/domains/conversation/`](src/domains/conversation/) — conversation handling, contact lookup and chat session management.
- [`src/agents/main/`](src/agents/main/) — AI agent configuration, instructions and tools.
- [`src/service/telegram/`](src/service/telegram/) — incoming update validation and outgoing message delivery.
- [`src/service/db/`](src/service/db/) — database connection and Drizzle schema.
- [`src/service/mockMallCompanyAPI/`](src/service/mockMallCompanyAPI/) — mock store search and cinema listings, including their datasets.
- [`src/data/`](src/data/) — mall information used by the agent and its tools.
- [`src/app.ts`](src/app.ts) — Hono application and route registration.
- [`src/index.ts`](src/index.ts) — Node.js server entry point.

## Running locally

### Prerequisites

- Node.js and npm.
- An OpenAI API key with access to the model configured in `src/agents/main/index.ts`.
- A Telegram bot token, obtained through [@BotFather](https://t.me/BotFather).
- An HTTPS tunnel, such as [ngrok](https://ngrok.com/docs/getting-started/).

### 1. The basics

Install the dependencies:

```bash
npm install
```

Configure a `.env` file based on `.env.sample`:

```bash
cp .env.sample .env
```

### 2. Set up the database

Apply the Drizzle schema to your local SQLite database:

```bash
npx drizzle-kit push
```

This creates the database tables for contacts and chat sessions. No seed command is required: mall, store and cinema data are provided by files in the project. In a real project, this would probably be managed with migrations, but this command is enough for the demo.

### 3. Start the application

```bash
npm run dev
```

The server listens on `http://localhost:3000`.

To compile and run the application without watch mode:

```bash
npm run build
npm start
```

### 4. Expose the local server

Telegram needs a public HTTPS URL to deliver webhook updates.

To use ngrok as a public tunnel, after installing and authenticating it, run:

```bash
ngrok http 3000
```

Copy the public HTTPS URL shown by ngrok.

### 5. Register the Telegram webhook

In another terminal, replace the placeholders below with your bot token and tunnel URL:

```bash
export TELEGRAM_API_TOKEN='your_telegram_bot_token'
export TELEGRAM_WEBHOOK_URL='https://your-tunnel-domain/endpoints/telegram/webhooks'

curl --request POST \
  "https://api.telegram.org/bot${TELEGRAM_API_TOKEN}/setWebhook" \
  --data-urlencode "url=${TELEGRAM_WEBHOOK_URL}" \
  --data-urlencode 'allowed_updates=["message"]'
```

Check the webhook configuration with:

```bash
curl "https://api.telegram.org/bot${TELEGRAM_API_TOKEN}/getWebhookInfo"
```

If your tunnel URL changes, register the webhook again. Registering a new URL replaces the existing webhook for that bot.

### 6. Try the bot

Open `https://t.me/YOUR_BOT_USERNAME`, press **Start**, and send one of the example messages from the Demo section.

Keep both the application and the HTTPS tunnel running while testing.
