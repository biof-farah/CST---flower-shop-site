import { DataModule } from "../modules/data_module.js";
import { displayMessage } from "../modules/ui.js";

const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get("id"), 10);
const type = urlParams.get("type");
const products = DataModule.getItemById("products");
const requests = DataModule.getItemById("seller_products");

$(".btn-primary").text(
  `${type === "product" ? "Edit Product" : "Approve Product"}`
);
let product;
if (type === "product") {
  product = products.find((item) => item.id === productId);
} else {
  product = requests.find((item) => item.id === productId);
}

if (product) {
  document.getElementById("product-name").textContent = product.title;
  document.getElementById("product-description").textContent =
    product.description;
  document.getElementById(
    "product-price"
  ).textContent = `Price: $ ${product.price}`;
  document.getElementById("product-image").src = product.image;
  document.getElementById("product-name-input").value = product.title;
  document.getElementById("product-description-input").value =
    product.description;
  document.getElementById("product-price-input").value = product.price;
} else {
  displayMessage("Product not found", "red");
}

document
  .getElementById("edit-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const title = document.getElementById("product-name-input").value;
    const description = document.getElementById(
      "product-description-input"
    ).value;
    const price = document.getElementById("product-price-input").value;

    const titlePattern = /^[a-zA-Z0-9\s]{3,50}$/;
    const descriptionPattern = /^.{10,500}$/;
    const pricePattern = /^\d+(\.\d{1,2})?$/;

    if (!titlePattern.test(title)) {
      displayMessage(
        "Invalid product name. It should be 3-50 characters long and contain only letters, numbers, and spaces.",
        "red"
      );
      return;
    }
    if (!descriptionPattern.test(description)) {
      displayMessage(
        "Invalid product description. It should be 10-500 characters long.",
        "red"
      );
      return;
    }
    if (!pricePattern.test(price)) {
      displayMessage(
        "Invalid product price. It should be a valid number with up to two decimal places.",
        "red"
      );
      return;
    }

    const updatedProduct = {
      id: productId,
      title: title,
      description: description,
      price: parseFloat(price),
      image: product.image,
      category: product.category,
      rating: product.rating,
      stock: product.stock,
      inStock: product.inStock,
      quantity: product.quantity,
      seller: product.seller ? product.seller : "Banna",
    };
    if (type == "request") {
      products.push(updatedProduct);
      localStorage.setItem("products", JSON.stringify(products));
      const index = requests.findIndex((item) => item.id === productId);
      requests.splice(index, 1);
      localStorage.setItem("seller_products", JSON.stringify(requests));
    } else if (type == "product") {
      const index = products.findIndex((item) => item.id === productId);
      products[index] = JSON.parse(JSON.stringify(updatedProduct));
      localStorage.setItem("products", JSON.stringify(products));
    }
    displayMessage("Product updated successfully", "green");
    setTimeout(() => {
      window.location.href = "moderate_listings.html";
    }, 2000);
  });
