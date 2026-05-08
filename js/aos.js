      // 1. Inisialisasi Animasi AOS
      AOS.init({
        duration: 800, // Kecepatan animasi
        offset: 100, // Jarak trigger sebelum elemen terlihat
        once: true, // Animasi hanya jalan sekali
      });

      // 2. Script untuk Mobile Hamburger Menu
      const mobileMenu = document.getElementById("mobile-menu");
      const navLinks = document.getElementById("nav-links");
      const navItems = document.querySelectorAll(".navbar-links li a");

      // Buka tutup menu saat ikon diklik
      mobileMenu.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        // Ubah ikon burger ke X (opsional)
        const icon = mobileMenu.querySelector("i");
        if (navLinks.classList.contains("active")) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-times");
        } else {
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
        }
      });

      // Tutup menu otomatis setelah klik salah satu link (khusus mobile)
      navItems.forEach((item) => {
        item.addEventListener("click", () => {
          navLinks.classList.remove("active");
          mobileMenu.querySelector("i").classList.remove("fa-times");
          mobileMenu.querySelector("i").classList.add("fa-bars");
        });
      });