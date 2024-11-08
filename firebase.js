// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA81URyh1DAty67CXMJuJ_COArqVoJ5STs",
    authDomain: "calendareventintegration.firebaseapp.com",
    projectId: "calendareventintegration",
    storageBucket: "calendareventintegration.appspot.com",
    messagingSenderId: "593537336529",
    appId: "1:593537336529:web:3258a749ed67a8151b31f0",
    measurementId: "G-NWF955WV9S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Example function to add data to Firestore
async function addEventToFirestore(eventData) {
    try {
        const docRef = await db.collection("events").add(eventData);
        console.log("Event added with ID: ", docRef.id);
    } catch (e) {
        console.error("Error adding event: ", e);
    }
}
