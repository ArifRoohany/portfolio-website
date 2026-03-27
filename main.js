document.addEventListener("DOMContentLoaded", () => {

  /* ========== MENU TOGGLE ========== */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const closeIcon = document.getElementById("nav-close");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.remove("hidden");
    });
  }

  if (closeIcon) {
    closeIcon.addEventListener("click", () => {
      navMenu.classList.add("hidden");
    });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.add("hidden");
    });
  });



  /* ========== DARK MODE ========== */
  const html = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");

  const darkMode = () => {
    html.classList.add("dark");
    themeBtn?.classList.replace("ri-moon-line", "ri-sun-line");
    localStorage.setItem("mode", "dark");
  };

  const lightMode = () => {
    html.classList.remove("dark");
    themeBtn?.classList.replace("ri-sun-line", "ri-moon-line");
    localStorage.setItem("mode", "light");
  };

  if (localStorage.getItem("mode") === "dark") {
    darkMode();
  } else {
    lightMode();
  }

  themeBtn?.addEventListener("click", () => {
    localStorage.getItem("mode") === "light"
      ? darkMode()
      : lightMode();
  });



  /* ========== TABS FILTER ========== */
  const tabs = document.querySelectorAll(".tab");
  const indicator = document.querySelector(".indicator");
  const cards = document.querySelectorAll(".work_card");

  if (tabs.length && indicator) {

    const moveIndicator = (tab) => {
      indicator.style.width = tab.offsetWidth + "px";
      indicator.style.left = tab.offsetLeft + "px";
    };

    moveIndicator(tabs[0]);

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {

        moveIndicator(tab);

        tabs.forEach(t => t.classList.remove("text-whiteColor"));
        tab.classList.add("text-whiteColor");

        const val = tab.dataset.tabs;

        cards.forEach(card => {
          card.style.display =
            val === "all" || card.classList.contains(val)
              ? "block"
              : "none";
        });
      });
    });
  }



  /* ========== SCROLL EFFECTS (MERGED) ========== */
  const navbar = document.getElementById("navbar");
  const scrollUpBtn = document.getElementById("scroll-up");
  const logo = document.getElementById("logo");
  const whiteLogo = document.getElementById("white-logo");
  const links = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;

    /* navbar background */
    if (y >= 200) {
      navbar?.classList.add("bg-primaryColor");
      logo?.classList.add("hidden");
      whiteLogo?.classList.remove("hidden");
      links.forEach(l => l.classList.add("text-whiteColor"));
    } else {
      navbar?.classList.remove("bg-primaryColor");
      logo?.classList.remove("hidden");
      whiteLogo?.classList.add("hidden");
      links.forEach(l => l.classList.remove("text-whiteColor"));
    }

    /* scroll up button */
    if (scrollUpBtn) {
      if (y >= 250) {
        scrollUpBtn.classList.remove("-bottom-20");
        scrollUpBtn.classList.add("bottom-6");
      } else {
        scrollUpBtn.classList.add("-bottom-20");
        scrollUpBtn.classList.remove("bottom-6");
      }
    }

    /* active link */
    document.querySelectorAll("section").forEach(sec => {
      const top = sec.offsetTop - 100;
      const id = sec.id;

      if (y >= top) {
        links.forEach(l => {
          l.classList.toggle("active", l.href.includes(id));
        });
      }
    });
  });



  /* ========== SCROLL TO TOP ========== */
  scrollUpBtn?.addEventListener("click", e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });



  /* ========== SCROLL REVEAL ========== */
  
    const sr = ScrollReveal({
      distance: "60px",
      duration: 2500,
      delay: 400
    });

    sr.reveal(".hero_image", { origin: "top"});
    sr.reveal(".hero_content", { origin: "bottom" });
    sr.reveal(".hero_footer", { origin: "bottom", interval: 300 });

    sr.reveal(".service_top", { origin: "bottom"});
    sr.reveal(".service_item", { origin: "bottom", interval: 300 });

    sr.reveal(".recent_works_top", { origin: "bottom"});
    sr.reveal(".recent_works_tabs", { origin: "bottom", delay: 800 });
    sr.reveal(".work_card", { origin: "bottm", delay: 1200 });

    sr.reveal(".exp_top", { origin: "top"});
    sr.reveal(".exp_card", { origin: "left", interval: 300 });

    sr.reveal(".edu_top", { origin: "top"});
    sr.reveal(".edu_card", { origin: "right", interval: 300 });

    sr.reveal(".skills_to", { origin: "top"});
    sr.reveal(".skills_card", { origin: "right", interval: 300 });

    sr.reveal(".blog_top", { origin: "top"});
    sr.reveal(".blog_card", { origin: "top", interval: 300 });

    sr.reveal(".contact_form", { origin: "left"});
    sr.reveal(".contact_item", { origin: "right", interval: 300 });

  

});
