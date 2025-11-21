import app from "firebase/compat/app";

import "firebase/compat/auth";
import "firebase/compat/database";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBj4zgSQlsYjfpnBlinZp8OPF5wDyn-znw",
    authDomain: "aminemastouriwhatsapp.firebaseapp.com",
    projectId: "aminemastouriwhatsapp",
    storageBucket: "aminemastouriwhatsapp.firebasestorage.app",
    messagingSenderId: "376291201602",
    appId: "1:376291201602:web:dfbb54cded4a6475c253db",
    databaseURL: "https://aminemastouriwhatsapp-default-rtdb.firebaseio.com/"
    };

// Initialize Firebase
const firebase = app.initializeApp(firebaseConfig);
export default firebase;