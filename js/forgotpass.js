// Import statements
import { togglePassword, displayMessage } from "../modules/ui.js";
import { DataModule } from "../modules/data_module.js";

class PasswordReset {
  constructor() {
    this.initializeElements();
    this.setupEventListeners();
    this.resetCode = null;
    this.allUsers = DataModule.getItemById("users_data");
    this.isResetCodeVerified = false;

    // Hide relevant sections initially
    this.hideElements([".success", ".password", ".confirm-password"]);
  }

  initializeElements() {
    // Password toggle buttons
    this.togglePass2 = document.getElementById("togglePassword2");
    this.togglePass3 = document.getElementById("togglePassword3");

    // Form elements
    this.emailInput = $("#email");
    this.newPassInput = $("#new_pass");
    this.rePassInput = $("#re_pass");
    this.resetCodeInput = $("#reset-code");
    this.resetButton = $("#reset");

    // Initialize password toggle functionality
    togglePassword(this.newPassInput[0], this.togglePass2);
    togglePassword(this.rePassInput[0], this.togglePass3);

    this.resetButton.val("Send Reset Code");
  }

  setupEventListeners() {
    this.resetButton.on("click", (e) => this.handleResetProcess(e));
  }

  hideElements(selectors) {
    selectors.forEach((selector) => $(selector).css("display", "none"));
  }

  validatePasswords(password, confirmPassword) {
    if (!password || password.trim().length < 8) {
      displayMessage("Password must be at least 8 characters long", "red");
      return false;
    }

    if (password !== confirmPassword) {
      displayMessage("Passwords do not match", "red");
      return false;
    }

    return true;
  }

  findUserByEmail(email) {
    if (!email || !this.validateEmail(email)) {
      displayMessage("Please enter a valid email address", "red");
      return null;
    }

    const index = this.allUsers.findIndex((user) => user.email === email);
    if (index === -1) {
      displayMessage(
        "This email isn't registered. Please use your registered email.",
        "red"
      );
      return null;
    }

    return index;
  }

  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  generateResetCode(length = 8) {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);

    this.resetCode = Array.from(array)
      .map((num) => characters[num % characters.length])
      .join("");

    localStorage.setItem("resetcode", this.resetCode);
    return this.resetCode;
  }

  async sendResetCode(email) {
    const resetCode = this.generateResetCode();

    try {
      const templateParams = {
        to_email: email,
        reset_code: resetCode,
      };

      const response = await emailjs.send(
        "service_uekarax",
        "template_jkd6v0i",
        templateParams
      );

      displayMessage("Reset code sent to your email", "green");

      // Show reset code input
      this.resetCodeInput.css("display", "block");
    } catch (error) {
      displayMessage("Failed to send reset code. Please try again.", "red");
    }
  }

  verifyResetCode(enteredCode) {
    if (enteredCode !== localStorage.getItem("resetcode")) {
      displayMessage("Invalid reset code", "red");
      return false;
    }

    $(".password").fadeIn("slow");
    $(".confirm-password").fadeIn("slow");
    this.resetButton.val("Reset Password");
    return true;
  }
  validatePassConditions(password) {
    const passRegex =
      /^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passRegex.test(password);
  }

  async handleResetProcess(e) {
    e.preventDefault();

    const email = this.emailInput.val();
    const password = this.newPassInput.val();
    const confirmPassword = this.rePassInput.val();

    // Find user
    const userIndex = this.findUserByEmail(email);
    if (userIndex === null) return;

    // If reset code hasn't been sent yet, send it
    if (!this.resetCode) {
      await this.sendResetCode(email);
      this.resetButton.val("Verify Reset Code");
      return;
    }

    // If reset code hasn't been verified yet, verify it
    if (!this.isResetCodeVerified) {
      const enteredCode = this.resetCodeInput.val();
      this.isResetCodeVerified = this.verifyResetCode(enteredCode);
      return;
    }

    // Only validate passwords after reset code is verified
    if (!this.validatePasswords(password, confirmPassword)) return;
    if (!this.validatePassConditions(password)) {
      displayMessage(
        "Password must contain at least one letter, one number and one special character",
        "red"
      );
      return;
    }
    // Update password
    this.allUsers[userIndex].password = password;
    DataModule.saveToLocalStorage("users_data", this.allUsers);

    $(".signup-content").css("display", "none").fadeOut("slow");
    $(".success")
      .css({
        display: "flex",
      })
      .fadeIn("slow");

    setTimeout(() => {
      window.location.href = "./recent_page.html";
    }, 2000);
  }
}

emailjs.init("ryFAu6qirqCOYjYvs");

$(function () {
  new PasswordReset();
});
