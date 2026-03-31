const username=localStorage.getItem("loggedInUser");
document.getElementById("welcome").innerText=`Dear,${username}!Here is the Summary of your bill`;
document.getElementById("clock").innerText=Date();


// Get items from localStorage
const items = JSON.parse(localStorage.getItem("items")) || [];

const itemList = document.getElementById("itemList");

let totalCost = 0;

// Display items
items.forEach(item => {
    const li = document.createElement("li");

    li.innerHTML = `
        <h4>${item.itemName}</h4>
        <img src="${item.image}" width="150"/>
        <p>Cost: ₹${item.cost}</p>
        <p>Delivery in: ${item.daysToDeliver} days</p>
        <hr/>
    `;

    itemList.appendChild(li);

    totalCost += item.cost;
});


// Show total (rounded)
document.getElementById("total").innerText =
    `Total Cost: ₹${Math.round(totalCost)}`;


// Logout functionality
document.getElementById("logout").addEventListener("click", function () {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "login.html";
});