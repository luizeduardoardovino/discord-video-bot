require("dotenv").config();

const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const commands = [
  new SlashCommandBuilder()
    .setName("baixar")
    .setDescription("Baixa um vídeo ou áudio")
    .addStringOption(option =>
      option
        .setName("url")
        .setDescription("Link do YouTube ou Instagram")
        .setRequired(true)
    )
    .toJSON()
];

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

async function main() {
  await rest.put(
    Routes.applicationCommands(process.env.CLIENT_ID),
    { body: commands }
  );

  console.log("Comando /baixar registrado.");
}

main().catch(console.error);