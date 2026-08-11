import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js';
import {
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  onSnapshot
} from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js';

const userForm = document.getElementById('userForm');
const usersTableBody = document.querySelector('#usersTable tbody');
const logoutBtn = document.getElementById('logoutBtn');
const cancelEdit = document.getElementById('cancelEdit');
const viewModal = document.getElementById('viewModal');
const viewContent = document.getElementById('viewContent');
const closeView = document.getElementById('closeView');

function clearForm() {
  userForm.reset();
  document.getElementById('userId').value = '';
}

onAuthStateChanged(auth, user => {
  if (!user) {
    localStorage.removeItem('uid');
    window.location.href = 'index.html';
  } else {
    localStorage.setItem('uid', user.uid);
    // load users
    listenUsers();
  }
});

logoutBtn.addEventListener('click', async () => {
  await signOut(auth);
  localStorage.removeItem('uid');
  window.location.href = 'index.html';
});

userForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('userId').value;
  const data = {
    fullName: document.getElementById('fullName').value.trim(),
    email: document.getElementById('userEmail').value.trim(),
    age: Number(document.getElementById('age').value) || null,
    city: document.getElementById('city').value.trim(),
    profession: document.getElementById('profession').value.trim()
  };
  try {
    if (id) {
      await updateDoc(doc(db, 'users', id), data);
    } else {
      await addDoc(collection(db, 'users'), data);
    }
    clearForm();
  } catch (err) {
    alert(err.message);
  }
});

cancelEdit.addEventListener('click', (e) => {
  e.preventDefault();
  clearForm();
});

closeView.addEventListener('click', () => {
  viewModal.style.display = 'none';
});

function renderRow(id, data) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${escapeHtml(data.fullName || '')}</td>
    <td>${escapeHtml(data.email || '')}</td>
    <td>${data.age ?? ''}</td>
    <td>${escapeHtml(data.city || '')}</td>
    <td>${escapeHtml(data.profession || '')}</td>
    <td class="actions">
      <button class="action-btn view" data-id="${id}">View</button>
      <button class="action-btn edit" data-id="${id}">Edit</button>
      <button class="action-btn del" data-id="${id}">Delete</button>
    </td>
  `;

  // attach handlers
  tr.querySelector('.view').addEventListener('click', async () => {
    const d = await getDoc(doc(db, 'users', id));
    viewContent.innerHTML = `<pre>${JSON.stringify(d.data(), null, 2)}</pre>`;
    viewModal.style.display = 'flex';
  });

  tr.querySelector('.edit').addEventListener('click', async () => {
    const d = await getDoc(doc(db, 'users', id));
    const ud = d.data();
    document.getElementById('userId').value = id;
    document.getElementById('fullName').value = ud.fullName || '';
    document.getElementById('userEmail').value = ud.email || '';
    document.getElementById('age').value = ud.age ?? '';
    document.getElementById('city').value = ud.city || '';
    document.getElementById('profession').value = ud.profession || '';
    window.scrollTo({top:0,behavior:'smooth'});
  });

  tr.querySelector('.del').addEventListener('click', async () => {
    if (confirm('Delete this user?')) {
      await deleteDoc(doc(db, 'users', id));
    }
  });

  return tr;
}

function escapeHtml(str){
  return String(str)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'","&#039;");
}

function listenUsers() {
  const q = collection(db, 'users');
  onSnapshot(q, (snap) => {
    usersTableBody.innerHTML = '';
    snap.forEach(docSnap => {
      usersTableBody.appendChild(renderRow(docSnap.id, docSnap.data()));
    });
  }, (err) => {
    console.error('listenUsers error', err);
  });
}
