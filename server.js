const express = require('express');
const path = require('path');
const { saveToDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// بيخلي السيرفر يقرأ ملفات الواجهة من فولدر public
app.use(express.static(path.join(__dirname, 'public')));

// API لحفظ الباسورد اللي طلع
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