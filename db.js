const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'db.json');

function saveToDb(data) {
    try {
        let db = { history: [] };
        const dir = path.join(__dirname, 'data');
        
        // لو فولدر data مش موجود، نعمله
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }
        
        // لو ملف db.json موجود، نقرأ اللي فيه
        if (fs.existsSync(dbPath)) {
            db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
        }
        
        // نضيف البيانات الجديدة
        db.history.push(data);
        
        // نحفظ الملف
        fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
        return true;
    } catch (err) {
        console.error("DB Error:", err);
        return false;
    }
}

module.exports = { saveToDb };