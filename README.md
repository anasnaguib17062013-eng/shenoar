# shenoar

واجهة بسيطة لعرض الحرفيين (HTML/CSS/JS) جاهزة للرفع على GitHub.

## محتويات
- `index.html` — الصفحة الرئيسية (RTL، عربية)
- `styles.css` — ستايل خفيف
- `script.js` — فلترة وعرض الحرفيين

## كيفية الرفع على GitHub بسرعة
1. افتح مجلد المشروع هذا في جهازك.
2. افتح ترمينال داخل المجلد.
3. نفّذ الأوامر التالية:

```bash
git init
git add .
git commit -m "initial commit - shenoar"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/shenoar.git
git push -u origin main
```

> غيّر `YOURUSERNAME` باسم حسابك.

## نشر على GitHub Pages
لو عايز تنشر الصفحة مباشرة كـ GitHub Pages (بدون build):
1. افتح repository في GitHub
2. اذهب إلى Settings → Pages
3. اختَر الفرع `main` والمجلد `/ (root)` ثم اضغط Save

## تغيير البيانات
البيانات مضمّنة الآن في `script.js` في مصفوفة `providers`. استبدلها باستدعاء API أو أضف واجهة لإدخال مزوّدي الخدمة لاحقًا.

---
تم الإعداد من قبل ChatGPT — لو عايز نسخة React أو ربط مع backend قولي وانا أعملهولك.
