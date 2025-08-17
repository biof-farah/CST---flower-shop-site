import { DisplayModule } from "../modules/display_module.js";
import { displayMessage } from "../modules/ui.js";
DisplayModule.displayCount();
$("#creditCardForm, #paypalForm, #cashForm").addClass("d-none");

$(".payment-method").on("click", function () {
  $(".payment-method").removeClass("active").css("background-color", "#e9e9e9");
  $(this).addClass("active").css("background-color", "#fff");

  const selectedMethod = $(this).find("span").text().trim();

  $("#creditCardForm, #paypalForm, #cashForm").addClass("d-none");
  if (selectedMethod === "Credit Card") {
    $("#creditCardForm").removeClass("d-none");
  } else if (selectedMethod === "PayPal") {
    $("#paypalForm").removeClass("d-none");
  } else if (selectedMethod === "Cash") {
    $("#cashForm").removeClass("d-none");
  }
});

const customerData = JSON.parse(localStorage.getItem("customerData"));

if (customerData) {
  $(".address-details").html(`
      <span>${customerData.firstName} ${customerData.lastName}</span><br />
      <span>${customerData.address}</span><br />
      <span>${customerData.city}, ${customerData.state}, ZIP code: ${customerData.zip}</span><br />
      <span>${customerData.phoneNumber}</span><br />
    `);
}

const submitButton1 = $("#paymentForm1 button[type='submit']");
const submitButton2 = $("#paymentForm2 button[type='submit']");
const submitButton3 = $("#paymentForm3 button[type='submit']");

$(".payment-method").on("click", function () {
  $(".payment-method").removeClass("active").css("background-color", "#e9e9e9");
  $(this).addClass("active").css("background-color", "#fff");

  const selectedMethod = $(this).find("span").text().trim();
  $("#creditCardForm, #paypalForm, #cashForm").addClass("d-none");

  if (selectedMethod === "Credit Card") {
    $("#creditCardForm").removeClass("d-none");
  } else if (selectedMethod === "PayPal") {
    $("#paypalForm").removeClass("d-none");
  } else if (selectedMethod === "Cash") {
    $("#cashForm").removeClass("d-none");
  }
});

function validateForm() {
  const selectedMethod = $(".payment-method.active").find("span").text().trim();
  let isValid = true;
  $(".error-message").remove();

  function isValidString(value) {
    const regex = /^[a-zA-Z\s]+$/;
    return regex.test(value);
  }

  function isValidNumber(value) {
    const regex = /^\d+$/;
    return regex.test(value);
  }

  if (selectedMethod === "Credit Card") {
    const creditCard = $("#creditCard").val().trim();
    const cardHolderName = $("#cardHolderName").val().trim();
    const validThrough = $("#validThrough").val().trim();
    const cvv = $("#cvv").val().trim();

    if (!/^\d{16}$/.test(creditCard)) {
      isValid = false;
      $("#creditCard")
        .addClass("is-invalid")
        .after(
          '<small class="error-message text-danger">Credit Card number must be 16 digits.</small>'
        );
    } else {
      $("#creditCard").removeClass("is-invalid");
    }

    if (!isValidString(cardHolderName)) {
      isValid = false;
      $("#cardHolderName")
        .addClass("is-invalid")
        .after(
          '<small class="error-message text-danger">Cardholder name should contain only letters.</small>'
        );
    } else {
      $("#cardHolderName").removeClass("is-invalid");
    }

    if (!/^\d{2}\/\d{2}$/.test(validThrough)) {
      isValid = false;
      $("#validThrough")
        .addClass("is-invalid")
        .after(
          '<small class="error-message text-danger">Valid Through must be in MM/YY format.</small>'
        );
    } else {
      $("#validThrough").removeClass("is-invalid");
    }

    if (!/^\d{3}$/.test(cvv)) {
      isValid = false;
      $("#cvv")
        .addClass("is-invalid")
        .after(
          '<small class="error-message text-danger">CVV must be 3 digits.</small>'
        );
    } else {
      $("#cvv").removeClass("is-invalid");
    }
  }

  if (selectedMethod === "PayPal") {
    const paypalEmail = $("#paypalEmail").val().trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(paypalEmail)) {
      isValid = false;
      $("#paypalEmail")
        .addClass("is-invalid")
        .after(
          '<small class="error-message text-danger">Enter a valid email address.</small>'
        );
    } else {
      $("#paypalEmail").removeClass("is-invalid");
    }
  }

  return isValid;
}

