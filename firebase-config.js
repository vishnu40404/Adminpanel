// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";


const firebaseConfig = {
  apiKey: "AIzaSyA8ar3OuGMYsXAqHsW4OaXdfa1Szu5fM2s",
  authDomain: "godmax-c2134.firebaseapp.com",
  databaseURL: "https://godmax-c2134-default-rtdb.firebaseio.com",
  projectId: "godmax-c2134",
  storageBucket: "godmax-c2134.firebasestorage.app",
  messagingSenderId: "201084407369",
  appId: "1:201084407369:web:d78b977a1eabeba46ff998",
  measurementId: "G-TZ6YHGZ4FY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };