import {
  Client,
  Events,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
} from 'discord.js';
import 'dotenv/config';

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
const guildId = process.env.DISCORD_GUILD_ID;

if (!token || !clientId) {
  console.error('Chybí DISCORD_TOKEN nebo DISCORD_CLIENT_ID v .env');
  process.exit(1);
}

const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Odpoví Pong!')
    .toJSON(),
];

const rest = new REST({ version: '10' }).setToken(token);

async function registerCommands() {
  if (guildId) {
    await rest.put(Routes.applicationGuildCommands(clientId, guildId), {
      body: commands,
    });
    console.log('Slash příkazy registrovány pro guild (okamžitě).');
  } else {
    await rest.put(Routes.applicationCommands(clientId), { body: commands });
    console.log(
      'Globální slash příkazy registrovány (propagace může trvat až hodinu).',
    );
  }
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Přihlášen jako ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === 'ping') {
    await interaction.reply('Pong!');
  }
});

try {
  await registerCommands();
  await client.login(token);
} catch (err) {
  console.error(err);
  process.exit(1);
}
