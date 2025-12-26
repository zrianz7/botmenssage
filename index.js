const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const {registerCronJobs} = require("./cronJobs.");

// Inicializa o cliente com autenticação local
const client = new Client({
    authStrategy: new LocalAuth()
});

// Quando o QR aparecer no terminal
client.on("qr", (qr) => {
    qrcode.generate(qr, { small: true });
});

// Quando o bot estiver pronto
client.on("ready", () => {
    console.log("✅ Bot conectado ao WhatsApp!");
    // Registra os cron jobs (envio automático das mensagens)
    registerCronJobs(client);
});

// Inicializa o cliente
client.initialize();