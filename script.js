/* =========================================
   1. Mobile hamburger menu (sobar age, jate onno kichu fail korleo kaj kore)
   ========================================= */
(function () {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-links");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", function () {
    toggle.classList.toggle("open");
    menu.classList.toggle("show");
  });

  // kono tab e click korle menu bondho hoye jabe
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      toggle.classList.remove("open");
      menu.classList.remove("show");
    });
  });
})();


/* =========================================
   2. Typing effect (shudhu jei page e #typing ache)
   ========================================= */
(function () {
  const typingEl = document.getElementById("typing");
  if (!typingEl) return;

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
        setTimeout(type, 1200);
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
})();


/* =========================================
   3. Active tab highlight
   ========================================= */
(function () {
  const navAnchors = document.querySelectorAll(".nav-links a");
  const pageSections = document.querySelectorAll("section[id]");
  if (!navAnchors.length) return;

  const currentPage = location.pathname.split("/").pop() || "index.html";

  function updateActiveTab() {
    let current = "";

    pageSections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });

    navAnchors.forEach(function (a) {
      const href = a.getAttribute("href") || "";
      const isActive = current === "experience"
        ? href.endsWith("#experience")
        : href === currentPage;
      a.classList.toggle("active", isActive);
    });
  }

  window.addEventListener("scroll", updateActiveTab);
  updateActiveTab();
})();