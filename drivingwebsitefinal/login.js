// استيراد مكتبات Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-database.js";

// إعدادات Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDnMnst6sgB-QPGCDkw9V4R43LWNh2bpAs",
  authDomain: "driving-1fdde.firebaseapp.com",
  databaseURL: "https://driving-1fdde-default-rtdb.firebaseio.com",
  projectId: "driving-1fdde",
  storageBucket: "driving-1fdde.appspot.com",
  messagingSenderId: "602587683127",
  appId: "1:602587683127:web:82bb1aa320b1ccb845a2b2"
};

// تهيئة Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

// عناصر النموذج
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginButton = document.querySelector("button[type='submit']");

// عند الضغط على زر تسجيل الدخول
loginButton.addEventListener("click", function (event) {
  event.preventDefault(); // منع إعادة تحميل الصفحة

  const email = emailInput.value;
  const password = passwordInput.value;

  if (!email || !password) {
    alert("Please enter both email and password.");
    return;
  }

  // تسجيل الدخول
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      // تخزين بيانات المستخدم في قاعدة البيانات
      set(ref(db, 'users/' + user.uid), {
        email: user.email,
        username: user.email.split("@")[0], // نأخذ الجزء الأول من الإيميل كاسم
        license: "B" // نوع الرخصة ثابت
      });

      // توجيه المستخدم إلى صفحة dashboard
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert("Error: " + error.message);
      console.error("Firebase Error:", error.code);
    });
});
