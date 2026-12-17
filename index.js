const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const pino = require('pino');

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('session');

    const sock = makeWASocket({
        auth: state,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: true
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', async ({ messages }) => {
        const msg = messages[0];

        if (!msg.message || msg.key.fromMe) return;

        const from = msg.key.remoteJid;
        const text = msg.message.conversation ||
            msg.message.extendedTextMessage?.text || '';

        if (text === '!menu') {
            await sock.sendMessage(from, {
                text: `🤖 JRS BOT

1. !ping
2. !info
3. !menu

Bienvenue sur JRS BOT !`
            });
        }

        if (text === '!ping') {
            await sock.sendMessage(from, { text: '🏓 JRS BOT est actif !' });
        }

        if (text === '!info') {
            await sock.sendMessage(from, {
                text: '🤖 Je suis JRS BOT, ton assistant WhatsApp.'
            });
        }
    });
}

startBot().catch(console.error);
