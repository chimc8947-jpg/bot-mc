const mineflayer = require('mineflayer');
const http = require('http');

http.createServer((req, res) => res.end("Bot Dang Chay!")).listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'ANtYSMpss2.aternos.me:43519', // <-- NHỚ ĐỔI THÀNH IP SERVER CỦA BẠN NHÉ
    port: 43519,
    username: 'BotTreo247',
    version: '1.21.1'
  });

  bot.on('spawn', () => {
    console.log('Bot da vao server thanh cong!');
  });

  setInterval(() => {
    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 500);
  }, 30000);

  bot.on('end', () => {
    console.log('Bot bi vang, dang ket noi lai...');
    setTimeout(createBot, 5000);
  });

  bot.on('error', err => console.log('Loi:', err));
}

createBot();
