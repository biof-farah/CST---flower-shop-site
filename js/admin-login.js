import { DataModule } from "../modules/data_module.js";
import { displayMessage } from "../modules/ui.js";

function createAdmin() {
  const existingCredentials = JSON.parse(
    localStorage.getItem("adminCredentials")
  );
  if (existingCredentials) {
    return existingCredentials;
  }

  const adminCredentials = {
    email: "admin@example.com",
    password: "password123",
  };

  localStorage.setItem("adminCredentials", JSON.stringify(adminCredentials));

  return adminCredentials;
}

const adminCredentials = createAdmin();

$("#admin-login-form").submit(function (e) {
  e.preventDefault();

  const emailinput = $("#email").val();
  const passwordinput = $("#password").val();

  const storedCredentials = JSON.parse(
    localStorage.getItem("adminCredentials")
  );

  if (
    emailinput === storedCredentials.email &&
    passwordinput === storedCredentials.password
  ) {
    DataModule.saveToLocalStorage("admin", true);
    displayMessage("Login successful!", "green");
    window.location.href = "admin-dashboard.html";
  } else {
    displayMessage("Invalid credentials. Please try again.", "red");
    $("#error-message").removeClass("d-none");
  }
});
