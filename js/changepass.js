import { togglePassword, displayMessage } from "../modules/ui.js";
import { storeUniqueObject } from "../modules/storage.js";

let username = document.getElementById("name");
let password = document.getElementById("current_pass");
let confirm = document.getElementById("new_pass");
let confirmed = document.getElementById("re_pass");
let confirmbtn = document.getElementById("reset");
const togglePass = document.getElementById("togglePassword");
const togglePass2 = document.getElementById("togglePassword2");
const togglePass3 = document.getElementById("togglePassword3");
let user_Data = JSON.parse(localStorage.getItem("users")) || [];
let allUsers = JSON.parse(localStorage.getItem("users_data")) || [];
let rest_email = user_Data[0].username;
$(".success").css("display", "none");
togglePassword(password, togglePass);
togglePassword(confirm, togglePass2);
togglePassword(confirmed, togglePass3);
function isconfirmed() {
  return confirm.value == confirmed.value;
}
function ispasswardvalid() {
  return /^(?=.*?[0-9])(?=.*?[A-Za-z]).{8,32}$/.test(confirm.value);
}
function check_username() {
  return username.value == rest_email;
}
function isCorrect() {
  return password.value == user_Data[0].password;
}
username.addEventListener("blur", function () {
  if (!check_username()) {
    this.classList.add("is-invalid");
    this.classList.remove("is-valid");
    password.disabled = true;
    confirm.disabled = true;
  } else {
    this.classList.add("is-valid");
    this.classList.remove("is-invalid");
    password.disabled = false;
    confirm.disabled = false;
  }
});

password.addEventListener("blur", function () {
  if (!ispasswardvalid()) {
    this.classList.add("is-invalid");
    this.classList.remove("is-valid");
  } else {
    this.classList.add("is-valid");
    this.classList.remove("is-invalid");
  }
});
confirm.addEventListener("blur", function () {
  if (!isconfirmed()) {
    this.classList.add("is-invalid");
    this.classList.remove("is-valid");
  } else {
    this.classList.add("is-valid");
    this.classList.remove("is-invalid");
  }
});
confirmbtn.addEventListener("click", function (e) {
  e.preventDefault();
  if (
    !isconfirmed() ||
    !ispasswardvalid() ||
    !check_username() ||
    !isCorrect()
  ) {
    displayMessage("please enter valid username" + " or password", "red");
    return;
  } else {
    user_Data[0].password = confirm.value;
    localStorage.setItem("users", JSON.stringify(user_Data));
    const index = allUsers.findIndex(
      (user) => user.username === user_Data[0].username
    );
    allUsers[index].password = confirm.value;
    localStorage.setItem("users_data", JSON.stringify(allUsers));
    displayMessage("password changed successfully", "green");
    $(".signup-content").css("display", "none").fadeOut("slow");
    $(".success").css("display", "none").fadeIn("slow");
    localStorage.removeItem("users");
    setTimeout(() => {
      window.location.href = "recent_page.html";
    }, 3000);
  }
}); //end of click
// $("#confirmbtn").css("display", "none").fadeIn("slow");
// $("#backtologin").css("display", "none").fadeIn("slow");
// this.localStorage.removeItem("users");
