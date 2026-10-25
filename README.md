# Fatima Nasser — Portfolio

موقعي الشخصي: Next.js 16 + TypeScript + Tailwind CSS v4، بلغتين (عربي / English)، مع Backend بسيط على Supabase.

---

## التشغيل على جهازك

```bash
pnpm install
cp .env.example .env.local     # اختياري: بدون Supabase يشتغل الموقع بتخزين مؤقت في الذاكرة
pnpm dev                        # http://localhost:3000
```

| الأمر                       | ماذا يفعل                                      |
| --------------------------- | ---------------------------------------------- |
| `pnpm dev`                  | تشغيل وضع التطوير                              |
| `pnpm build` / `pnpm start` | بناء نسخة الإنتاج وتشغيلها                     |
| `pnpm lint`                 | فحص الكود (ESLint)                             |
| `pnpm typecheck`            | فحص الأنواع (TypeScript)                       |
| `pnpm format`               | ترتيب الكود (Prettier + ترتيب كلاسات Tailwind) |

---

## هيكل المشروع

كل شيء داخل `src`. مجلد `app` للـ routing فقط، وكل قسم من الموقع **feature** مستقل بملفاته وترجمته.

```
src/
├─ app/                      ← routing فقط (بدون منطق)
│  ├─ [locale]/              ← /en و /ar
│  │  ├─ layout.tsx          ← html, الخطوط, الترجمة, سكربت الثيم
│  │  └─ page.tsx            ← يجمع الـ features بالترتيب فقط
│  └─ api/                   ← نقاط الـ Backend (رفيعة جداً)
│     ├─ guestbook/route.ts
│     └─ explorers/route.ts
│
├─ features/                 ← كل قسم مستقل تماماً
│  └─ guestbook/             ← مثال على feature كاملة
│     ├─ components/         ← الواجهة (+ ملف CSS خاص بها)
│     ├─ hooks/              ← منطق الواجهة والحالة
│     ├─ services/           ← استدعاء الـ API من المتصفح
│     ├─ server/             ← منطق السيرفر (service + repository)
│     ├─ schemas/            ← التحقق من البيانات (نفسه للمتصفح والسيرفر)
│     ├─ data/ utils/        ← ثوابت ودوال مساعدة
│     ├─ i18n/en.json ar.json← ترجمة هذا القسم فقط
│     └─ index.ts            ← الشيء الوحيد الذي يُستورد من خارج الـ feature
│
├─ shared/                   ← أشياء يستخدمها أكثر من feature
│  ├─ components/ hooks/ utils/ sound/
│  ├─ stores/                ← Zustand (القوائم والنوافذ + تفضيل الصوت)
│  └─ i18n/                  ← نصوص عامة (common)
├─ i18n/                     ← إعداد next-intl + سجل ترجمات الـ features
├─ lib/                      ← أدوات عامة (+ lib/server للسيرفر فقط)
├─ config/                   ← معلوماتي الشخصية والروابط + الخطوط
├─ styles/                   ← الألوان (tokens) والأنماط المشتركة والحركات
└─ proxy.ts                  ← يحوّل "/" إلى /en أو /ar حسب لغة الزائر
```

**قاعدة مهمة:** الـ features لا تستورد من بعضها. إذا احتاج قسم يتكلم مع قسم ثاني (مثلاً زر في الـ Hero يفتح السيرة الذاتية) يكون عن طريق `shared/stores/ui-store.ts`.

### الترجمة

- كل feature عندها `i18n/en.json` و `i18n/ar.json`.
- لإضافة feature جديدة: سوّي ملفاتها وأضيفي سطر واحد في `src/i18n/messages.ts`.
- الأنواع تلقائية: لو كتبتي مفتاح ترجمة غلط، TypeScript ينبهك.

### تعديل المحتوى بسرعة

