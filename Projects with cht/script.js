document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector("#nav-menu");

  
    navToggle.addEventListener("click", () => {
        const isOpen = navToggle.classList.toggle("active");
        navMenu.classList.toggle("active");

        navToggle.setAttribute("aria-expanded", isOpen);
        navMenu.setAttribute("aria-hidden", !isOpen);
    });


    navToggle.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            navToggle.click();
        }
        if (e.key === "Escape") {
            closeMenu();
        }
    });

    function closeMenu() {
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.setAttribute("aria-hidden", "true");
    }

    document.addEventListener("click", (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            closeMenu();
        }
    });
});