$(document).ready(function () {
  window.submitOrder = function (event) {
    event.preventDefault();
    if (validateForm()) {
      window.location.href = "thankyou.html";

      const selectedMethod = $(".payment-method.active")
        .find("span")
        .text()
        .trim();
      let paymentData = {};

      if (selectedMethod === "Credit Card") {
        paymentData = {
          creditCard: $("#creditCard").val(),
          cardHolderName: $("#cardHolderName").val(),
          validThrough: $("#validThrough").val(),
          cvv: $("#cvv").val(),
        };
      } else if (selectedMethod === "PayPal") {
        paymentData = {
          paypalEmail: $("#paypalEmail").val(),
        };
      } else {
        paymentData = {
          methodUsed: "cash",
        };
      }
      let allUsers = JSON.parse(localStorage.getItem("users_data")) || [];
      console.log(allUsers);
      let activeUser = JSON.parse(localStorage.getItem("users")) || [];
      console.log(activeUser);

      const customerData =
        JSON.parse(localStorage.getItem("customerData")) || {};
      const cart = activeUser[0].user_info;
      let totalOrders = JSON.parse(localStorage.getItem("totalOrders")) || [];
      const orders = cart.map((product) => {
        product.date = new Date().getDay();
        product.status = "ordered";
        if (product.stock !== undefined && product.quantity !== undefined) {
          product.stock = Math.max(0, product.stock - product.quantity);
        }

        return product;
      });
      totalOrders.push(...orders);
      activeUser[0].user_info = [];
      const index = allUsers.findIndex(
        (user) => user.username === activeUser[0].username
      );
      function history() {
        allUsers[index].user_info.forEach((item) => {
          activeUser[0].orderhistory.push(item);
          allUsers[index].orderhistory.push(item);
        });
      }
      history();
      allUsers[index].user_info = [];
      localStorage.setItem("users_data", JSON.stringify(allUsers));
      localStorage.setItem("users", JSON.stringify(activeUser));
      const products = JSON.parse(localStorage.getItem("products")) || [];
      cart.forEach((cartItem) => {
        const productIndex = products.findIndex(
          (product) => product.id === cartItem.id
        );
        if (productIndex !== -1) {
          const product = products[productIndex];
          if (product.stock !== undefined && cartItem.quantity !== undefined) {
            product.stock = Math.max(0, product.stock - cartItem.quantity);
          }
        }
      });

      localStorage.setItem("products", JSON.stringify(products));
      // const orderData = { ...customerData, ...paymentData, orders };

      // console.log("Final Order Data:", orderData);
      localStorage.setItem("totalOrders", JSON.stringify(totalOrders));
      localStorage.removeItem("cart");
    } else {
      alert(errorMessages.join("\n"), "red");
      e.preventDefault();
    }
  };
});
document.addEventListener("DOMContentLoaded", () => {
  const active_user = JSON.parse(localStorage.getItem("users")) || [];
  const cart = active_user[0].user_info;
  const orderSummaryContainer = document.querySelector(".items");
  const subtotalContainer = document.querySelector(
    ".sub-total span:last-child"
  );
  const totalContainer = document.querySelector(".total span:last-child");
  const shippingPrice = 10; // Static shipping price
  let subtotal = 0;

  orderSummaryContainer.innerHTML = "";
  console.log(cart);
  cart.forEach((item) => {
    const itemElement = document.createElement("div");
    itemElement.classList.add("item", "d-flex", "justify-content-between");
    itemElement.innerHTML = `
      <span>${item.title} (x${item.quantity})</span>
      <span>$${item.totalprice}</span>
    `;
    orderSummaryContainer.appendChild(itemElement);
    subtotal += item.totalprice;
  });

  subtotalContainer.textContent = `$${subtotal}`;
  totalContainer.textContent = `$${subtotal + shippingPrice}`;
});
