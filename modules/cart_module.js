import { displayMessage } from "../modules/ui.js";
import { DisplayModule } from "../modules/display_module.js";
export const CartModule = {
  addToCart(_product) {
    let allUsers = JSON.parse(localStorage.getItem("users_data")) || [];
    let active_user = JSON.parse(localStorage.getItem("users")) || [];
    if (active_user.length == 0) {
      let cart = JSON.parse(localStorage.getItem("main_cart")) || [];
      let existingProduct = cart.some((item) => item.id === _product.id);
      if (existingProduct) {
        displayMessage("Product already in cart!", "red");
      } else {
        cart.push(_product);
        localStorage.setItem("main_cart", JSON.stringify(cart));
        displayMessage("Product added to cart!", "green");
      }
    } else {
      let User_cart = active_user[0].user_info;
      let existingProduct = User_cart.some((item) => item.id === _product.id);
      if (existingProduct) {
        displayMessage("Product already in cart!", "red");
      } else {
        User_cart.push(_product);
        localStorage.setItem("users", JSON.stringify(active_user));
        const index = allUsers.findIndex(
          (user) => user.username === active_user[0].username
        );
        allUsers[index].user_info = [...User_cart];
        localStorage.setItem("users_data", JSON.stringify(allUsers));
        DisplayModule.displayCount();
        displayMessage("Product added to cart!", "green");
      }
    }
  },
  displayitems(arr, $container) {
    arr.forEach((element) => {
      $container.append(`
        <div class="newrow" data-id = ${element.id}>
        <img src="${
          element.image
        }" class="productimage me-sm-2 p-1" alt="product-img">
        <span class="productdetails">
        <p class="productname">${element.title}</p>
        <p class="productcode">${element.category}</p>
        </span>
        <p class="productprice">$${element.price}</p>
        
        <button class="buttonp">+</button>
        <p class="productquantity">${element.quantity}</p>
        <button class="buttonm">-</button>
        <p class="totalprice">$${element.price * element.quantity}</p>
        <button class="buttonx">x</button>
      </div>
  `);
    });
  },
};
