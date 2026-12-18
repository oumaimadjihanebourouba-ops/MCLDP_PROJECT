// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";

// ✅ Replace with your actual Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDnMnst6sgB-QPGCDkw9V4R43LWNh2bpAs",
  authDomain: "driving-1fdde.firebaseapp.com",
  databaseURL: "https://driving-1fdde-default-rtdb.firebaseio.com",
  projectId: "driving-1fdde",
  storageBucket: "driving-1fdde.appspot.com",
  messagingSenderId: "602587683127",
  appId: "1:602587683127:web:82bb1aa320b1ccb845a2b2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Select form elements
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const signUpButton = document.querySelector("button[type='submit']");

// Handle Sign-Up
signUpButton.addEventListener("click", function (event) {
    event.preventDefault(); // Prevent form submission reload

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();

    if (!fullName || !email || !password || !confirmPassword) {
        alert("❌ All fields are required!");
        return;
    }

    if (password !== confirmPassword) {
        alert("❌ Passwords do not match!");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            alert("✅ Sign-up successful! Redirecting to login...");
            window.location.href = "login.html"; // Redirect to login page
        })
        .catch((error) => {
            console.error("Firebase Error:", error.code);

            let errorMessage = "❌ Registration failed. Try again.";
            switch (error.code) {
                case "auth/email-already-in-use":
                    errorMessage = "❌ This email is already registered. Try logging in.";
                    break;
                case "auth/invalid-email":
                    errorMessage = "❌ Invalid email format.";
                    break;
                case "auth/weak-password":
                    errorMessage = "⚠️ Password should be at least 6 characters.";
                    break;
                case "auth/network-request-failed":
                    errorMessage = "🚨 Network error. Check your internet connection.";
                    break;
            }

            alert(errorMessage);
        });
});
