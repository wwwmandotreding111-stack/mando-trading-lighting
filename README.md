# موقع شركة مندو التجارية

مشروع واجهة React + TypeScript + Vite، مهيأ للنشر على Cloudflare Pages، ويرتبط بقاعدة Supabase الحالية دون إنشاء قاعدة جديدة.

## ما تم تجهيزه
- واجهة عربية RTL متجاوبة بهوية كحلي وذهبي.
- قراءة الأقسام النشطة من `lighting_categories`.
- قراءة المنتجات النشطة من `lighting_products`.
- بحث بالمنتجات وروابط طلب واتساب إلى رقم الشركة.
- مسار إدارة مستقل `/admin` مع تسجيل دخول Supabase وفحص العضوية في `lighting_admin_users`.
- لا توجد مفاتيح service-role في كود المتصفح.
- ملف `public/_redirects` لتوجيه مسارات React مثل `/admin` إلى التطبيق عند استخدام Cloudflare Pages.
- إصدار Node.js مثبت على 20 عبر `.nvmrc`.

## إعداد التشغيل المحلي
1. انسخ `.env.example` إلى `.env`.
2. ضع مفتاح Supabase publishable الصحيح في `VITE_SUPABASE_PUBLISHABLE_KEY`.
3. نفّذ `npm install` ثم `npm run dev`.
4. افحص `npm run build` قبل النشر.

## إعداد Cloudflare Pages
اربط مستودع GitHub هذا بمشروع Pages، ثم استخدم الإعدادات التالية:

- Production branch: `main`
- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: اتركه فارغاً (جذر المستودع)
- Node.js: `20`

أضف متغيرات البيئة التالية في إعدادات Pages لكل من Production وPreview:

- `VITE_SUPABASE_URL` = `https://eryrzffmiepvjxejycgk.supabase.co`
- `VITE_SUPABASE_PUBLISHABLE_KEY` = مفتاح publishable من إعدادات مشروع Supabase الحالي (لا تستخدم service_role).
- `VITE_WHATSAPP_NUMBER` = `963991936353`

بعد حفظ المتغيرات، أعد تشغيل آخر Deployment أو ادفع commit جديداً لبدء Build جديد. لا تضع مفتاح Supabase الحقيقي داخل GitHub أو في ملفات عامة.

## ملاحظات مهمة
- قاعدة البيانات الحالية تبقى كما هي؛ لا توجد migrations أو تغييرات schema ضمن هذه الحزمة.
- لا يتم اختراع منتجات أو أسعار؛ تظهر رسالة انتظار عند عدم وجود منتجات نشطة.
- لوحة الإدارة في هذه النسخة هي أساس تسجيل الدخول والتحقق من الصلاحية؛ إدارة المنتجات والطلبات الكاملة تحتاج تطويراً إضافياً.
- الصور الافتراضية للأقسام تظهر عند تعذر تحميل بيانات Supabase، وعند الاتصال تُقرأ صور الأقسام من قاعدة البيانات.
- لم يتم تنفيذ نشر فعلي من هذا المستودع بعد؛ يلزم ربط Cloudflare Pages وإضافة متغيرات البيئة أولاً.
