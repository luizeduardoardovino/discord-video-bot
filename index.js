require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  AttachmentBuilder
} = require("discord.js");

const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`Bot online: ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "baixar") {
    const url = interaction.options.getString("url");

    await interaction.deferReply();

    const output = `video_${Date.now()}.mp4`;

    const command = `/root/.local/bin/yt-dlp --extractor-args "youtube:player_client=android" -f "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/best" --merge-output-format mp4 -o "${output}" "${url}"`;

    exec(command, async (error) => {
      if (error) {
        console.error(error);

        return interaction.editReply(
          "Erro ao baixar o vídeo."
        );
      }

      try {
        const filePath = path.join(__dirname, output);

        const attachment = new AttachmentBuilder(filePath);

        await interaction.editReply({
          content: "Download concluído.",
          files: [attachment]
        });

        fs.unlinkSync(filePath);

      } catch (err) {
        console.error(err);

        await interaction.editReply(
          "Erro ao enviar o arquivo."
        );
      }
    });
  }
});

client.login(process.env.DISCORD_TOKEN);