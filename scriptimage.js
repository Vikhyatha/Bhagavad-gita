import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// Firebase configuration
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

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Global variable for current Shloka number
window.currentShlokaNum = 1;

// Function to fetch and display the Shloka text based on the number
function fetchShloka(shlokaNum = window.currentShlokaNum) {
  const shlokaRef = ref(database, `Shloka-${shlokaNum}/main`);
  get(shlokaRef)
    .then((snapshot) => {
      if (snapshot.exists()) {
        document.getElementById("shloka-text").innerHTML = snapshot.val();
      } else {
        console.log("No Shloka data found.");
      }
    })
    .catch((error) => {
      console.log("Error fetching Shloka.", error);
    });
}

// Function to fetch and display the translation for the selected language
function fetchTranslation(languageKey) {
  const tranRef = ref(database, `Shloka-${window.currentShlokaNum}/Translations/${languageKey}`);
  get(tranRef)
    .then((snapshot) => {
      if (snapshot.exists()) {
        document.getElementById("shloka-text").innerHTML = snapshot.val();
      } else {
        console.log("No translation data found.");
      }
    })
    .catch((error) => {
      console.log("Error fetching translation.", error);
    });
}

// Function to change Shloka when navigation item is clicked
window.navClick = async function (shlokaNumber) {
  window.currentShlokaNum = shlokaNumber;
  await fetchShloka(shlokaNumber);
  fetchImage(shlokaNumber);
};

// Function to fetch and display the image associated with the Shloka number
function fetchImage(shlokaNum = window.currentShlokaNum) {
  const imageRef = ref(database, `Shloka-${shlokaNum}/image`);
  get(imageRef)
    .then((snapshot) => {
      if (snapshot.exists()) {
        const imageUrl = snapshot.val();
        
        // Ensure the image URL is a valid string
        if (imageUrl && imageUrl.length > 0) {
          const imageBox = document.getElementById("generate-image");
          const imageElement = document.createElement("img");

          imageElement.src = imageUrl; // Set the image source to the URL from Firebase
          imageElement.alt = `Shloka-${shlokaNum}`;
          imageElement.style.width = "100%"; // Ensure the image is responsive

          imageBox.innerHTML = ""; // Clear any previous image
          imageBox.appendChild(imageElement);
          imageBox.style.display = "block"; // Show the image container
        } else {
          console.log(`No valid image URL for Shloka-${shlokaNum}`);
          document.getElementById("generate-image").innerHTML = "Image not available.";
        }
      } else {
        console.log(`No image found for Shloka-${shlokaNum}`);
        document.getElementById("generate-image").innerHTML = "Image not available.";
      }
    })
    .catch((error) => {
      console.error("Error fetching image:", error);
      document.getElementById("generate-image").innerHTML = "Error loading image.";
    });
}

// Function to trigger image generation when button is clicked
function generateImage() {
  fetchImage(window.currentShlokaNum);
}
function goback()
{
  window.location.href='front.html';
}
// Initial call to display Shloka 1
fetchShloka(window.currentShlokaNum);