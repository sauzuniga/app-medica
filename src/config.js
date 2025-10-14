
import { initializeApp } from "firebase/app";
import { getAuth,signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD3msd4Z9HjKErlfvdZCLgEARKbTM0bxHo",
  authDomain: "app-medica-3d3be.firebaseapp.com",
  projectId: "app-medica-3d3be",
  storageBucket: "app-medica-3d3be.firebasestorage.app",
  messagingSenderId: "853797355557",
  appId: "1:853797355557:web:7264fb49f796b7770ebfcc",
  measurementId: "G-P9VGFBW5NE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth =getAuth(app);
const googleProvider =new GoogleAuthProvider();
const handleGoogleLogin = async (setError) => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        console.log('Google Sign-In:', result.user);
        setError('');
    } catch (err) {
        console.log(err);
        setError('Google Sign-In failed');
    }
}
 // HANDLE LOGIN USING EMAIL AND PASSWORD
const handleSubmit = async (e, setError) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
        const userCred = await signInWithEmailAndPassword(auth, email, password);
        console.log('User signed in:', userCred.user);
        setError('');
    } catch (err) {
        console.log(err);
        setError('Usuario o contaseña invalido');
    }
    e.target.reset();
}
 
export { auth, googleProvider, handleGoogleLogin, handleSubmit }