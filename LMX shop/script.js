// DOM elementlar
const desktopCatBtn = document.getElementById('desktopCatBtn');
const desktopCategoryPanel = document.getElementById('desktopCategoryPanel');
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const modeToggle = document.getElementById('modeToggle');
const mainContent = document.getElementById('mainContent');

// Desktop kategoriya tugmasi bosilganda
desktopCatBtn.addEventListener('click', () => {
  if (desktopCategoryPanel.classList.contains('hidden')) {
    // Kategoriya panelni ko‘rsat
    desktopCategoryPanel.classList.remove('hidden');
    // Asosiy contentni yashir
    mainContent.style.display = 'none';
  } else {
    // Kategoriya panelni yashir
    desktopCategoryPanel.classList.add('hidden');
    // Asosiy contentni ko‘rsat
    mainContent.style.display = 'block';
  }
});

// Mobil sidebar ochish
menuBtn.addEventListener('click', () => {
  sidebar.classList.add('active');
  overlay.classList.add('active');
});

// Overlay bosilganda sidebarni yopish
overlay.addEventListener('click', () => {
  sidebar.classList.remove('active');
  overlay.classList.remove('activxe');
});

// Dark/Light mode toggle
modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    modeToggle.textContent = '☀️';
  } else {
    modeToggle.textContent = '🌙';
  }
});

// Kategoriya bosilganda product sahifasiga o‘tish
function openCategory(id) {
  window.location.href = `products.html?cat=${id}`;
}
