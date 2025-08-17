import { limitAdminAccess } from "../modules/ui.js";
limitAdminAccess();

let products = [];
let requests = [];
const itemsPerPage = 4;
let currentPage = 1;
let activeTab = "products";
let filteredData = [];

// Load products and requests from localStorage
products.push(...(JSON.parse(localStorage.getItem("products")) || []));
requests.push(...(JSON.parse(localStorage.getItem("seller_products")) || []));

// Tab Switching
$("#products-tab").click(() => switchTab("products", products));
$("#requests-tab").click(() => switchTab("requests", requests));

function switchTab(tabName, data) {
  activeTab = tabName;
  currentPage = 1;
  filteredData = [...data];
  $(`#${tabName}-tab`).addClass("active").siblings().removeClass("active");
  renderTable(filteredData, currentPage);
}

function renderTable(data, page) {
  const start = (page - 1) * itemsPerPage;
  const end = page * itemsPerPage;
  const paginatedItems = data.slice(start, end);
  const tableRows = paginatedItems
    .map(
      (item) => `
          <tr data-id = "${item.id}">
            <td>${item.id}</td>
            <td class="prod-title" title="${item.title}">${item.title}</td>
            <td>${item.price}</td>
            <td>
              <button class="btn btn-primary edit">${
                activeTab === "products" ? "Edit" : "Approve"
              }</button>
              <button class="btn btn-danger delete">Delete</button>
            </td>
          </tr>
        `
    )
    .join("");

  $("#data-container").html(`
        <table class="table table-bordered">
          <thead class="table-light">
            <tr>
              <th>${activeTab === "products" ? "Product" : "Request"} ID</th>
              <th>${activeTab === "products" ? "Product" : "Request"} Name</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      `);
  renderPagination(data.length);
}

function renderPagination(totalItems) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginationButtons = Array.from(
    { length: totalPages },
    (_, i) => `
          <li class="page-item ${i + 1 === currentPage ? "active" : ""}">
            <button class="page-link">${i + 1}</button>
          </li>
        `
  ).join("");

  $(".pagination")
    .html(paginationButtons)
    .off("click")
    .on("click", ".page-link", function () {
      currentPage = Number($(this).text());
      renderTable(filteredData, currentPage);
    });
}

$("#search-bar").on("input", function () {
  const searchTerm = $(this).val().toLowerCase();
  const data = activeTab === "products" ? products : requests;

  filteredData = data.filter(
    (item) =>
      item.id.toString().toLowerCase().includes(searchTerm) ||
      item.title.toLowerCase().includes(searchTerm)
  );

  currentPage = 1;
  renderTable(filteredData, currentPage);
});
$("#data-container").on("click", ".edit", function () {
  if (activeTab === "products") {
    const itemID = $($(this).closest("tr")).data("id");
    window.location.href = `edit_product.html?id=${itemID}&&type=product`;
  } else {
    const itemID = $($(this).closest("tr")).data("id");
    window.location.href = `edit_product.html?id=${itemID}&&type=request`;
  }
});
$("#data-container").on("click", ".delete", function () {
  const itemID = $($(this).closest("tr")).data("id");
  const answer = confirm(
    "Are you sure you want to delete this " +
      (activeTab === "products" ? "product" : "request") +
      "?"
  );
  if (answer) {
    if (activeTab === "products") {
      const index = products.findIndex((item) => item.id === itemID);
      if (index !== -1) {
        products.splice(index, 1);
        localStorage.setItem("products", JSON.stringify(products));
      }
    } else {
      const index = requests.findIndex((item) => item.id === itemID);
      console.log(index);
      if (index !== -1) {
        requests.splice(index, 1);
        localStorage.setItem("seller_products", JSON.stringify(requests));
      }
    }
  }
  if (activeTab == "products") {
    renderTable(products, currentPage);
  } else {
    renderTable(requests, currentPage);
  }
});

switchTab("products", products);
