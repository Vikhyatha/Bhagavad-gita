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
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
document.addEventListener('DOMContentLoaded',function() {
  navClick('1');
});
function fetchTranslation(shlokaNum = window.currentShlokaNum || 1, languageKey) {
  const tranRef = ref(database, `Shloka-${shlokaNum}/Translations/${languageKey}`);
  
  get(tranRef)
    .then((snapshot) => {
      if (snapshot.exists()) {
        document.getElementById("shloka-box").innerHTML = snapshot.val();
      } else {
        console.log(`No translation found for Shloka-${shlokaNum} in ${languageKey}.`);
        document.getElementById("shloka-box").innerHTML = "Translation not available.";
      }
    })
    .catch((error) => {
      console.error(`Error fetching translation for Shloka-${shlokaNum} in ${languageKey}:`, error);
    });
}
function fetchWordtoword(shlokaNum = window.currentShlokaNum || 1, languageKey) {
  const WordToWordRef = ref(database, `Shloka-${shlokaNum}/Word-to-word/${languageKey}`);
  
  get(WordToWordRef)
    .then((snapshot) => {
      if (snapshot.exists()) {
        // Update the Word-to-word box with the fetched meaning
        document.getElementById("Word-to-word-box").innerHTML = snapshot.val();
      } else {
        console.log(`No Word-to-word meaning found for Shloka-${shlokaNum} in ${languageKey}.`);
        // Set a fallback message when Word-to-word meaning is not available
        document.getElementById("Word-to-word-box").innerHTML = "Word-to-word meaning.";
      }
    })
    .catch((error) => {
      console.error(`Error fetching Word-to-word meaning for Shloka-${shlokaNum} in ${languageKey}:`, error);
      // Handle errors gracefully
      document.getElementById("Word-to-word-box").innerHTML = "Error fetching Word-to-word meaning.";
    });
}

// Fetch the meaning for a specific language
function fetchmeaning(shlokaNum = window.currentShlokaNum || 1, languageKey) {
  const meaningRef = ref(database, `Shloka-${shlokaNum}/meaning/${languageKey}`);
  
  get(meaningRef)
    .then((snapshot) => {
      if (snapshot.exists()) {
        document.getElementById("meaning-box").innerHTML = snapshot.val();
      } else {
    
        console.log(`No meaning found for Shloka-${shlokaNum} in ${languageKey}.`);
        document.getElementById("meaning-box").innerHTML="Meanings";
      }
    })
    .catch((error) => {
      console.error(`Error fetching meaning for Shloka-${shlokaNum} in ${languageKey}:`, error);
    });
}
function fetchaud(shlokaNum = window.currentShlokaNum || 1) {
  const audioRef = ref(database, `Shloka-${shlokaNum}/aud`);
    get(audioRef)
    .then((snapshot) => {
      if (snapshot.exists()) {
        const audioPlayer = document.getElementById("audPlayer");
        const audioSource = document.createElement("source");
        audioSource.src = snapshot.val();
        audioSource.type = "audio/mpeg"; // Ensure proper MIME type
        
        // Clear previous sources
        audioPlayer.innerHTML = "";
        audioPlayer.appendChild(audioSource);
        audioPlayer.load(); // Reload the player with the new source
      } else {
        console.log(`No audio found for Shloka-${shlokaNum}.`);
        document.getElementById("audPlayer").innerHTML = "Audio not available.";
      }
    })
    .catch((error) => {
      console.error(`Error fetching audio for Shloka-${shlokaNum}:`, error);
    });
}

window.changeText = function (languageKey) {
  fetchTranslation(window.currentShlokaNum, languageKey);
  fetchWordtoword(window.currentShlokaNum,languageKey);
  fetchmeaning(window.currentShlokaNum, languageKey);    // Fetch meanings
      
};


// Change the shloka and reset to default or previously selected language
window.navClick = async function (shlokaNumber) {
  window.currentShlokaNum = shlokaNumber; // Update current shloka number
  const mainRef = ref(database, `Shloka-${shlokaNumber}/main`);
  const audioRef = ref(database, `Shloka-${shlokaNumber}/aud0s`);

  try {
    const snapshotMain = await get(mainRef);
    const snapshotAud = await get(audioRef);

    if (snapshotMain.exists()) {
      document.getElementById("shloka-box").innerHTML = snapshotMain.val();
    } else {
      console.log(`No main text fo.und for Shloka-${shlokaNumber}.`);
      document.getElementById("shloka-box").innerHTML = "Shloka text not available.";
    }

    if (snapshotAud.exists()) {
      document.getElementById("audPlayer").innerHTML= snapshotAud.val();
    } else {
      console.log(`No audio found for Shloka-${shlokaNumber}.`);
      document.getElementById("audPlayer").innerHTML="aud";
    }

    // Fetch default language meanings
    fetchmeaning(shlokaNumber, "Telugu");
    fetchWordtoword(shlokaNumber,"Telugu");
    fetchaud(shlokaNumber); // Default language can be set here
  } catch (error) {
    console.error(`Error fetching data for Shloka-${shlokaNumber}:`, error);
  }
  function goback()
  {
    window.location.href='front.html';
  }
 
};