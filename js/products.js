import { DataModule } from "../modules/data_module.js";
import { CartModule } from "../modules/cart_module.js";
import { DisplayModule } from "../modules/display_module.js";
import { fillModule } from "../modules/fillLocalStorage.js";
import { displayUserName } from "../modules/ui.js";

async function initializePage() {
  if (!isFilled()) {
    try {
      await fillModule.fillLocalStorage();
    } catch (error) {
      console.error("Failed to fetch products:", error);
      return;
    }
  }
  const products = DataModule.getItemById("products");
  DisplayModule.displayCard(products, $(".card-container"));
  DisplayModule.displayCount();
  displayUserName($("#username"));
}

const products = DataModule.getItemById("products");
$(".card-container").on("click", ".card", function (e) {
  e.preventDefault();
  if (!e.target.classList.contains("add")) return;
  const productId = $(this).data("id");
  const product = products.find((item) => item.id == productId);
  product.date = new Date().toLocaleDateString();
  product.ref = `#${Math.floor(Math.random() * 1000000)}`;
  product.status = "pending";

  CartModule.addToCart(product);
});
$(".card-container").on("click", ".card-title", function (e) {
  e.preventDefault();
  const productId = $(this).closest(".card").data("id");
  const products = DataModule.getItemById("products");
  let index = products.findIndex((item) => item.id == productId);
  products[index].views++;
  DataModule.saveToLocalStorage("products", products);
  window.location.href = `products_details.html?id=${productId}`;
});
function isFilled() {
  return localStorage.getItem("products") ? true : false;
}
let filteredData = [];
$("#search-bar").on("input", function () {
  const searchTerm = $(this).val().toLowerCase();
  const data = DataModule.getItemById("products");
  filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(searchTerm)
  );
  DisplayModule.displayCard(filteredData, $(".card-container"));
  if (filteredData.length === 0) {
    $(".card-container").html(
      '<h1 class="text-center mt-5">Product not Found</h1>'
    );
    $(".card-container").addClass("not-found");
  } else {
    $(".card-container").removeClass("not-found");
  }
});

initializePage();
