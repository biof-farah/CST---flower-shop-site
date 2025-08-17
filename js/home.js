import { fillModule } from "../modules/fillLocalStorage.js";
import { DisplayModule } from "../modules/display_module.js";
import { DataModule } from "../modules/data_module.js";
import { CartModule } from "../modules/cart_module.js";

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
  const products_1 = products.slice(0, 5);
  const products_2 = products.slice(5, 10);

  DisplayModule.displayCard(products_1, $(".products"));
  DisplayModule.displayCard(products_2, $(".product_best"));
  DisplayModule.displayCount();
}

function isFilled() {
  return localStorage.getItem("products") ? true : false;
}

$("#product_page").click(function () {
  window.open("product_page.html", "_self");
}); //end of click

window.onscroll = function () {
  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    $("#up_arrow").css("display", "block");
  } else {
    $("#up_arrow").css("display", "none");
  }
}; //end of scroll
$("#up_arrow").click(function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}); //end of click

$(".products , .product_best").on("click", ".card", function (e) {
  e.preventDefault();
  if (!e.target.classList.contains("add")) return;
  const products = DataModule.getItemById("products");
  const productId = $(this).data("id");
  const product = products.find((item) => item.id == productId);
  product.date = new Date().toLocaleDateString();
  product.ref = `#${Math.floor(Math.random() * 1000000)}`;
  product.status = "pending";

  CartModule.addToCart(product);
});
$(".products , .product_best").on("click", ".card-title", function (e) {
  e.preventDefault();
  const productId = $(this).closest(".card").data("id");
  window.location.href = `products_details.html?id=${productId}`;
});
initializePage();
