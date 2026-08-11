import { auth } from './firebase-config.js';
import { signInWithEmailAndPassword, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js';

const form = document.getElementById('loginForm');
const message = document.getElementById('message');

onAuthStateChanged(auth, user => {
  if (user) {
    // store uid in localStorage and redirect
    localStorage.setItem('uid', user.uid);
    window.location.href = 'dashboard.html';
  }
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  message.textContent = '';
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    message.textContent = err.message;
  }
});
