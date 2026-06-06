firebase.initializeApp({
  apiKey: "AIzaSyBI9OJqDOwF0DNvwNhCtYdBRqoeUMC_b6A",
  authDomain: "sncft-web.firebaseapp.com",
  projectId: "sncft-web",
  storageBucket: "sncft-web.firebasestorage.app",
  messagingSenderId: "488001259705",
  appId: "1:488001259705:web:cfe58f808db8e8e863b368",
  measurementId: "G-ZVH55Y2KM7"
});

window.db = firebase.firestore();
window.auth = firebase.auth();
