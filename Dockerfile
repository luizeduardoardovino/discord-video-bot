FROM node:20-slim

WORKDIR /app

RUN apt-get update && apt-get install -y \
    ffmpeg \
    python3 \
    python3-pip \
    pipx \
    && rm -rf /var/lib/apt/lists/*

RUN pipx install yt-dlp
ENV PATH="/root/.local/bin:${PATH}"

COPY package*.json ./
RUN npm ci

COPY . .

CMD ["node", "index.js"]