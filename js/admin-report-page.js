import { limitAdminAccess } from "../modules/ui.js";
limitAdminAccess();

const feedbackData = JSON.parse(localStorage.getItem("customerfeedback")) || [];
const $reportTableBody = $("#reportTableBody");

if (feedbackData.length === 0) {
  $reportTableBody.append(
    `<tr>
                <td colspan="4" class="text-center">No feedback or complaints available.</td>
            </tr>`
  );
} else {
  feedbackData.forEach((e, index) => {
    $reportTableBody.append(
      `<tr>
                <td>${index + 1}</td>
                <td>${e.customer_name}</td>
                <td>${e.customer_email}</td>
                <td>${e.customer_message}</td>
            </tr>`
    );
  });
}

$("#logout").on("click", function () {
  localStorage.removeItem("admin");
  window.location.href = "admin-login.html";
});
