# Unique Candles (Supabase-ready)

تم تجهيز نسخة ستور **Unique Candles** بنفس فكرة ستور Vape Zone (ديناميكية عبر Supabase).

## الملفات المهمة
- `index.html` — نسخة الاستور الكاملة (الموصى بها) ومربوطة بـ Supabase.
- `supabase-store.sql` — سكربت قاعدة البيانات/الدوال (نفس نمط متجر Vape Zone).
- `logo.jpg` / `favicon.jpg` — اللوجو المستخدم.
- `landing.html` + `app.js` — نسخة مبسطة بديلة (واجهة لاندنج + تحميل منتجات من Supabase بشكل مرن).
- `store.html` — نسخة إضافية من قالب الاستور (نفس index.html).

## طريقة التشغيل بعد إنشاء مشروع Supabase جديد
1. أنشئ مشروع جديد في Supabase.
2. افتح **SQL Editor** وشغّل ملف `supabase-store.sql`.
3. افتح `index.html` وعدّل هذه القيم:
   - `SB_URL` = رابط مشروع Supabase
   - `SB_ANON` = anon/public key
   - `DEFAULT_SLUG` = سلاج المتجر (حاليًا: `unique-candles`)
4. ارفع بيانات المتجر/المنتجات بنفس طريقة Vape Zone (من لوحة التحكم/الجدول حسب نظامك).
5. افتح `index.html` في المتصفح للتجربة.

## ملاحظات
- تم تغيير الهوية من Vape Zone إلى Unique Candles (الاسم، الألوان، النصوص، التصنيفات، اللوجو).
- رقم/روابط التواصل (واتساب/فيسبوك...) يتم سحبها من إعدادات المتجر في قاعدة البيانات (مثل قالب Vape Zone).
- رابط صفحة فيسبوك: https://www.facebook.com/share/1EdmsMRbaY/
- لو احتجت، أقدر أربط النسخة بالـ admin panel أو أضبط لك هيكل الجداول حسب مشروع Supabase الجديد أول ما تبعتلي تفاصيله (أو تقولي هتستخدم نفس سكيمة Vape Zone).
