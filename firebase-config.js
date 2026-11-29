/* ===== إعداد Firebase (مجاني) =====
1) console.firebase.google.com → Add project → Add web app → انسخ الإعدادات هنا.
2) Build → Firestore Database → Create (production mode).
3) Build → Authentication → Sign-in method → فعّل Email/Password → Users → Add user (بريدك وكلمة مرور قوية).
4) Firestore → Rules → ألصق القواعد التالية (غيّر البريد):
rules_version='2';
service cloud.firestore{match /databases/{d}/documents{match /{doc=**}{
 allow read: if true;
 allow write: if request.auth!=null && request.auth.token.email=='YOUR_EMAIL@gmail.com';}}}
5) Authentication → Settings → Authorized domains → أضف نطاق موقعك.
اتركه فارغًا ليعمل الموقع في الوضع التجريبي (تخزين محلي). */
window.FIREBASE_CONFIG = {
  apiKey: "", authDomain: "", projectId: "", appId: ""
};
