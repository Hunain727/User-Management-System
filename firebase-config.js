// Firebase config (filled from user-provided values)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDs6hteQm7MNY7jWHUvb9MU3A3fVoA6JQE",
  authDomain: "user-management-system-16320.firebaseapp.com",
  projectId: "user-management-system-16320",
  // use the typical appspot.com bucket name to avoid configuration issues
  storageBucket: "user-management-system-16320.appspot.com",
  messagingSenderId: "379326256916",
  appId: "1:379326256916:web:577c54c7e59c0f41839401",
  measurementId: "G-R6FMM5GGFD"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
