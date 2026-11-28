const express = require('express');
const path = require('path');
const { saveToDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// 1. تقديم الملفات الثابتة
app.use(express.static(path.join(__dirname, 'public')));

// 2. السطرين دول هما الحل.. بيجبروا السيرفر يفتح الـ index.html لو الطلب كان على المسار الرئيسي
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/save', (req, res) => {
    const { fileName, password } = req.body;
    if (!fileName || !password) return res.status(400).json({ success: false });

    const saved = saveToDb({ 
        fileName, 
        password, 
        date: new Date().toISOString() 
    });

    if (saved) res.json({ success: true });
    else res.status(500).json({ success: false });
});

app.listen(PORT, () => {
    console.log(`✅ السيرفر شغال على http://localhost:${PORT}`);
});
