// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCsuwcE485IdZUz75_LXoI7iwhzyv8zQgg",
  authDomain: "zees-luxury.firebaseapp.com",
  databaseURL: "https://zees-luxury-default-rtdb.firebaseio.com",
  projectId: "zees-luxury",
  storageBucket: "zees-luxury.appspot.com",
  messagingSenderId: "695673576075",
  appId: "1:695673576075:web:fd4a5da82e7dea3bd1928e"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db = firebase.firestore();

// Test Firebase connection
auth.onAuthStateChanged((user) => {
    console.log('Firebase Auth initialized:', user ? 'User logged in' : 'No user');
});

db.enablePersistence().catch((err) => {
    if (err.code == 'failed-precondition') {
        console.log('Multiple tabs open');
    } else if (err.code == 'unimplemented') {
        console.log('Browser not supported');
    }
});