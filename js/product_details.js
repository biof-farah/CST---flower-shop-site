import { DataModule } from "../modules/data_module.js";
import { DisplayModule } from "../modules/display_module.js";
import { displayUserName } from "../modules/ui.js";

let urlParams = new URLSearchParams(window.location.search);
let productId = parseInt(urlParams.get("id"), 10);
const products = DataModule.getItemById("products");
const product = products.find((item) => item.id == productId);

const displayDetails = () => {
  DisplayModule.displayCount();
  if (!product) {
    return;
  }
  let { rate, count } = product.rating;
  $(".product-image").append(`
        <img src="${product.image}" alt="product image" class="img-fluid" />
      `);
  $(".product-description").append(`
        <h2>${product.title}</h2>
        <div class="mb-2 rating-container">
          <span class="card-text rate-itm mb-2 rating-bar" data-rating="${rate}"></span>
          <span class="card-text">${count} review</span>
        </div>
        <hr />
        <h2>$${product.price}</h2>
        <h6>About this product</h6>
        <p>${product.description}</p>
      `);
  $(".img-fluid").on("mouseenter", function () {
    $(".overlay")
      .css({
        backgroundImage: `url(${$(this).attr("src")})`,
        backgroundSize: "125%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      })
      .removeClass("d-none");
    $(".overlay").height($(".product-description").height());

    $(".product-description").addClass("d-none");
  });

  $(".img-fluid").on("mousemove", function (event) {
    const rect = event.target.getBoundingClientRect();
    const posX = ((event.clientX - rect.x) / rect.width) * 100;
    const posY = ((event.clientY - rect.y) / rect.height) * 100;

    $(".overlay").css({
      backgroundPosition: `${posX}% ${posY}%`,
    });
  });

  $(".img-fluid").on("mouseleave", function () {
    $(".overlay").addClass("d-none").css({
      backgroundImage: "",
      backgroundSize: "",
      backgroundRepeat: "",
      backgroundPosition: "",
    });

    $(".product-description").removeClass("d-none");
  });
  $(".rate-itm").each(function () {
    $(this).rateYo({
      rating: $(this).data("rating"),
      readOnly: true,
      starWidth: "14px",
    });
  });
};

displayDetails();
