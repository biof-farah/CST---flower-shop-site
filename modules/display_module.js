import { DataModule } from "./data_module.js";

export const DisplayModule = {
  displayCard(arr, $element) {
    $element.empty();
    arr.forEach((item) => {
      let { rate } = item.rating;
      if (item.stock === 0) {
        $element.append(`
        <div class="card p-2" style="width: 14rem;" data-id=${item.id}>
          <div class='img-container'>
            <img src="${item.image}" class="card-img-top" alt="product-img">
          </div>
          <div class="card-body">
            <a href="products_details.html?id=${
              item.id
            }" class="card-title h5 text-decoration-none mb-1">${item.title}</a>
            <p class="card-text category mb-1">${item.category}</p>
            <span class='card-text rate-itm mb-2' data-rating="${rate}"></span>
            <p class="card-text">${this.getPrice(item.price)}</p>
            <p class='text-danger'>Out Of Stock</p>
            <a class='fav-container'><i class="far fa-heart nav-link fav ps-5"></i></a>
          </div>
        </div>
      `);
      } else {
        $element.append(`
        <div class="card p-2" style="width: 14rem;" data-id=${item.id}>
          <div class='img-container'>
            <img src="${item.image}" class="card-img-top" alt="product-img">
          </div>
          <div class="card-body">
            <a href="products_details.html?id=${
              item.id
            }" class="card-title h5 text-decoration-none mb-1">${item.title}</a>
            <p class="card-text text-muted category mb-1">${item.category}</p>
            <span class='card-text rate-itm mb-2' data-rating="${rate}"></span>
            <p class="card-text">${this.getPrice(item.price)}</p>
            <a href="#" class="btn btn-white border border-black add">Add to cart</a>
            <a class='fav-container'><i class="far fa-heart fa-whish nav-link fav ps-5"></i></a>
          </div>
        </div>
      `);
      }
      $(".rate-itm").rateYo({
        rating: rate,
        readOnly: true,
        starWidth: "16px",
      });
    });

    $("footer").removeClass("hidden");
  },
  getPrice(price) {
    let priceCorrect = price.toString().split(".")[0];
    let priceFraction = price.toString().split(".")[1] || "00";
    if (priceFraction.length === 1) priceFraction += "0";
    return `<sup>USD</sup><span class='h3'>${priceCorrect}<sup>${priceFraction}</sup></span>`;
  },
  showModal($element) {
    $element.modal("show");
  },
  hideModal($element) {
    $element.modal("hide");
  },
  displayCount() {
    const activeUser = DataModule.getItemById("users");
    if (!activeUser) return;
    const type = activeUser[0].account_type;
    if (!activeUser || type != "customer") return;
    let cart = DataModule.getItemById("users")[0].user_info;
    let count = cart.length;
    if (count > 0) {
      $(".cart-count").css("opacity", "100").text(count);
    } else {
      $(".cart-count").css("opacity", "0").text(count);
    }
  },
};
