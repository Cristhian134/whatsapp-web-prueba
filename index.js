const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const chromiumPath = process.env.CHROME_PATH || "/usr/bin/chromium";

const originalConsoleError = console.error;
console.error = function(...args) {
  const timestamp = new Date().toISOString();
  originalConsoleError(`[${timestamp}]`, ...args);
};

(async function main() {
  const client = new Client({
    authStrategy: new LocalAuth({
      clientId: "test-session"
    }),
    puppeteer: {
      executablePath: chromiumPath,
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-accelerated-2d-canvas",
        "--no-first-run",
        "--no-zygote",
        "--disable-gpu"
      ]
    },
    webVersionCache: {
      type: "remote",
      remotePath: "https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html"
    }
  });

  client.on("qr", (qr) => {
    try {
      console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("📱 Escanea este QR con WhatsApp:");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
      qrcode.generate(qr, { small: true });
    } catch (error) {
      console.error("❌ Error al generar QR:", error.message);
    }
  });

  client.on("authenticated", () => {
    console.log("✅ Autenticación exitosa!");
  });

  client.on("auth_failure", (msg) => {
    console.error("❌ Error de autenticación:", msg);
  });

  client.on("ready", () => {
    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("🚀 Cliente de WhatsApp listo!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  });

  client.on("disconnected", async (reason) => {
    try {
      console.log(`\n⚠️  Desconectado: ${reason}`);
      console.log("El proceso se mantendrá en ejecución...");
    } catch (error) {
      console.error("❌ Error al manejar desconexión:", error.message);
    }
  });

  client.on("error", (error) => {
    console.error("❌ Error del cliente:", error.message);
  });

  client.on("loading_screen", (percent, message) => {
    console.log(`⏳ Cargando... ${percent}% - ${message}`);
  });

  try {
    console.log("🔄 Inicializando cliente de WhatsApp...\n");
    await client.initialize();
  } catch (error) {
    console.error("❌ Error al inicializar el cliente:", error.message);
    console.error("Stack trace:", error.stack);
    process.exit(1);
  }
})();