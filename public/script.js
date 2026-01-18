// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
// ketika hamburger menu di klik
document.querySelector('#hamburger-menu').onclick = () => {
  navbarNav.classList.toggle('active');
};

// Toggle class active untuk search form
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');

document.querySelector('#search-button').onclick = (e) => {
  searchForm.classList.toggle('active');
  searchBox.focus();
  e.preventDefault();
};

//ketika search form
document.addEventListener('DOMContentLoaded', function() {
  // Dapatkan elemen tombol pencarian
  var searchButton = document.getElementById('search-button');

  // Tambahkan event listener untuk klik pada tombol pencarian
  searchButton.addEventListener('click', function() {
    // Dapatkan nilai dari input pencarian
    var searchQuery = document.getElementById('search-box').value;

    // Lakukan sesuatu dengan nilai pencarian, misalnya, tampilkan hasil pencarian
    console.log('Pencarian:', searchQuery);
    // Atau Anda dapat memanggil fungsi pencarian lainnya di sini
  });
});

// Toggle class active untuk shopping cart
const shoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-button').onclick = (e) => {
  shoppingCart.classList.toggle('active');
  e.preventDefault();
};

// Klik di luar elemen
const hm = document.querySelector('#hamburger-menu');
const sb = document.querySelector('#search-button');
const sc = document.querySelector('#shopping-cart-button');

document.addEventListener('click', function (e) {
  // Mendapatkan elemen-elemen yang diperlukan
  var hm = document.getElementById('hm');
  var navbarNav = document.getElementById('navbarNav');
  var sb = document.getElementById('sb');
  var searchForm = document.getElementById('searchForm');
  var sc = document.getElementById('sc');
  var shoppingCart = document.getElementById('shoppingCart');

  // Memeriksa apakah klik dilakukan di luar elemen-elemen yang diinginkan
  if (navbarNav && !navbarNav.contains(e.target) && !hm.contains(e.target)) {
      navbarNav.classList.remove('active');
  }

  if (searchForm && !searchForm.contains(e.target) && !sb.contains(e.target)) {
      searchForm.classList.remove('active');
  }

  if (shoppingCart && !shoppingCart.contains(e.target) && !sc.contains(e.target)) {
      shoppingCart.classList.remove('active');
  }
});



// Modal Box
const itemDetailModal = document.querySelector('#item-detail-modal');
const itemDetailButtons = document.querySelectorAll('.item-detail-button');

itemDetailButtons.forEach((btn) => {
  btn.onclick = (e) => {
    itemDetailModal.style.display = 'flex';
    e.preventDefault();
  };
});

// klik tombol close modal
document.querySelector('.modal .close-icon').onclick = (e) => {
  itemDetailModal.style.display = 'none';
  e.preventDefault();
};

// klik di luar modal
window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = 'none';
  }
};
