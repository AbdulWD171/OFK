/* ===== إعداد Firebase (مجاني) — مطلوب لتعمل الحسابات والدفع واللوحة على GitHub Pages =====
1) console.firebase.google.com ← Add project ← أضف تطبيق ويب (</>) ← انسخ الإعدادات في الأسفل.
   (إعدادات الويب في Firebase ليست أسرارًا؛ الحماية تأتي من القواعد في الخطوة 5.)
2) Build ← Firestore Database ← Create database.
3) Build ← Authentication ← Sign-in method ← فعّل Email/Password.
4) Authentication ← Users ← Add user: أنشئ حساب المشرف بنفس البريد المكتوب في ADMIN_EMAIL،
   وكلمة المرور 1152007 (يُفضّل تغييرها لاحقًا). ثم ادخل من  رابط_موقعك/#admin  بكلمة المرور فقط.
5) Firestore ← Rules ← ألصق ما يلي (واستبدل YOUR_ADMIN_EMAIL ببريد المشرف) ثم Publish:

rules_version='2';
service cloud.firestore{match /databases/{d}/documents{
 function isAdmin(){return request.auth!=null && request.auth.token.email=='YOUR_ADMIN_EMAIL';}
 function signed(){return request.auth!=null;}
 match /site/{x}{allow read:if true;allow write:if isAdmin();}
 match /courses/{x}{allow read:if true;allow write:if isAdmin();}
 match /teachers/{x}{allow read:if true;allow write:if isAdmin();}
 match /reviews/{x}{allow read:if true;allow write:if isAdmin();}
 match /posts/{x}{allow read:if true;allow write:if isAdmin();}
 match /private/{c}{
   allow read:if isAdmin() || (signed() && exists(/databases/$(d)/documents/enrollments/$(request.auth.uid+'_'+c)));
   allow write:if isAdmin();}
 match /users/{u}{allow read,write:if isAdmin() || (signed() && request.auth.uid==u);}
 match /enrollments/{e}{
   allow read:if isAdmin() || (signed() && resource.data.uid==request.auth.uid);
   allow write:if isAdmin();}
 match /orders/{o}{
   allow read:if isAdmin() || (signed() && resource.data.uid==request.auth.uid);
   allow create:if signed() && request.resource.data.uid==request.auth.uid && request.resource.data.status=='pending';
   allow update,delete:if isAdmin();}
}}

6) Authentication ← Settings ← Authorized domains ← أضف  اسم_المستخدم.github.io  (وأي نطاق خاص تستخدمه).
اتركه فارغًا ليعمل الموقع في الوضع التجريبي (تخزين محلي في المتصفح فقط، ودخول المشرف بكلمة المرور 1152007). */
window.ADMIN_EMAIL = "";   // مثال: "admin@gmail.com"
window.FIREBASE_CONFIG = {
  apiKey: "", authDomain: "", projectId: "", appId: ""
};
