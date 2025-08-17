import { DataModule } from "../modules/data_module.js";
import { limitSellerAccess } from "../modules/ui.js";

limitSellerAccess();
let product = {};
let image;
$("#validationCustom04").on("change", (event) => {
  const file = event.target.files[0]; // Get the selected file

  if (file && file.type.startsWith("image/")) {
    const reader = new FileReader();

    reader.onload = (e) => {
      image = e.target.result;
    };

    reader.readAsDataURL(file);
  }
});

// Handle form submission
const Products = JSON.parse(localStorage.getItem("products")) || [];

$(".btn-primary").on("click", function (e) {
  e.preventDefault(); // Prevent form submission

  let seller_products =
    JSON.parse(localStorage.getItem("seller_products")) || [];
  let isValid = true;

  const product = {};

  // Validate Product Title
  const title = $("#validationCustom01");
  if (!title.val().trim()) {
    title.addClass("is-invalid");
    isValid = false;
  } else {
    title.removeClass("is-invalid").addClass("is-valid");
    product.title = title.val().trim();
  }

  // Validate Category
  const category = $("#validationCustom02");
  if (category.val() === "Select category") {
    category.addClass("is-invalid");
    isValid = false;
  } else {
    category.removeClass("is-invalid").addClass("is-valid");
    product.category = category.val();
  }

  // Validate Description
  const description = $("#validationCustomUsername");
  if (!description.val().trim()) {
    description.addClass("is-invalid");
    isValid = false;
  } else {
    description.removeClass("is-invalid").addClass("is-valid");
    product.description = description.val().trim();
  }

  // Validate Price (Positive number with optional decimals)
  const price = $("#validationCustom03");
  if (!/^\d+(\.\d{1,2})?$/.test(price.val().trim())) {
    price.addClass("is-invalid");
    isValid = false;
  } else {
    price.removeClass("is-invalid").addClass("is-valid");
    product.price = parseFloat(price.val().trim());
  }

  // Validate Stock (Integer only)
  const stock = $("#stock");
  if (!/^\d+$/.test(stock.val().trim())) {
    stock.addClass("is-invalid");
    isValid = false;
  } else {
    stock.removeClass("is-invalid").addClass("is-valid");
    product.stock = parseInt(stock.val().trim(), 10);
  }

  // Validate File Input
  const fileInput = $("#validationCustom04");
  if (!fileInput[0].files.length) {
    fileInput.addClass("is-invalid");
    isValid = false;
  } else {
    fileInput.removeClass("is-invalid").addClass("is-valid");
    product.image = image;
  }

  // Validate Terms Checkbox
  const terms = $("#invalidCheck");
  if (!terms.is(":checked")) {
    terms.addClass("is-invalid");
    isValid = false;
  } else {
    terms.removeClass("is-invalid").addClass("is-valid");
  }

  if (isValid) {
    // Assign other product details
    const curerntProducts = DataModule.getItemById("products");
    const orderStack = JSON.parse(localStorage.getItem("orderStack")) || [];
    const activeUser = DataModule.getItemById("users");
    const allProducts = [...curerntProducts, ...orderStack];
    const maxId = allProducts.reduce(
      (max, item) => Math.max(max, item.id || 0),
      0
    );
    product.id = maxId + 1;
    product.rating = { rate: 0, count: 0 };
    product.seller = activeUser[0].username;
    product.stock = Number(stock.val());
    product.inStock = stock.val() > 0 ? true : false;
    product.quantity = 1;
    seller_products.push(product);
    localStorage.setItem("seller_products", JSON.stringify(seller_products));

    $(".needs-validation")[0].reset();
    $(".form-control, .form-check-input").removeClass("is-valid is-invalid");

    showToast("Product added and waiting for approval!", "success");
  } else {
    showToast("Please provide product details", "danger");
  }
});

function showToast(message, type) {
  const notification = $("#notification");
  const toast = `
    <div class="toast align-items-center text-bg-${type} border-0" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>`;
  notification.append(toast);

  const newToast = notification.children(".toast").last();
  const bootstrapToast = new bootstrap.Toast(newToast[0]);
  bootstrapToast.show();

  // Automatically remove toast from DOM after hidden
  newToast.on("hidden.bs.toast", function () {
    $(this).remove();
  });
}
