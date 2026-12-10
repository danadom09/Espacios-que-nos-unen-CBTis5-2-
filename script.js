/* =========================
   MENÚ RESPONSIVO
========================= */

const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

menuButton.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


/* =========================
   CERRAR MENÚ AL SELECCIONAR
========================= */

const links = document.querySelectorAll(".nav-menu a");

links.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* =========================
   CAMBIO DE TEMA
========================= */

const themeButton =
    document.getElementById("themeButton");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "☾";

    } else {

        themeButton.textContent = "☼";

    }

});

