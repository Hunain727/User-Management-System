# User Management System (Firebase Auth + Firestore)

This is a simple User Management System using Firebase Authentication and Firestore.

Features:
- Signup / Login with Email & Password
- Add, View, Edit, Delete user records stored in Firestore
- Simple dashboard with users table

Setup:
1. Create a Firebase project at https://console.firebase.google.com
2. Enable Email/Password Authentication
3. Create a Firestore database (start in test mode for development)
4. Replace the placeholders in `firebase-config.js` with your project credentials
5. Serve the files (use a local static server). Example using Python 3:

```bash
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Notes:
- This project uses module imports from the Firebase CDN.
- Use HTTPS in production and secure Firestore rules.
