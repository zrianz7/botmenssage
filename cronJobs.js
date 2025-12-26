const cron = require("node-cron");

function registerCronJobs(client) {
    const groupId = "120363405278657988@g.us"

    const dias  = [20, 21, 22, 23, 24, 25];

    dias.forEach((dia) => {
        cron.schedule(`0 10 ${dia} * *`, () => {
            const diasRestantes = 26 - dia; // calcula quantos dias faltam
            let mensagem;

            if (diasRestantes === 1) {
                mensagem = "⚠️ Amanhã é o dia da cobrança! Mande seu pix!! 77998526586";
            } else {
                mensagem = `⚠️ Faltam ${diasRestantes} dias para a cobrança!`;
            }

            client.sendMessage(groupId, mensagem);
            console.log(`Mensagem enviada ao grupo no dia ${dia}: ${mensagem}`);
        });
    });
    // Dia 26 (cobrança principal)
    cron.schedule("0 10 26 * *", () => {
        client.sendMessage(groupId, "🚨 Hoje é o dia da cobrança! Mande seu pix!! 77998526586");
        console.log("Mensagem enviada ao grupo no dia 26.");
    });
}
module.exports = {registerCronJobs};