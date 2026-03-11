function slideGallery(direction) {
  const container = document.getElementById("galleryScroll");
  container.scrollLeft += direction * 320;
}

function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open");
}

function closeMenu() {
  document.querySelector(".nav-links").classList.remove("open");
}

