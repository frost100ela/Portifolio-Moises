
// ======================================
// MENU DE NAVEGAÇÃO
// ======================================

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");


// ABRIR E FECHAR O MENU

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const menuAberto = navLinks.classList.contains("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(menuAberto)
        );

        menuToggle.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );

        menuToggle.innerHTML = menuAberto ? "✕" : "☰";

    });


    // FECHAR MENU AO CLICAR NOS LINKS

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Abrir menu"
            );

            menuToggle.innerHTML = "☰";

        });

    });


    // FECHAR MENU COM A TECLA ESC

    document.addEventListener("keydown", evento => {

        if (evento.key === "Escape") {

            navLinks.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Abrir menu"
            );

            menuToggle.innerHTML = "☰";

        }

    });

}



// ======================================
// ANO AUTOMÁTICO NO RODAPÉ
// ======================================

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}



// ======================================
// ANIMAÇÕES AO ROLAR A PÁGINA
// ======================================

const elementos = document.querySelectorAll(
    ".reveal-on-scroll"
);


// VERIFICAR PREFERÊNCIA DE MOVIMENTO

const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (
    "IntersectionObserver" in window &&
    !reduzirMovimento
) {

    const observador = new IntersectionObserver(

        (entradas, observer) => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add("visible");

                    observer.unobserve(entrada.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    elementos.forEach(elemento => {

        observador.observe(elemento);

    });

} else {

    // MOSTRAR CONTEÚDO SEM ANIMAÇÃO

    elementos.forEach(elemento => {

        elemento.classList.add("visible");

    });

}
