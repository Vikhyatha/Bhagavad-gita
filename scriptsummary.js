import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {getDatabase,ref,get} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";
const firebaseConfig = {
  apiKey: "AIzaSyAgJyBAAqgYZRLCc7DaTNZ7ZNw4CjjnmOw",
  authDomain: "bhagavad-gita-e0770.firebaseapp.com",
  databaseURL: "https://bhagavad-gita-e0770-default-rtdb.firebaseio.com",
  projectId: "bhagavad-gita-e0770",
  storageBucket: "bhagavad-gita-e0770.firebasestorage.app",
  messagingSenderId: "429671720292",
  appId: "1::429671720292:web:663ae676b1637ef9958671",
  measurementId: "G-8VXDBDVJFW"
};
function fetchtranslation(Summary , languageKey) {
  const translationsRef = ref(database, `Summary/Translations/${languageKey}`);
  
  // Fetch the data from Firebase
  get(translationsRef).then((snapshot) => {
      if (snapshot.exists()) {
          // If data exists for the requested languageKey, update the summary-box with the translation
          document.getElementById("Summary-box").innerHTML = snapshot.val();
      } else {
          // If no translation is available for the selected language
          document.getElementById("Summary-box").innerHTML = "Translation not available.";
      }
  }).catch((error) => {
      // Handle errors (e.g., network issues)
      console.error("Error fetching translation:", error);
      document.getElementById("summary-box").innerHTML = "Error fetching translation.";
  });
}
window.changeText = function (languageKey) {
  fetchtranslation(Summary, languageKey);
}
window.navClick = async function (Summary) {
  window.Summary = Summary; // Update current shloka number
  const mainRef = ref(database, `Summary/main`);
try {
  const snapshotMain = await get(mainRef);
  

  if (snapshotMain.exists()) {
    document.getElementById("Summary-box").innerHTML = snapshotMain.val();
  } else {
    console.log(`No main text fo.und for Shloka-${shlokaNumber}.`);
    document.getElementById("shloka-box").innerHTML = "Shloka text not available.";
  }fetchtranslation(Summary, "Telugu");
}
   catch (error) {
    console.error(`Error fetching data for Shloka-${shlokaNumber}:`, error);
  }
 
};
