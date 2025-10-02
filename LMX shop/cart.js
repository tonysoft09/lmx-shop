let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function renderCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Savat bo‘sh.</p>";
    cartTotal.innerHTML = "";
    return;
  }

  cart.forEach((item, index) => {
    // Narx faqat raqam sifatida qo‘shiladi
    total += Number(item.price);

    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" />
      <p>${item.name}</p>
      <span>${Number(item.price).toLocaleString("uz-UZ")} so'm</span>
      <button class="remove" data-index="${index}">❌ O‘chirish</button>
    `;
    cartContainer.appendChild(card);
  });

  // Jami faqat bir marta formatlanadi
  cartTotal.innerHTML = `<h3>Jami: ${total.toLocaleString("uz-UZ")} so'm</h3>`;

  // O‘chirish tugmasi
  document.querySelectorAll(".remove").forEach(btn => {
    btn.addEventListener("click", e => {
      const i = e.target.dataset.index;
      cart.splice(i, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });
  });
}

// Dark Mode
const modeToggle = document.getElementById("modeToggle");
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  modeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});

renderCart();
