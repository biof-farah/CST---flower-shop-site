import { limitAdminAccess } from "../modules/ui.js";
import { DataModule } from "../modules/data_module.js";
limitAdminAccess();

$("#logout").on("click", function () {
  localStorage.removeItem("admin");
  window.location.href = "admin-login.html";
});

document.addEventListener("DOMContentLoaded", () => {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const totalProducts = products.length;
  document.getElementById("total-products").textContent = totalProducts;

  const previousCount =
    parseInt(localStorage.getItem("previousProductsCount")) || 0;

  localStorage.setItem("previousProductsCount", totalProducts);

  //Totalsales
  function calculateTotalSales() {
    const totalOrders = JSON.parse(localStorage.getItem("totalOrders")) || [];

    const totalSales = totalOrders.reduce(
      (sum, order) => sum + (order.totalprice || 0),
      0
    );

    document.getElementById(
      "total-sales"
    ).textContent = `EGP ${totalSales.toFixed(2)}`;

    const previousSales =
      parseFloat(localStorage.getItem("previousTotalSales")) || 0;

    document.getElementById(
      "total-sales"
    ).textContent = `EGP ${totalSales.toFixed(2)}`;

    localStorage.setItem("previousTotalSales", totalSales);
  }
  calculateTotalSales();

  function calculateProfit(totalSales) {
    const profit = totalSales * 0.1;

    document.getElementById("total-profit").textContent = `EGP ${profit.toFixed(
      2
    )}`;
  }
  let salestotal = JSON.parse(localStorage.getItem("previousTotalSales"));
  calculateProfit(salestotal);
  mostViewedProduct();
  mostSelling();
  function mostViewedProduct() {
    const products = DataModule.getItemById("products");
    const mostViewed = products.reduce((mostViewed, product) =>
      mostViewed.views > product.views ? mostViewed : product
    );
    document.querySelector(".prod-title").textContent = mostViewed.title;
    document.querySelector(".prod-img").src = mostViewed.image;
  }
  function mostSelling() {
    const orders = JSON.parse(localStorage.getItem("totalOrders")) || [];
    if (!orders.length) {
      document.querySelector(".most-title").textContent = "No Orders Yet";
      return;
    }
    const topSelling = orders.reduce((topSelling, order) =>
      topSelling.quantity > order.quantity ? topSelling : order
    );
    document.querySelector(".most-title").textContent = topSelling.title;
    document.querySelector(".most-img").src = topSelling.image;
  }
});
