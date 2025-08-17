import { DataModule } from "../modules/data_module.js";
import { limitSellerAccess } from "../modules/ui.js";

limitSellerAccess();

function displayTime() {
  setInterval(() => {
    let time = new Date();
    const hours = time.getHours();
    const minutes = time.getMinutes();
    let seconds = time.getSeconds();
    seconds < 10 ? (seconds = "0" + seconds) : seconds;
    const period = hours >= 12 ? "PM" : "AM";
    const hours12 = hours % 12 || 12;
    const formattedTime = `${displayDate()}  ${hours12}:${minutes}:${seconds} ${period}`;
    $(".time").text(formattedTime);
  }, 1000);
}
$(".time").text(displayTime());
display_recent();

$("#signout").click(function () {
  localStorage.removeItem("users");
  $(".activeuser").css("display", "none");
  window.location.href = "./recent_page.html";
}); //end of logout

function display_recent() {
  let orders = JSON.parse(localStorage.getItem("totalOrders")) || [];
  const activeUser = JSON.parse(localStorage.getItem("users")) || [];
  const sellerName = activeUser[0].username;
  let myProducts = orders.filter((itm) => itm.seller === sellerName);
  let recent = myProducts.slice(-3);
  if (!orders) return;
  recent.forEach((itm) => {
    if (!itm) return;
    $(".rec-orders").append(`
                              <tr>
                          <td>${itm.date}</td>
                          <td>${itm.title}</td>
                          <td>${itm.ref}</td>
                          <td>${itm.price}</td>
                          <td>${itm.quantity}</td>
                          <td><span class="status ${itm.status}">${itm.status}</span></td>
                        </tr>
                  `);
  });
}
function displayDate() {
  let date = new Date();
  const time = new Date();
  const year = time.getFullYear();
  const month = time.getMonth() + 1;
  const day = time.getDate();
  return `${day}/${month}/${year}`;
}
displayDate();
const ctx = document.getElementById("orders").getContext("2d");
let orders = JSON.parse(localStorage.getItem("totalOrders")) || [];
const activeUser = JSON.parse(localStorage.getItem("users")) || [];
const sellerName = activeUser[0].username;
let myProducts = orders.filter((itm) => itm.seller === sellerName);
let sun = 0,
  mon = 0,
  tue = 0,
  wed = 0,
  thu = 0,
  fri = 0,
  sat = 0;
myProducts.forEach((itm) => {
  if (!itm) return;
  if (itm.date === 0) sun += 1;
  if (itm.date === 1) mon += 1;
  if (itm.date === 2) tue += 1;
  if (itm.date === 3) wed += 1;
  if (itm.date === 4) thu += 1;
  if (itm.date === 5) fri += 1;
  if (itm.date === 6) sat += 1;
});
const myChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], //,
    datasets: [
      {
        label: "Orders",
        data: [sun, mon, tue, wed, thu, fri, sat],
        backgroundColor: "#fff",
        borderColor: "#0091D5",
        borderWidth: 1,
      },
    ],
  },
  options: {
    plugins: {
      title: {
        display: true,
        text: "Orders per day",
        position: "top",
        font: {
          size: 24,
        },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
      },
    },
    layout: {
      padding: 10,
    },
  },
});
let allOrders = JSON.parse(localStorage.getItem("totalOrders")) || [];
let myOrders = allOrders.filter((itm) => itm.seller === sellerName);
const ctx2 = document.getElementById("sales").getContext("2d");
const myChart2 = new Chart(ctx2, {
  type: "doughnut",
  data: {
    labels: ["November", "December", "January"],
    datasets: [
      {
        label: "Sales last three Months",
        data: [50, 80, myOrders.length],
        backgroundColor: ["rgb(255, 99, 132)", "#7E909A", "rgb(255, 205, 86)"],
        hoverOffset: 4,
      },
    ],
  },
  options: {
    plugins: {
      title: {
        display: true,
        text: "Sales per Month",
        position: "top",
        font: {
          size: 24,
        },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    cutout: "50%",
    layout: {
      padding: 10,
    },
  },
});
