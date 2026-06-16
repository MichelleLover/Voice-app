const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = 'calls.json';

// Инициализация файла с обращениями
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

app.use(express.json());
app.use(express.static('public'));

// Сохранить голосовое обращение
app.post('/api/call', (req, res) => {
    const { text } = req.body;
    
    if (!text) {
        return res.status(400).json({ error: 'Нет текста' });
    }
    
    const calls = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const newCall = {
        id: Date.now(),
        text: text,
        timestamp: new Date().toISOString(),
        ip: req.ip
    };
    
    calls.push(newCall);
    fs.writeFileSync(DATA_FILE, JSON.stringify(calls, null, 2));
    
    console.log(`✅ Сохранено: "${text}"`);
    res.json({ success: true, id: newCall.id });
});

// Получить все обращения
app.get('/api/calls', (req, res) => {
    const calls = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    res.json(calls);
});

app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен: http://localhost:${PORT}`);
    console.log(`📋 Страница обращений: http://localhost:${PORT}/list.html`);
});