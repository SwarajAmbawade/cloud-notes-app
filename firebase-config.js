// Replace these values with your Firebase web app config.
// Firebase Console > Project settings > General > Your apps > Web app.
// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyAQC-ebJASdiWNIFlpoLCGrJAjmOQahIS8",
  authDomain: "cloud-notes-app-d4219.firebaseapp.com",
  projectId: "cloud-notes-app-d4219",
  storageBucket: "cloud-notes-app-d4219.firebasestorage.app",
  messagingSenderId: "270191584572",
  appId: "1:270191584572:web:34c2470589421a6cec2a39",
  measurementId: "G-Y8ZL15FZZ6"
};

// Initialize Firebase
// firebase.initializeApp(firebaseConfig);



// API Gateway endpoint connected to the AWS Lambda in functions/aws-s3-presign-lambda.js.
// Example: "https://abc123.execute-api.ap-south-1.amazonaws.com/presign"
export const S3_PRESIGN_API_URL = "https://n28qrw3765.execute-api.ap-south-1.amazonaws.com/presign";
