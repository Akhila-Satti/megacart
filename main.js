
const username=localStorage.getItem("loggedInUser");
document.getElementById("welcome").innerText=`Dear,${username}!Welcome to Mega Cart...`;
document.getElementById("clock").innerText=Date();

document.getElementById("buy").addEventListener("click",function(e){
    window.location.href="buy-item.html"
});
document.getElementById("logout").addEventListener("click",function(e){
    localStorage.clear();
    sessionStorage.clear();
    window.location.href="login.html"
})
let items = JSON.parse(localStorage.getItem("items")) || [];

function addItem(name, image, cost, days) {
    const item = {
        itemName: name,
        image: image,
        cost: cost,
        daysToDeliver: days
    };

    items.push(item);
    localStorage.setItem("items", JSON.stringify(items));

    alert(`${name} item added!`);
}

document.getElementById("clothing").addEventListener("click", function () {
    addItem("Clothing", "./images/clothing.jpg", 499.99, 3);
});

document.getElementById("health").addEventListener("click", function () {
    addItem("Beauty & Health", "./images/health.jpg", 299.50, 2);
});

document.getElementById("footwear").addEventListener("click", function () {
    addItem("Footwear", "./images/footwear.jpg", 899.75, 4);
});

document.getElementById("schoolbags").addEventListener("click", function () {
    addItem("School Bags", "./images/school.jpg", 699.25, 5);
});
