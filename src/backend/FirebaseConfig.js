// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDtsLPRJHfzilq7uJH0V4cBdceiW-TdDmw",
  authDomain: "innovators-hub-music-2d886.firebaseapp.com",
  projectId: "innovators-hub-music-2d886",
  storageBucket: "innovators-hub-music-2d886.firebasestorage.app",
  messagingSenderId: "307380034980",
  appId: "1:307380034980:web:d9d9f44754533cce697531"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)