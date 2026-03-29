// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyC-29FtnGpF5ydjUuJfn6lhJ7EbHsoPlyU",
  authDomain: "macro-mode.firebaseapp.com",
  databaseURL: "https://macro-mode-default-rtdb.firebaseio.com",
  projectId: "macro-mode",
  storageBucket: "macro-mode.firebasestorage.app",
  messagingSenderId: "640760401647",
  appId: "1:640760401647:web:cc468578e25657ff84151a",
  measurementId: "G-234RJ2CY20"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };