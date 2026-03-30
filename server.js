const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

// نحتاج لمكتبة cors للسماح للمتصفح بالتواصل مع الخادم
const cors = require('cors');
app.use(cors());
app.use(express.json());

app.post('/submit', (req, res) => {
    const { username, password } = req.body;

    // حفظ المعلومات في ملف نصي على الخادم
    const logData = `التاريخ: ${new Date().toLocaleString()}\nاسم المستخدم: ${username}\nكلمة المرور: ${password}\n-------------------\n`;
    
    fs.appendFileSync('credentials.txt', logData);

    console.log('بيانات جديدة تم حفظها!');
    res.json({ message: 'تم استلام المعلومات بنجاح!' });
});

// تغيير تعريف البورت ليقبل القيمة من السيرفر أو يستخدم 3000 كاحتياط
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`الخادم يعمل الآن على البورت: ${port}`);
});