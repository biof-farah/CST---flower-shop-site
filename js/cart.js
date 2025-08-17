import { CartModule } from "../modules/cart_module.js";
import { DataModule } from "../modules/data_module.js";
import { DisplayModule } from "../modules/display_module.js";
import { addModal } from "../modules/ui.js";

let cart = DataModule.getItemById("main_cart") || [];
let allUsers = DataModule.getItemById("users_data") || [];
let active_user = DataModule.getItemById("users") || [];
DisplayModule.displayCount();

if (active_user.length == 0) {
  CartModule.displayitems(cart, $("#cart"));
} else {
  let User_cart = active_user[0].user_info;
  CartModule.displayitems(User_cart, $("#cart"));
}
$("#count").text(cart.length);
$(".buttonx").on("click", function () {
  const id = $(this).parent().data("id");
  $(this).parent().remove();
  if (active_user.length == 0) {
    cart = cart.filter((item) => item.id !== id);
    DataModule.saveToLocalStorage("main_cart", cart);
  } else {
    let User_cart = active_user[0].user_info;
    User_cart = User_cart.filter((item) => item.id !== id);
    active_user[0].user_info = [...User_cart];
    localStorage.setItem("users", JSON.stringify(active_user));
    DisplayModule.displayCount();
    const index = allUsers.findIndex(
      (user) => user.username === active_user[0].username
    );
    allUsers[index].user_info = [...User_cart];
    localStorage.setItem("users_data", JSON.stringify(allUsers));
  }
  $("#count").text(cart.length);
  if (active_user.length == 0) {
    if (JSON.parse(localStorage.getItem("main_cart")).length == 0) {
      $("#placeholder").css("display", "block");
      document.getElementById("checkout").disabled = true;
    }
  } else if (
    JSON.parse(localStorage.getItem("users"))[0].user_info.length == 0
  ) {
    $("#placeholder").css("display", "block");
    document.getElementById("checkout").disabled = true;
  } //disable checkout button if cart is empty on deleting
  //display the empty cart place holder on deleting
}); //detele product

//intial for increasing quantity
$("#cart").on("click", ".buttonp", function () {
  let products = DataModule.getItemById("products");
  const id = $(this).parent().data("id");
  const quantity = $(this).next().text();
  let productstock = 0;
  for (var l in products) {
    if (id == products[l].id) productstock = products[l].stock;
  }
  if (quantity >= productstock) return;
  $(this)
    .next()
    .text(parseInt(quantity) + 1);
  const p = $(this).parent().children(".productprice").text().slice(1);
  $(this)
    .parent()
    .children(".totalprice")
    .text(`$ ${p * (parseInt(quantity) + 1)}`);
  let User_cart = active_user[0].user_info;
  const index = User_cart.findIndex((item) => item.id === id);
  if (index !== -1) {
    User_cart[index].quantity += 1;
  }
  localStorage.setItem("users", JSON.stringify(active_user));
  const userIndex = allUsers.findIndex(
    (user) => user.username === active_user[0].username
  );
  if (userIndex !== -1) {
    const userCart = allUsers[userIndex].user_info;
    const productIndex = userCart.findIndex((item) => item.id === id);
    if (productIndex !== -1) {
      userCart[productIndex].quantity += 1;
      allUsers[userIndex].user_info = [...userCart];
      localStorage.setItem("users_data", JSON.stringify(allUsers));
    }
  }

  updatetoalprice(); //calling update in storage fun
}); //end of increase quanitity

$("#cart").on("click", ".buttonm", function () {
  const id = $(this).parent().data("id");
  const quantity = $(this).prev().text();
  if (parseInt(quantity) === 1) {
    return;
  }
  $(this)
    .prev()
    .text(parseInt(quantity) - 1);
  const p = $(this).parent().children(".productprice").text().slice(1);
  $(this)
    .parent()
    .children(".totalprice")
    .text(`$ ${p * (parseInt(quantity) - 1)}`);
  let User_cart = active_user[0].user_info;
  const index = User_cart.findIndex((item) => item.id === id);
  if (index !== -1) {
    User_cart[index].quantity -= 1;
  }
  localStorage.setItem("users", JSON.stringify(active_user));
  const userIndex = allUsers.findIndex(
    (user) => user.username === active_user[0].username
  );
  if (userIndex !== -1) {
    const userCart = allUsers[userIndex].user_info;
    const productIndex = userCart.findIndex((item) => item.id === id);
    if (productIndex !== -1) {
      userCart[productIndex].quantity -= 1;
      allUsers[userIndex].user_info = [...userCart];
      localStorage.setItem("users_data", JSON.stringify(allUsers));
    }
  }
  updatetoalprice(); //calling update in storage fun
});

function updatetoalprice() {
  let active_cart = active_user[0].user_info;
  const userIndex = allUsers.findIndex(
    (user) => user.username === active_user[0].username
  );
  for (let c = 0; c < active_cart.length; c++) {
    let Iprice = active_cart[c].price;
    let Iquant = active_cart[c].quantity;
    active_cart[c].totalprice = Iprice * Iquant;
    // console.log(active_cart[c].totalprice);
  }
  active_user[0].user_info = [...active_cart];
  localStorage.setItem("users", JSON.stringify(active_user));
  if (userIndex !== -1) {
    const userCart = allUsers[userIndex].user_info;
    for (let c = 0; c < userCart.length; c++) {
      let Iprice = userCart[c].price;
      let Iquant = userCart[c].quantity;
      userCart[c].totalprice = Iprice * Iquant;
      // console.log(active_cart[c].totalprice);
    }
    allUsers[userIndex].user_info = [...userCart];
    localStorage.setItem("users_data", JSON.stringify(allUsers));
  }
}
$("#checkout").on("click", function (e) {
  e.preventDefault();
  if (active_user.length == 0) {
    $("#login").trigger("click");
  } else {
    updatetoalprice();
    window.location.href = "./customer_details.html";
  }
});

if (active_user.length == 0) {
  if (JSON.parse(localStorage.getItem("main_cart")).length == 0) {
    $("#placeholder").css("display", "block");
    document.getElementById("checkout").disabled = true;
  }
} else if (JSON.parse(localStorage.getItem("users"))[0].user_info.length == 0) {
  $("#placeholder").css("display", "block");
  document.getElementById("checkout").disabled = true;
}
