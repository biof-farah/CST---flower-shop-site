import { limitAdminAccess } from "../modules/ui.js";
import { displayMessage } from "../modules/ui.js";
limitAdminAccess();
const storedCredentials = JSON.parse(localStorage.getItem("adminCredentials"));
console.log("Retrieved storedCredentials:", storedCredentials);

$("#reset-password-form").submit(function (e) {
  e.preventDefault();

  const oldPassword = $("#old-password").val();
  const newPassword = $("#new-password").val();
  console.log("Old password entered:", oldPassword);
  console.log("New password:", newPassword);

  if (storedCredentials) {
    if (storedCredentials.password === oldPassword) {
      storedCredentials.password = newPassword;
      console.log("Updated storedCredentials:", storedCredentials);

      localStorage.setItem(
        "adminCredentials",
        JSON.stringify(storedCredentials)
      );

      const updatedCredentials = JSON.parse(
        localStorage.getItem("adminCredentials")
      );
      console.log("Updated credentials in localStorage:", updatedCredentials);

      $("#success-message")
        .removeClass("d-none")
        .text("Password reset successful!");

      setTimeout(() => {
        window.location.href = "admin-login.html";
      }, 2000);
    } else {
      displayMessage(
        "The old password you entered is incorrect. Please try again.",
        "red"
      );
    }
  } else {
    displayMessage("No admin credentials found in local storage.", "red");
  }
});
