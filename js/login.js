import { togglePassword, displayUserName } from "../modules/ui.js";
import { DisplayModule } from "../modules/display_module.js";
import { addModal } from "../modules/ui.js";
import { DataModule } from "../modules/data_module.js";
import { displayMessage } from "../modules/ui.js";

//-----------show and hide password------

if (DataModule.getItemById("users")) {
  $("#login").addClass("d-none");
  $("#logout").removeClass("d-none");
  $(".activeuser").css("display", "block");
}
$("#login").on("click", function (e) {
  addModal($(".main-content"));
  DisplayModule.showModal($("#mymodal"));
  let username = document.getElementById("your_name");
  let password = document.getElementById("your_pass");
  const toggle = document.getElementById("togglePassword");
  togglePassword(password, toggle);
  document
    .getElementById("login-form")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      let user_data = {
        username: username.value,
        password: password.value,
      };
      getdata("users_data", user_data);
      this.reset();
    }); //end of submit
});
//---------check for login informations---------

let users_data = JSON.parse(localStorage.getItem("users_data")) || [];
function getdata(key, userloginInfo) {
  let userData = JSON.parse(localStorage.getItem(key)) || [];
  let isExist = userData.some(
    (item) =>
      (item.username === userloginInfo.username) &
      (item.password === userloginInfo.password)
  );
  if (isExist) {
    let user_object = users_data.find(
      (item) => item.username === userloginInfo.username
    );
    usernames("users", user_object);
    displayUserName($("#username"));
    $(".activeuser").css("display", "block");
    $("#mymodal").modal("hide");
    $("#login").addClass("d-none");
    $("#logout").removeClass("d-none");

    if (user_object.account_type === "customer") {
      // window.location.href = "./recent_page.html";
      window.location.reload();
    } else {
      window.location.href = "./dashboard.html";
    }
  } else {
    // displayMessage("please check user name or password", "red");
    alert("please check user name or password");
  }
}
//-------------store only username in localstorage-----------
function usernames(key, data) {
  let users = DataModule.getItemById(key) || [];
  let isloged = users.some((item) => item.username === data.username);
  if (!isloged) {
    users.push(data);
    localStorage.setItem(key, JSON.stringify(users));
  } else {
    displayMessage("your are already signed in", "red");
  }
}

$("#logout").click(function (e) {
  localStorage.removeItem("users");
  $(".activeuser").css("display", "none");
  window.location.href = "./recent_page.html";
}); //end of logout

displayUserName($("#username"));
