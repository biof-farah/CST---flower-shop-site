import {
  isPasswordValid,
  isEmailValid,
  isUsernameValid,
  isConfirmed,
  isTermsChecked,
  isAccountSelected,
  validateField,
} from "../modules/validation.js";

import { togglePassword, displayMessage } from "../modules/ui.js";
import { storeUniqueObject } from "../modules/storage.js";

// selections
const username = document.getElementById("name");
const password = document.getElementById("pass");
const email = document.getElementById("email");
const submit = document.getElementById("signup");
const confirm = document.getElementById("re_pass");
const type = document.getElementById("type");
const terms = document.getElementById("agree-term");
const passwordConditionsDiv = document.getElementById("password-conditions");
const togglePass = document.getElementById("togglePassword");
const togglePass2 = document.getElementById("togglePassword2");

togglePassword(password, togglePass);
togglePassword(confirm, togglePass2);

username.addEventListener("blur", () =>
  validateField(username, () => isUsernameValid(username.value))
);
email.addEventListener("blur", () =>
  validateField(email, () => isEmailValid(email.value))
);
password.addEventListener("blur", () =>
  validateField(password, () => isPasswordValid(password.value))
);
confirm.addEventListener("blur", () =>
  validateField(confirm, () => isConfirmed(password.value, confirm.value))
);
type.addEventListener("blur", () =>
  validateField(type, () => isAccountSelected(type))
);
terms.addEventListener("change", () => validateField(terms, isTermsChecked));

document.getElementById("register-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const now = new Date();
  if (
    isUsernameValid(username.value) &&
    isEmailValid(email.value) &&
    isPasswordValid(password.value) &&
    isConfirmed(password.value, confirm.value) &&
    isAccountSelected(type) &&
    isTermsChecked(terms)
  ) {
    let typeofaccount = $("#type option:selected").val();
    const formData = {
      username: username.value,
      email: email.value,
      password: password.value,
      account_type: type.value,
      signUpDate: now.toLocaleDateString(),
      signUpTime: now.toLocaleTimeString(),
      user_info: store_cart_data(),
      orderhistory: [],
      user_WL: [],
    };
    if (storeUniqueObject("users_data", formData)) {
      displayMessage("User added successfully!", "green");
      setTimeout(() => {
        window.location.href = "./recent_page.html";
      }, 2000);
      e.target.reset();
      [username, email, password, confirm].forEach((field) => {
        field.classList.remove("is-valid");
        field.classList.remove("is-invalid");
      });
      type.classList.remove("is-valid");
      submit.disabled = true;
    } else {
      displayMessage("This user already exists", "red");
      [username, email].forEach((field) => field.classList.add("is-invalid"));
    }
  } else {
    e.preventDefault();
    displayMessage("Please fill all the fields", "red");
  }
});

let store_cart_data = function () {
  let typeofaccount = $("#type option:selected").val();
  let array = [];
  let card = JSON.parse(localStorage.getItem("main_cart")) || [];
  let logindornot = JSON.parse(localStorage.getItem("users")) || [];
  if (typeofaccount == "customer" && logindornot == 0) {
    card.forEach((item) => array.push(item));
    localStorage.removeItem("main_cart");
    return array;
  } else if (typeofaccount == "seller" && logindornot.length == 0) {
    return console.log("we need orders array");
  }
};

const passwordConditions = {
  length: document.getElementById("length-condition"),
  lowercase: document.getElementById("lowercase-condition"),
  number: document.getElementById("number-condition"),
  specialChar: document.getElementById("special-char-condition"),
};

const validatePasswordConditions = (password) => {
  const conditions = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  // Update the checklist
  for (const [key, element] of Object.entries(passwordConditions)) {
    if (conditions[key]) {
      element.classList.add("valid");
      element.classList.remove("invalid");
    } else {
      element.classList.add("invalid");
      element.classList.remove("valid");
    }
  }
};
password.addEventListener("focus", () => {
  passwordConditionsDiv.style.display = "block";
});

password.addEventListener("blur", () => {
  setTimeout(() => {
    passwordConditionsDiv.style.display = "none";
  }, 100);
});
password.addEventListener("input", () => {
  validatePasswordConditions(password.value);
});
