// URLdan kategoriya ID olish
const params = new URLSearchParams(window.location.search);
const catId = parseInt(params.get("cat"));

// Mahsulotlar ma’lumotlari
const products = {
  1: [
    { name: "Nike Air Max", img: "img/prod/airmax.jpg", price: "799,000 so'm" },
    { name: "Adidas Superstar", img: "img/prod/superstar.jpg", price: "699,000 so'm" },
  ],
  2: [
    { name: "High Heels Red", img: "img/prod/heels.jpg", price: "550,000 so'm" },
    { name: "White Sneakers", img: "img/prod/white_sneakers.jpg", price: "490,000 so'm" },
  ],
  3: [
    { name: "Erkaklar Kostyumi", img: "img/prod/suit.jpg", price: "1,200,000 so'm" },
  ],
  4: [
    { name: "Ayollar Ko‘ylagi", img: "img/prod/dress.jpg", price: "780,000 so'm" },
  ],
  5: [
    { name: "Bolalar Futbolkasi", img: "img/prod/kid_shirt.jpg", price: "150,000 so'm" },
  ],
  6: [
    { name: "Qizcha Ko‘ylagi", img: "img/prod/girl_dress.jpg", price: "200,000 so'm" },
  ],
  7: [
    { name: "Bolalar Krossovkasi", img: "img/prod/kid_sneakers.jpg", price: "230,000 so'm" },
  ],
  8: [
    { name: "Qizcha Sandali", img: "img/prod/girl_sandals.jpg", price: "190,000 so'm" },
  ],
  9: [
    { name: "Lipstick Red", img: "img/prod/lipstick.jpg", price: "120,000 so'm" },
  ]
};

// Mahsulotlar ro‘yxatini chiqarish
const container = document.getElementById("productList");

if (products[catId]) {
  products[catId].forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" />
      <p>${item.name}</p>
      <span>${item.price}</span>
      <button class="addCart">🛒 Savatga qo‘shish</button>
    `;
    container.appendChild(card);
  });
} else {
  container.innerHTML = "<p>Bu kategoriyada mahsulot topilmadi.</p>";
}

// Sidebar ochib/yopish
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", () => {
  sidebar.classList.add("active");
  overlay.classList.add("active");
});
overlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});

// Dark mode toggle
const modeToggle = document.getElementById("modeToggle");
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  modeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});

// Kategoriya boshqa sahifaga yo‘naltirish
function goCategory(id) {
  window.location.href = `products.html?cat=${id}`;
}
// ... oldingi kod (o‘zgarmaydi)

if (products[catId]) {
  products[catId].forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" />
      <p>${item.name}</p>
      <span>${item.price}</span>
      <button class="addCart">🛒 Savatga qo‘shish</button> 
    `;

    // Tugma bosilganda LocalStorage'ga qo‘shish
    card.querySelector(".addCart").addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${item.name} savatga qo‘shildi!`);
    });

    container.appendChild(card);
  });
} else {
  container.innerHTML = "<p>Bu kategoriyada mahsulot topilmadi.</p>";
}
