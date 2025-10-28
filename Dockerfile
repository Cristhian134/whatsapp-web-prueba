FROM node:22.16-bookworm-slim

# Instalar Chromium y dependencias mínimas
RUN apt-get update && apt-get install -y \
    chromium \
    fonts-liberation \
    fonts-noto-color-emoji \
    libatk-bridge2.0-0 \
    libasound2 \
    libdrm2 \
    libnss3 \
    libxss1 \
    libgtk-3-0 \
    ca-certificates \
    --no-install-recommends && \
    rm -rf /var/lib/apt/lists/*

# Definir el path de Chromium (usado dentro del contenedor)
ENV CHROME_PATH=/usr/bin/chromium

# Crear directorio de trabajo
WORKDIR /app

# Copiar package.json (solo para dependencias)
COPY package*.json ./

# Instalar dependencias
RUN npm install

COPY . . 

# Comando por defecto
CMD ["npm", "run", "dev"]
