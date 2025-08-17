let products = [];
export const fillModule = {
  fillLocalStorage() {
    return new Promise((resolve, reject) => {
      $.ajax({
        url: "data.json",
        type: "GET",
        success: function (data) {
          data.forEach(function (product) {
            products.push(product);
          });
          localStorage.setItem("products", JSON.stringify(products));
          resolve();
        },
        error: function (error) {
          reject(error);
        },
      });
    });
  },
};
