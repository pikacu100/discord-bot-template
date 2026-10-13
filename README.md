# discord-bot-template

Minimal Discord bot template using [discord.js](https://discord.js.org/) v14 with slash commands.

## Requirements

- Node.js 18+
- A Discord application with a bot user ([Developer Portal](https://discord.com/developers/applications))

## Setup

```bash
npm install
cp .env.example .env   # then fill in the values
```

| Variable | Description |
| --- | --- |
| `DISCORD_TOKEN` | Bot token (Bot → Reset Token) |
| `DISCORD_CLIENT_ID` | Application ID (General Information) |
| `DISCORD_GUILD_ID` | Optional. Registers commands only on this server (instant). Leave empty for global commands (up to ~1 h to propagate). |

## Run

```bash
npm start     # run the bot
npm run dev   # run with auto-restart on file changes
```

The bot registers a `/ping` command on startup and replies with `Pong!`. Add new commands to the `commands` array in `src/index.js` and handle them in the `InteractionCreate` listener.
