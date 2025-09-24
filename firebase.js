// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAycg_t1EoQ4XIMmrN4AKGaaTT1NckDgXg",
  authDomain: "sockha-bb218.firebaseapp.com",
  projectId: "sockha-bb218",
  storageBucket: "sockha-bb218.firebasestorage.app",
  messagingSenderId: "869260895421",
  appId: "1:869260895421:web:1145768a32bac7502c03d4",
  measurementId: "G-B361BVHZX5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);