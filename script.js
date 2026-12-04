/* =========================================
   1. Typing effect (shudhu jei page e #typing ache)
   ========================================= */
const typingEl = document.getElementById("typing");

if (typingEl) {
  const roles = ["AI-ML Engineer", "Website Designer", "Graphics Designer", "Video Editor"];
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const word = roles[roleIndex];
    typingEl.textContent = word.slice(0, charIndex);

    if (!deleting) {
      charIndex++;
      if (charIndex > word.length) {
        deleting = true;
        setTimeout(type, 1200);   // shesh hole ektu thamo
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
      }
    }

    setTimeout(type, deleting ? 50 : 100);
  }

  type();
}


/* =========================================
   2. Active tab highlight
   - Normal page: je page e acho tar tab active
   - Experience section e scroll korle Experience tab active
   ========================================= */
const navAnchors = document.querySelectorAll(".nav-links a");
const pageSections = document.querySelectorAll("section[id]");
const currentPage = location.pathname.split("/").pop() || "index.html";

function updateActiveTab() {
  let current = "";

  pageSections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });

  navAnchors.forEach(a => {
    const href = a.getAttribute("href") || "";
    let isActive;

    if (current === "experience") {
      isActive = href.endsWith("#experience");
    } else {
      isActive = href === currentPage;
    }

    a.classList.toggle("active", isActive);
  });
}

if (navAnchors.length) {
  window.addEventListener("scroll", updateActiveTab);
  updateActiveTab();   // page load e-o ekbar cholbe
}


/* =========================================
   3. Mobile hamburger menu
   ========================================= */
const menuToggle = document.querySelector(".menu-toggle");
const navLinksBox = document.querySelector(".nav-links");

if (menuToggle && navLinksBox) {
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    navLinksBox.classList.toggle("show");
  });

  // kono tab e click korle menu bondho hoye jabe
  navLinksBox.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("open");
      navLinksBox.classList.remove("show");
    });
  });
}