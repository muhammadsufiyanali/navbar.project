  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".navbar2");

  
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
