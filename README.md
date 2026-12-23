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
│  ├─ [locale]/              ← "/" (الإنجليزية) و /ar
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
└─ proxy.ts                  ← الإنجليزية في "/" والعربية في /ar (و /en يحوَّل إلى "/")
```

**قاعدة مهمة:** الـ features لا تستورد من بعضها. إذا احتاج قسم يتكلم مع قسم ثاني (مثلاً زر في الـ Hero يفتح السيرة الذاتية) يكون عن طريق `shared/stores/ui-store.ts`.

### الترجمة

- كل feature عندها `i18n/en.json` و `i18n/ar.json`.
- لإضافة feature جديدة: سوّي ملفاتها وأضيفي سطر واحد في `src/i18n/messages.ts`.
- الأنواع تلقائية: لو كتبتي مفتاح ترجمة غلط، TypeScript ينبهك.

### تعديل المحتوى بسرعة

| أريد أغيّر…                            | الملف                                                                         |
| -------------------------------------- | ----------------------------------------------------------------------------- |
| الإيميل، واتساب، الروابط، رابط الموقع  | `src/config/site.ts`                                                          |
| المشاريع (صور، روابط، تقنيات)          | `src/features/work/data/projects.ts`                                          |
| إضافة مشروع (يُنشئ صفحته `/work/slug`) | الاسم في `src/features/work/data/slugs.ts` ثم `projects.ts` ونصوص `i18n`      |
| صورة مشاركة كل مشروع (1200×630)        | `src/features/work/assets/share/` و `src/features/work/data/share-images.ts`  |
| نصوص المشاريع                          | `src/features/work/i18n/*.json`                                               |
| الأرقام في «بنظرة سريعة»               | `src/features/highlights/data/stats.ts`                                       |
| صورة المشاركة (واتساب، لينكدإن)        | `public/og/en.jpg` و `public/og/ar.jpg` (‎1200×630)                           |
| السيرة الذاتية PDF                     | `public/cv/Fatima-Nasser-CV.pdf` + صور الصفحات في `features/cv-viewer/assets` |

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
5. **لو شغّلتِ `schema.sql` من قبل:** شغّليه مرة ثانية (آمن، ما يمسح شيء). فيه جدول جديد `room_finders` يسجّل كل من يجد الغرفة السرية (مجهول بالكامل: رقم عشوائي من المتصفح + hash للـ IP) حتى لو ما أضاء نجمة، ومنه يطلع رقم «أنت المستكشف رقم N».

---

## النشر على Vercel

الموقع منشور على Vercel: **https://fatima-nasser.vercel.app**

**كيف يشتغل النشر**

- كل `push` على فرع `main` ← نسخة **Production** (الموقع الحقيقي).
- كل فرع آخر أو Pull Request ← رابط **Preview** مستقل (مجاني، وما يستهلك أي رصيد).
- Vercel يتعرّف على Next.js تلقائياً، فما نحتاج `vercel.json` ولا إعدادات بناء.

**متغيرات البيئة** (الأسماء فقط، القيم ما تنكتب بالـ repo أبداً):

أضيفيها من **Vercel → Project → Settings → Environment Variables**:

| المتغير                        | النوع                       | ملاحظة                                                                                                            |
| ------------------------------ | --------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | عام (يظهر بالمتصفح)         | رابط الموقع الحقيقي بدون `/` بالنهاية. مصدر الحقيقة الوحيد للـ canonical والـ sitemap والـ robots وإحصائيات Umami |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | عام                         | يُترك فارغاً لتعطيل الإحصائيات                                                                                    |
| `SUPABASE_URL`                 | عام عملياً، لكن للسيرفر فقط | رابط مشروع Supabase                                                                                               |
| `SUPABASE_SERVICE_ROLE_KEY`    | **سرّي**                    | فعّلي خيار **Sensitive** عند إضافته                                                                               |
| `IP_HASH_SALT`                 | **سرّي**                    | نص عشوائي طويل. فعّلي **Sensitive**                                                                               |

- قالب كامل مع الشرح بالملف `.env.example`.
- **بعد أي تغيير بالمتغيرات لازم Redeploy** (من **Deployments → ⋯ → Redeploy**)، لأن القيم تُقرأ وقت البناء.
- نصيحة: ضعي متغيرات Supabase لبيئة **Production** فقط، فروابط الـ Preview تشتغل بذاكرة مؤقتة وما تكتب بقاعدة البيانات الحقيقية.
- روابط الـ Preview: `noindex` (ما تظهر بمحركات البحث)، ولا تُرسل إحصائيات Umami.

**طريقة الإصدار المقترحة**

1. اشتغلي على فرع جديد (`git switch -c اسم-التعديل`) وارفعيه.
2. افتحي رابط الـ Preview الذي يعطيه Vercel وجرّبي كل شيء (EN/AR، دفتر الزوار، الغرفة السرية).
3. إذا كل شيء تمام: ادمجيه بـ `main` ← ينزل Production تلقائياً.

**منطقة الدوال (Region):** من **Settings → Functions → Function Region** اختاري أقرب منطقة لمشروع Supabase (لتقليل زمن الطلبات).

---

## إحصائيات الزوار (Umami)

الموقع يستخدم [Umami Cloud](https://cloud.umami.is): إحصائيات مجهولة بدون كوكيز، فما نحتاج بانر موافقة.

- ضعي الـ **Website ID** (من **Settings → Websites → Edit**) في `NEXT_PUBLIC_UMAMI_WEBSITE_ID`. إذا تركتيه فارغ، الإحصائيات تنطفي.
- تشتغل **فقط في نسخة الإنتاج** (`pnpm build`)، وما يتحمّل شيء في `pnpm dev`.
- السكربت يتحمّل بعد كل شيء (`lazyOnload`) فما يأثر على سرعة الموقع.
- يحترم إعداد «Do Not Track» في المتصفح، ويعدّ فقط الزيارات على دومين الموقع (`NEXT_PUBLIC_SITE_URL`)، فالزيارات المحلية وروابط المعاينة ما تدخل الإحصائيات.
- الأحداث المخصصة (فتح السيرة، فتح مشروع، الغرفة السرية، سجل الزوار، تبديل اللغة والثيم، التواصل) تُرسل بدون أي بيانات شخصية. دالة الإرسال: `track()` في `src/lib/analytics/track.ts`.

### استثناء زياراتي أنا

الأسهل (يشتغل حتى على الهاتف): افتحي موقعك المنشور مرة واحدة بهذا الشكل `https://fatima-nasser.vercel.app/?notrack`، وللتراجع `?notrack=off`. يضبط نفس الإعداد تلقائياً ويشيل `?notrack` من الرابط.

أو يدوياً: افتحي موقعك المنشور، وفي الـ Console اكتبي:

```js
localStorage.setItem("umami.disabled", "1");
```

من هذا المتصفح وهذا الجهاز ما تنحسب زياراتك بعد الآن. للتراجع:

```js
localStorage.removeItem("umami.disabled");
```

(كرري الخطوة على كل متصفح أو جهاز تستخدمينه.)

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
