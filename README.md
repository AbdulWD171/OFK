# أفق OFK على GitHub Pages

## النشر (5 دقائق)
1. أنشئ مستودعًا جديدًا على GitHub (مثلًا `ofk`) وارفع **محتويات هذا المجلد** إليه (index.html في جذر المستودع).
2. من المستودع: **Settings ← Pages ← Build and deployment ← Deploy from a branch ← Branch: main / (root) ← Save**.
3. بعد دقيقة يصبح الموقع على `https://اسم-المستخدم.github.io/اسم-المستودع/`.
4. لتشغيل الحسابات والدفع واللوحة للجميع: أكمل إعداد Firebase من تعليمات `firebase-config.js` (مجاني)، وأضف نطاق `اسم-المستخدم.github.io` في Authorized domains.

## ملاحظات
- GitHub Pages يستضيف ملفات ثابتة فقط (لا يشغّل Node.js). لذلك: الحسابات والبيانات عبر Firebase، والدفع بالبطاقة عبر **رابط دفع** تضعه في لوحة المشرف (Paymob / Fawry / Kashier...) مع تأكيد الطلب يدويًا.
  للتفعيل التلقائي بعد الدفع استخدم مجلد `ofk-node` على استضافة تشغّل Node (Render / Railway).
- نطاق خاص: Settings ← Pages ← Custom domain، ثم أضفه أيضًا في Firebase.
- مشاركة روابط الكورسات تتم بالشكل `.../#course-1`.
- أثناء الاختبار بدون Firebase تُحفظ التعديلات في متصفحك فقط.
