// ✅ Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyDEHV0AzQaGs96iGUVzIIjriQzKtDRGZdU",
    authDomain: "contactform-be4e1.firebaseapp.com",
    databaseURL: "https://contactform-be4e1-default-rtdb.firebaseio.com/",
    projectId: "contactform-be4e1",
    storageBucket: "contactform-be4e1.appspot.com",
    messagingSenderId: "907619821351",
    appId: "1:907619821351:web:fd9a969d3f9bd41d95ab02",
    measurementId: "G-J1ER9PVX5F"
  };
  
  // ✅ Initialize Firebase
  firebase.initializeApp(firebaseConfig);
  const database = firebase.database();
  
  // ✅ Form step logic
  const formSteps = document.querySelectorAll(".form-step");
  const nextBtns = document.querySelectorAll(".next-btn");
  const prevBtns = document.querySelectorAll(".prev-btn");
  const genderBtns = document.querySelectorAll(".gender");
  
  let currentStep = 0;
  let selectedGender = "";
  
  // ✅ Step navigation with validation
  nextBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentStep === 0) {
        const name = document.getElementById("name").value.trim();
        if (!name) {
          alert("Please enter your name.");
          return;
        }
      }
  
      if (currentStep < formSteps.length - 1) {
        formSteps[currentStep].classList.remove("active");
        currentStep++;
        formSteps[currentStep].classList.add("active");
      }
    });
  });
  
  prevBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentStep > 0) {
        formSteps[currentStep].classList.remove("active");
        currentStep--;
        formSteps[currentStep].classList.add("active");
      }
    });
  });
  
  // ✅ Gender select with auto-advance
  genderBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      genderBtns.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedGender = btn.dataset.gender;
  
      if (currentStep < formSteps.length - 1) {
        formSteps[currentStep].classList.remove("active");
        currentStep++;
        formSteps[currentStep].classList.add("active");
      }
    });
  });
  
  
  // ✅ Final submission
document.getElementById("multiStepForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const submitBtn = document.querySelector("#multiStepForm button[type='submit']");

  if (!selectedGender) {
    alert("Please select your gender.");
    return;
  }

  if (!age) {
    alert("Please enter your age.");
    return;
  }

  // Disable button while submitting
  submitBtn.disabled = true;
  const originalButtonText = submitBtn.textContent;
  submitBtn.textContent = "Submitting...";

  // ✅ Submit to Firebase
  database.ref("users").push({
    name: name,
    gender: selectedGender,
    age: age
  }).then(() => {
    // ✅ Save name for home page use
    localStorage.setItem("username", name);

    // ✅ Reset form and button
    this.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = originalButtonText;

    // ✅ Redirect to home page
    window.location.href = "home.html";
  }).catch((error) => {
    console.error("Firebase error:", error);
    alert("Something went wrong!");
    submitBtn.disabled = false;
    submitBtn.textContent = originalButtonText;
  });
});

// ❌ Removed the old global lines:
// document.getElementById("multiStepForm").reset();
// const submitBtn = document.querySelector("#multiStepForm button[type='submit']");
// submitBtn.disabled = true;
// submitBtn.textContent = "Submitting...";
