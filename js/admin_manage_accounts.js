import { limitAdminAccess } from "../modules/ui.js";
limitAdminAccess();

const rowsPerPage = 4;
let currentPage = 1;

function loadUsersFromLocalStorage() {
  const localStorageUsers =
    JSON.parse(localStorage.getItem("users_data")) || [];
  return localStorageUsers.map((user) => ({
    username: user.username || "N/A",
    email: user.email || "N/A",
    account_type: user.account_type
      ? user.account_type.charAt(0).toUpperCase() + user.account_type.slice(1)
      : "N/A",
    signUpDate: user.signUpDate || "N/A",
    signUpTime: user.signUpTime || "N/A",
  }));
}

let users = loadUsersFromLocalStorage();

function updateStats() {
  const totalUsers = users.length;

  document.getElementById("total-users").textContent = totalUsers;
}

function renderTable(page) {
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedUsers = users.slice(start, end);

  const tableBody = document.getElementById("user-table");
  tableBody.innerHTML = "";

  paginatedUsers.forEach((user, index) => {
    const row = `<tr>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.account_type}</td>
            <td>
                <button class="btn btn-info btn-sm view-details" data-index="${
                  start + index
                }" data-bs-toggle="modal" data-bs-target="#userDetailsModal">View</button>
                <button class="btn btn-danger btn-sm delete-user" data-index="${
                  start + index
                }">Delete</button>
            </td>
        </tr>`;
    tableBody.innerHTML += row;
  });
}

function filterUsers(searchTerm) {
  return users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm) ||
      user.account_type.toLowerCase().includes(searchTerm)
  );
}

function renderFilteredUsers(searchTerm) {
  const filteredUsers = filterUsers(searchTerm);
  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedUsers = filteredUsers.slice(start, end);

  const tableBody = document.getElementById("user-table");
  tableBody.innerHTML = "";

  paginatedUsers.forEach((user, index) => {
    const row = `<tr>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.account_type}</td>
            <td>
                <button class="btn btn-info btn-sm view-details" data-index="${index}" data-bs-toggle="modal" data-bs-target="#userDetailsModal">View</button>
                <button class="btn btn-danger btn-sm delete-user" data-index="${index}">Delete</button>
            </td>
        </tr>`;
    tableBody.innerHTML += row;
  });

  renderPagination(filteredUsers);
}

function renderPagination(filteredUsers) {
  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    const li = document.createElement("li");
    li.className = "page-item " + (i === currentPage ? "active" : "");
    li.innerHTML = `<button class="page-link">${i}</button>`;
    li.addEventListener("click", () => {
      currentPage = i;
      renderFilteredUsers($("#search").val().toLowerCase());
    });
    pagination.appendChild(li);
  }
}

$(document).ready(function () {
  updateStats();
  renderTable(currentPage);
  renderPagination(users);

  $("#search").on("input", function () {
    const searchTerm = $(this).val().toLowerCase();
    currentPage = 1;
    renderFilteredUsers(searchTerm);
  });

  $(document).on("click", ".delete-user", function () {
    const userIndex = $(this).data("index");

    users.splice(userIndex, 1);

    localStorage.setItem("users_data", JSON.stringify(users));

    renderFilteredUsers($("#search").val().toLowerCase());

    updateStats();
  });

  $(document).on("click", ".view-details", function () {
    const userIndex = $(this).data("index");
    const user = users[userIndex];
    $("#modal-name").text(user.username);
    $("#modal-email").text(user.email);
    $("#modal-role").text(user.account_type);
    $("#modal-time").text(user.signUpTime);
    $("#modal-date").text(user.signUpDate);
  });

  $("#logout").on("click", function () {
    localStorage.removeItem("admin");
    window.location.href = "admin-login.html";
  });
});
