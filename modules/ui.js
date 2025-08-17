import { DataModule } from "./data_module.js";

export const togglePassword = (passwordField, toggleIcon) => {
  toggleIcon.addEventListener("click", () => {
    const element = toggleIcon.children[0];
    element.classList.toggle("bi-eye");
    const fieldType =
      passwordField.getAttribute("type") === "password" ? "text" : "password";
    passwordField.setAttribute("type", fieldType);
  });
};

export const displayMessage = (message, color) => {
  // Create a container for messages if it doesn't exist
  if ($("#message-container").length === 0) {
    $("body").append(
      '<div id="message-container" style="position: fixed; top: 10px; left: 10px; z-index: 1000;"></div>'
    );
  }

  // Generate the message HTML
  const messageHtml = `<div class="message" style="display: none; padding: 10px; margin-bottom: 5px; color: white; border-radius: 5px;">${message}</div>`;
  $("#message-container").append(messageHtml);

  // Style and animate the message
  const messageDiv = $("#message-container").children(".message").last();
  $(messageDiv)
    .css("background-color", color)
    .fadeIn("slow")
    .delay(2000)
    .fadeOut("slow", function () {
      // Remove the element after fading out
      $(this).remove();
    });
};
export const displayUserName = ($element) => {
  const activeUser = DataModule.getItemById("users");
  if (!activeUser || activeUser.length === 0) {
    $element.text(``);
    return;
  }
  $element.html(
    `Welcome, <span class='username'>${activeUser[0].username}</span>`
  );
  $(".username").css({
    color: "#db875a",
    fontWeight: "bold",
  });
};

export function limitAdminAccess() {
  if (!DataModule.getItemById("admin")) {
    $("body").html(
      '<h1 style="text-align: center; margin-top: 20%;color : red;">You are not authorized to view this page. Please login as an admin to view this page.</h1>'
    );
    setTimeout(() => {
      window.location.href = "admin-login.html";
    }, 3000);
  }
}
export function limitSellerAccess() {
  const activeUser = DataModule.getItemById("users");
  if (
    !activeUser ||
    activeUser.length === 0 ||
    activeUser[0].account_type !== "seller"
  ) {
    $("body").html(
      '<h1 style="text-align: center; margin-top: 20%;color : red;">You are not authorized to view this page. Please login as a seller to view this page.</h1>'
    );
    setTimeout(() => {
      window.location.href = "./recent_page.html";
    }, 3000);
  }
}
export function addModal($element) {
  $element.append(`
      <div
      class="modal fade"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      id="mymodal"
      role="dialog"
      aria-labelledby="dialog_title"
      tabindex="0"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-dialog-centered" role="document">
          <div class="modal-body">
           <section class="sign-in modal-content">
      <div class="container modal-header">
      
        <div class="signin-content">
          <div class="signin-image">
            <figure>
              <img src="images/signin-image.jpg" alt="sing in image" />
            </figure>
            <a href="./signup.html" class="signup-image-link">Create an account</a>
            <a href="./recent_page.html" class="signup-image-link">Home Page</a>
          </div>

          <div class="signin-form">
            <h2 class="form-title">Sign in</h2>
            <form method="POST" class="register-form" id="login-form">
              <div class="form-group">
                <label for="your_name"
                  ><i class="zmdi zmdi-account material-icons-name"></i
                ></label>
                <input
                  type="text"
                  name="your_name"
                  id="your_name"
                  placeholder="Your Name"
                />
              </div>
              <div class="form-group display-flex-center">
                <label for="your_pass"><i class="zmdi zmdi-lock"></i></label>
                <input
                  type="password"
                  name="your_pass"
                  id="your_pass"
                  placeholder="Password"
                />
                <button
                    class="btn btn-outline-secondary"
                    type="button"
                    id="togglePassword"
                  >
                    <i class="bi bi-eye-slash" id="toggleIcon"></i>
                  </button>
              </div>
              <div class="form-group">
                <input
                  type="checkbox"
                  name="remember-me"
                  id="remember-me"
                  class="agree-term"
                />
                <label for="remember-me" class="label-agree-term"
                  ><span><span></span></span>Remember me</label
                >
              </div>
              <div class="form-group form-button">
                <input
                  type="submit"
                  name="signin"
                  id="signin"
                  class="form-submit"
                  value="Log in"
                />
              </div>
            </form>
            <div class="social-login">
              <span class="social-label"></span>
              <ul class="socials">
                <li>
                  <a href="./forgotpassword.html">Forgot password ?</a>
                </li>
                
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
         
        </div>
      </div>
    </div>
      `);
}