| أريد أغيّر…                           | الملف                                                                         |
| ------------------------------------- | ----------------------------------------------------------------------------- |
| الإيميل، واتساب، الروابط، رابط الموقع | `src/config/site.ts`                                                          |
| المشاريع (صور، روابط، تقنيات)         | `src/features/work/data/projects.ts`                                          |
| نصوص المشاريع                         | `src/features/work/i18n/*.json`                                               |
| الأرقام في «بنظرة سريعة»              | `src/features/highlights/data/stats.ts`                                       |
| السيرة الذاتية PDF                    | `public/cv/Fatima-Nasser-CV.pdf` + صور الصفحات في `features/cv-viewer/assets` |

---

## الـ Backend (مشروح خطوة بخطوة)

يوجد شيئان يحتاجان قاعدة بيانات: **سجل الزوار** و**نجوم الغرفة السرية**.

```
المتصفح  →  services/*.api.ts  →  app/api/*/route.ts  →  server/*.service.ts  →  server/*.repository.ts  →  Supabase
            (fetch)                (HTTP فقط)              (القواعد: تحقق، حدّ للسبام)   (الوصول للقاعدة فقط)
```

- **route.ts**: يستقبل الطلب ويرجّع الرد. ما بيه أي منطق.
- **service**: هنا القواعد — التحقق بـ Zod، منع الروابط، حد 3 ملاحظات كل 10 دقائق لنفس الزائر.
- **repository**: الملف الوحيد اللي يعرف كيف تنحفظ البيانات. إذا يوم غيّرتي قاعدة البيانات، تغيّرين هذا الملف فقط.
- المتصفح **ما يتصل بقاعدة البيانات أبداً** — المفتاح السري موجود بالسيرفر فقط.
- عناوين IP ما تنحفظ؛ ينحفظ فقط hash مجهول للحماية من السبام.
- كل الردود بنفس الشكل: `{ data }` أو `{ error: { code, message } }`.

### إعداد Supabase (مرة وحدة)

1. سوّي حساب ومشروع جديد على [supabase.com](https://supabase.com) (مجاني).
2. **SQL Editor → New query** → الصقي محتوى `supabase/schema.sql` → **Run**.
3. **Project Settings → API**: انسخي `Project URL` و `service_role key` إلى `.env.local`.
4. لإخفاء ملاحظة مسيئة: من **Table Editor** خلّي `is_visible = false`.

---

## النشر على Netlify

1. ارفعي المشروع على GitHub.
2. Netlify → **Add new site → Import from Git** → اختاري الـ repo (يتعرّف على Next.js تلقائياً).
3. **Site configuration → Environment variables**: أضيفي نفس متغيرات `.env.example`.
4. Deploy. وبعد ما تربطين الدومين، حدّثي `NEXT_PUBLIC_SITE_URL`.

---

## الأداء — ليش الموقع خفيف

- الصفحة كلها **Static** (تنبني مرة وحدة)، وأغلب المكونات Server Components → JavaScript أقل.
- حركات الـ scroll كلها **CSS scroll-driven** (بدون JavaScript)، ومع بديل خفيف للمتصفحات القديمة.
- حركة الماوس تكتب CSS variables مباشرة (بدون re-render لـ React).
- الـ glow كان `filter: blur` (ثقيل جداً على الهاتف) → صار `radial-gradient` بنفس الشكل.
- الأقسام البعيدة تستخدم `content-visibility: auto`، والحركات تتوقف لما القسم يطلع من الشاشة.
- دراسة الحالة، الغرفة السرية، وعارض الـ CV تنحمّل **فقط** لما الزائر يفتحها.
- الخطوط مستضافة محلياً، والعربية ما تنحمّل إلا إذا ظهر نص عربي.
- الصور تتحول تلقائياً إلى AVIF/WebP وبالحجم المناسب لكل شاشة.
- React Compiler مفعّل (memoization تلقائي).
- يحترم إعداد «تقليل الحركة» في الجهاز.
