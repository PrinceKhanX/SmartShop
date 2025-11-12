// --- Banner Slider ---
let slide = 1;
function showSlide(n) {
const banner = document.getElementById("banner");
banner.src = `https://picsum.photos/1000/300?random=${n}`;
}
function nextSlide() {
slide++;
if (slide > 4) slide = 1;
showSlide(slide);
}
function prevSlide() {
slide--;
if (slide < 1) slide = 4;
showSlide(slide);
}
setInterval(nextSlide, 4000);

// --- Product Fetch & Display ---
const productContainer = document.getElementById("products");
let total = 0;
let balance = 1000;
let discount = 0;

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(products => {
products.forEach(product => {
const card = document.createElement("div");
card.className = "bg-white p-4 rounded shadow";
card.innerHTML = `
<img src="${product.image}" class="h-40 mx-auto mb-2">
<h3 class="font-bold text-sm mb-1">${product.title.slice(0, 40)}...</h3>
<p class="text-gray-700 font-semibold">৳${product.price}</p>
<button class="bg-blue-600 text-white px-3 py-1 rounded mt-2"
onclick="addToCart(${product.price})">Add to Cart</button>
`;
productContainer.appendChild(card);
});
});

// --- Cart System ---
function addToCart(price) {
if (total + price > balance) {
alert("⚠️ Not enough balance! Add more money.");
return;
}
total += price;
updateTotal();
}

function updateTotal() {
document.getElementById("total").textContent = (total - discount).toFixed(2);
}

function addMoney() {
balance += 1000;
document.getElementById("balance").textContent = balance;
}

function applyCoupon() {
const code = document.getElementById("coupon").value.trim();
if (code === "SMART10") {
discount = total * 0.1;
document.getElementById("coupon-msg").textContent = "✅ 10% discount applied!";
} else {
discount = 0;
document.getElementById("coupon-msg").textContent = "❌ Invalid coupon.";
}
updateTotal();
}

// --- Reviews ---
let reviewIndex = 0;
let reviews = [];

fetch("reviews.json")
.then(res => res.json())
.then(data => {
reviews = data;
showReviews();
});

function showReviews() {
const container = document.getElementById("review-container");
container.innerHTML = "";
reviews.forEach(r => {
const div = document.createElement("div");
div.className = "min-w-full p-4";
div.innerHTML = `
<div class="bg-white shadow p-4 rounded">
<h3 class="font-bold">${r.name}</h3>
<p class="text-sm text-gray-600">${r.comment}</p>
<p class="text-yellow-500">⭐ ${r.rating}</p>
<p class="text-xs text-gray-400">${r.date}</p>
</div>`;
container.appendChild(div);
});
}
function nextReview() {
reviewIndex++;
if (reviewIndex >= reviews.length) reviewIndex = 0;
document.getElementById("review-container").style.transform = `translateX(-${reviewIndex * 100}%)`;
}
function prevReview() {
reviewIndex--;
if (reviewIndex < 0) reviewIndex = reviews.length - 1;
document.getElementById("review-container").style.transform = `translateX(-${reviewIndex * 100}%)`;
}
setInterval(nextReview, 5000);

// --- Back to Top ---
function scrollToTop() {
window.scrollTo({ top: 0, behavior: "smooth" });
}