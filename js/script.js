document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     1. Hamburger Menu (Mobile)
     ========================= */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  function tutupMenuMobile() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.remove("open");
    mobileMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && mobileMenu) {
    // Buka / tutup menu saat tombol hamburger diklik
    menuToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Tutup menu otomatis saat salah satu tautan diklik
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", tutupMenuMobile);
    });

    // Tutup menu saat area di luar navbar/menu diklik
    document.addEventListener("click", (event) => {
      const klikDiDalamMenu = mobileMenu.contains(event.target);
      const klikDiTombol = menuToggle.contains(event.target);
      if (!klikDiDalamMenu && !klikDiTombol) {
        tutupMenuMobile();
      }
    });

    // Tutup menu saat tombol Escape ditekan
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        tutupMenuMobile();
      }
    });

    // Tutup menu otomatis jika layar kembali ke ukuran desktop (> 768px)
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        tutupMenuMobile();
      }
    });
  }

  /* =========================
     2. Filter Kategori Berita
     ========================= */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const newsCards = document.querySelectorAll("#newsGrid .news-card");

  if (filterButtons.length > 0 && newsCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const kategori = button.dataset.filter;

        // Pindahkan status aktif ke tombol yang diklik
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        // Tampilkan atau sembunyikan kartu berita sesuai kategori
        newsCards.forEach((card) => {
          const cocok =
            kategori === "semua" || card.dataset.category === kategori;
          card.style.display = cocok ? "flex" : "none";
        });
      });
    });
  }

  /* =========================
     3. Formulir Kontak (Simulasi)
     ========================= */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nama = contactForm.querySelector("#nama")?.value.trim() || "";
      const email = contactForm.querySelector("#email")?.value.trim() || "";
      const pesan = contactForm.querySelector("#pesan")?.value.trim() || "";

      if (!nama || !email || !pesan) {
        formStatus.style.color = "#b91c1c";
        formStatus.textContent = "Mohon lengkapi semua kolom yang wajib diisi.";
        return;
      }

      formStatus.style.color = "#15803d";
      formStatus.textContent = `Terima kasih, ${nama}! Pesan Anda sudah berhasil dikirim.`;
      contactForm.reset();

      setTimeout(() => {
        formStatus.textContent = "";
      }, 4500);
    });
  }

  /* =========================
     4. Animasi Scroll Reveal
     ========================= */
  const elemenReveal = document.querySelectorAll(
    ".principal-card, .card, .stats-bar, .news-card, .agenda-box, .gallery-item, .info-card, .contact-form",
  );

  elemenReveal.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elemenReveal.forEach((el) => observer.observe(el));
  } else {
    // Cadangan untuk browser lama
    elemenReveal.forEach((el) => el.classList.add("show"));
  }
});
