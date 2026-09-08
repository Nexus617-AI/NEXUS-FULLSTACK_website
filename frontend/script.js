// =====================================
// CONFIGURATION
// =====================================

const API_URL = "https://nexus-fullstack-website.onrender.com";


// =====================================
// MOBILE MENU
// =====================================

const menuButton =
    document.getElementById("menuButton");

const navigation =
    document.getElementById("navigation");


menuButton.addEventListener("click", () => {

    navigation.classList.toggle("active");

});


const navigationLinks =
    document.querySelectorAll(
        ".navigation a"
    );


navigationLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            navigation.classList.remove(
                "active"
            );

        }
    );

});


// =====================================
// CTA BUTTON
// =====================================

const startButton =
    document.getElementById("startButton");


startButton.addEventListener(
    "click",
    () => {

        document
            .getElementById("contact")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


// =====================================
// CONTACT FORM
// =====================================

const contactForm =
    document.getElementById(
        "contactForm"
    );

const submitButton =
    document.getElementById(
        "submitButton"
    );

const formStatus =
    document.getElementById(
        "formStatus"
    );


contactForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();


        const name =
            document
                .getElementById("name")
                .value
                .trim();


        const email =
            document
                .getElementById("email")
                .value
                .trim();


        const message =
            document
                .getElementById("message")
                .value
                .trim();


        if (!name || !email || !message) {

            formStatus.textContent =
                "Заполните все поля.";

            return;
        }


        submitButton.disabled = true;

        submitButton.textContent =
            "Отправка...";


        formStatus.textContent = "";


        try {

            const response =
                await fetch(
                    `${API_URL}/api/messages`,
                    {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify({
                                name,
                                email,
                                message
                            })

                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.detail ||
                    "Ошибка сервера"
                );

            }


            formStatus.textContent =
                "✓ Сообщение успешно отправлено!";


            contactForm.reset();


        } catch (error) {

            console.error(error);


            formStatus.textContent =
                "Не удалось отправить сообщение. Проверьте, запущен ли сервер.";

        } finally {

            submitButton.disabled = false;

            submitButton.textContent =
                "Отправить";

        }

    }
);


// =====================================
// SCROLL REVEAL
// =====================================

const revealElements =
    document.querySelectorAll(
        ".card, .stat, .section-header"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target
                        .classList
                        .add("visible");

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});