import { auth } from './firebase-config.js';
import { createUserWithEmailAndPassword, updateProfile } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js';
import { doc, setDoc } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js';
import { db } from './firebase-config.js';

const form = document.getElementById('signupForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  message.textContent = '';
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCred.user;
    await updateProfile(user, { displayName: name });
    // store a basic user doc in Firestore for profile
    await setDoc(doc(db, 'users', user.uid), {
      fullName: name,
      email: email,
      age: null,
      city: '',
      profession: ''
    });
    localStorage.setItem('uid', user.uid);
    window.location.href = 'dashboard.html';
  } catch (err) {
    message.textContent = err.message;
  }
});
