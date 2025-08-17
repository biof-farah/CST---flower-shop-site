import { DataModule } from "../modules/data_module.js";
import { CartModule } from "../modules/cart_module.js";
import { DisplayModule } from "../modules/display_module.js";
import { fillModule } from "../modules/fillLocalStorage.js";
window.addEventListener("load",function(){
  let allUsers = JSON.parse(localStorage.getItem("users_data")) || [];
  let history = JSON.parse(localStorage.getItem("users"))||[];
  let clear = document.getElementById("Clear");
  const main_index = allUsers.findIndex(
    (user) => user.username === history[0].username
  );
  let Main_Hisory = allUsers[main_index].orderhistory;
  let Hisory_Array = history[0].orderhistory;
  if(history.length==1){
   // $("#history").css("display","block");
    displayitems(Hisory_Array, $("#container"));
  }
  else{
    console.log("atia");
  }
  //end of display
  clear.addEventListener("click",function(){
    Hisory_Array.splice(0,Hisory_Array.length);
    Main_Hisory.splice(0,Main_Hisory.length);
    localStorage.setItem("users",JSON.stringify(history));
    localStorage.setItem("users_data",JSON.stringify(allUsers));
    location.reload();
  });//end of click;
  function displayitems(arr, $container) {
    arr.forEach((element) => {
      $container.append(`
        <div class="card mb-4 p-3">
        <div class="row g-3 align-items-center">
          <div class="col-md-4 col-12 text-center">
            <img src="${element.image}" alt="product_image" class="img-fluid rounded" style="max-height:200px; object-fit: cover;">
          </div>
          <div class="col-md-8 col-12">
            <div class="card-body">
              <h5 class="card-title text-primary">Title: ${element.title}</h5>
              <p class="card-text"><strong>Category:</strong> ${element.category}</p>
              <p class="card-text"><strong>Price:</strong> $${element.price}</p>
              <p class="card-text"><strong>Quantity:</strong> ${element.quantity}</p>
              <p class="card-text"><strong>Total Price:</strong> $${element.price * element.quantity}</p>
            </div>
          </div>
        </div>
      </div>
        `);
    });
  }
});
