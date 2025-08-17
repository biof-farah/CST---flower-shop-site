import { DataModule } from "../modules/data_module.js";
import { CartModule } from "../modules/cart_module.js";

$(document).on("click", "#openNav", function () {
  document.getElementById("mySidebar").style.width = "350px";

  if (active_user.length == 0) {
    $("#noLIplaceholder").css("display", "block");
  }
}); // list opening

$(document).on("click", "#closeNav", function () {
  document.getElementById("mySidebar").style.width = "0";
}); // closing list

var allUsers = JSON.parse(localStorage.getItem("users_data")) || [];
let active_user = JSON.parse(localStorage.getItem("users")) || [];

var userwish = active_user[0] ? active_user[0].user_WL : []; //fetching form storage

//starting the event
$(document).on("click", ".fav", function (e) {
  console.log($(this).parent().parent().parent().data("id")); //test
  e.preventDefault();
  if (active_user.length == 0) {
    return;
  }
  let productId = $(this).parent().parent().parent().data("id"); //getting the item id
  let products = JSON.parse(localStorage.getItem("products")); //fetching the products
  let product = products.find((item) => item.id == productId); //getting the product by id
  let existingProduct = userwish.some((item) => item.id === product.id); //check if the product is already in the list
  if (existingProduct) {
    console.log("product already in your list");
  } else if (product.stock == 0) {
    console.log("product out of stock");
    userwish.push(product); //adding to the code list
    $("#emptyplaceholder").css("display", "none");
    $("#put").append(
      `<div class="wisheditem d-flex" data-id=${product.id}>
                <div class="col-3">
                  <img src=${product.image} class="p-2 w-100">
                </div>
                <div class="col-5">
                <h3 class="text-white"> ${product.title}</h3>
                <p class="text-white">$ ${product.price}</p>
              </div>
        <div class="col-3">
        </div>
                <div class="col-1">
                  <button class="btn text-white buttonx">x</button>
                </div>
              </div>`
    ); //adding in the ui before refreshing
  } else {
    userwish.push(product); //adding to the code list
    $("#emptyplaceholder").css("display", "none");
    $("#put").append(
      `<div class="wisheditem d-flex" data-id=${product.id}>
                <div class="col-3">
                  <img src=${product.image} class="p-2 w-100">
                </div>
                <div class="col-5">
                <h3 class="text-white"> ${product.title}</h3>
                <p class="text-white">$ ${product.price}</p>
              </div>
        <div class="col-3">
            <button href="#" class="btn btn-white border border-white add text-white">Add to cart</button>
        </div>
                <div class="col-1">
                  <button class="btn text-white buttonx">x</button>
                </div>
              </div>`
    ); //adding in the ui before refreshing
  }
  console.log(userwish);
  active_user[0].user_WL = userwish;
  localStorage.setItem("users", JSON.stringify(active_user)); //updating in the active user(storage)

  for (var i in allUsers) {
    if (allUsers[i].username == active_user[0].username)
      allUsers[i].user_WL = [...active_user[0].user_WL];
  }

  localStorage.setItem("users_data", JSON.stringify(allUsers)); //updating in the alluseres (storage)
}); //end of event

if (active_user.length == 0) {
  $("#noLIplaceholder").css("display", "block");
} else if (userwish.length == 0) {
  $("#emptyplaceholder").css("display", "block");
}
userwish.forEach(function displayWL(element) {
  $("#put").append(
    `<div class="wisheditem d-flex" data-id=${element.id}>
        <div class="col-3">
          <img src=${element.image} class="p-2 w-100">
        </div>
        <div class="col-5">
        <h3 class="text-white"> ${element.title}</h3>
        <p class="text-white">$ ${element.price}</p>
      </div>
        <div class="col-3">
            <button href="#" class="btn btn-white border border-white add addlist text-white">Add to cart</button>
        </div>
        <div class="col-1">
          <button class="btn text-white buttonx">x</button>
        </div>
      </div>`
  ); //displaying perminent items from code list
});

//displaying the items

$("#put").on("click", ".buttonx", function () {
  active_user = JSON.parse(localStorage.getItem("users")) || []; //fetching form storage (after any cart adding)

  const id = $(this).parent().parent().data("id");
  console.log("kkk");
  $(this).parent().parent().remove(); //delete from ui before refreshing

  userwish = userwish.filter((item) => item.id != id);
  active_user[0].user_WL = userwish;
  localStorage.setItem("users", JSON.stringify(active_user)); //delete from the active user wislist

  for (let i in allUsers) {
    if (allUsers[i].username == active_user[0].username)
      allUsers[i].user_WL = [...active_user[0].user_WL];
  }

  localStorage.setItem("users_data", JSON.stringify(allUsers)); //delete from the alluseres

  if (userwish.length == 0) {
    $("#emptyplaceholder").css("display", "block");
  }
}); //deleting the items

const products = DataModule.getItemById("products");
$("#put").on("click", ".wisheditem", function (e) {
  e.preventDefault();
  if (!e.target.classList.contains("add")) return;
  const productId = $(this).data("id");
  const product = products.find((item) => item.id == productId);
  product.date = new Date().toLocaleDateString();
  product.ref = `#${Math.floor(Math.random() * 1000000)}`;
  product.status = "pending";

  CartModule.addToCart(product);
});
