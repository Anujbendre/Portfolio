/* =========================================================
   ANUJ BENDRE PORTFOLIO
   FINAL COMPLETE JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");


if (menuToggle && navMenu) {


    menuToggle.addEventListener(
        "click",
        () => {

            navMenu.classList.toggle("open");

        }
    );


    document
        .querySelectorAll(".nav-link")
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    navMenu.classList.remove(
                        "open"
                    );

                }
            );

        });

}


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const navbar =
    document.getElementById("navbar");


window.addEventListener(
    "scroll",
    () => {

        if (!navbar) return;


        if (window.scrollY > 40) {

            navbar.classList.add(
                "scrolled"
            );

        } else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    }
);


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        ".nav-link"
    );


function updateActiveNav() {


    let currentSection = "";


    sections.forEach(section => {


        const sectionTop =
            section.offsetTop;


        const sectionHeight =
            section.offsetHeight;


        if (

            window.scrollY >=
            sectionTop - 180 &&

            window.scrollY <
            sectionTop +
            sectionHeight -
            180

        ) {

            currentSection =
                section.getAttribute(
                    "id"
                );

        }

    });


    navLinks.forEach(link => {


        link.classList.remove(
            "active"
        );


        if (

            link.getAttribute(
                "href"
            ) ===
            `#${currentSection}`

        ) {

            link.classList.add(
                "active"
            );

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);


updateActiveNav();


/* =========================================================
   TYPING EFFECT
========================================================= */

const typingText =
    document.getElementById(
        "typingText"
    );


const roles = [

    "Software Developer",

    "Full-Stack Developer",

    "Cybersecurity Enthusiast",

    "Security Developer"

];


let roleIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeEffect() {


    if (!typingText) return;


    const currentRole =
        roles[roleIndex];


    if (!deleting) {


        typingText.textContent =
            currentRole.substring(
                0,
                characterIndex + 1
            );


        characterIndex++;


        if (
            characterIndex ===
            currentRole.length
        ) {


            deleting = true;


            setTimeout(
                typeEffect,
                1500
            );


            return;

        }


    } else {


        typingText.textContent =
            currentRole.substring(
                0,
                characterIndex - 1
            );


        characterIndex--;


        if (
            characterIndex === 0
        ) {


            deleting = false;


            roleIndex =
                (
                    roleIndex + 1
                ) %
                roles.length;

        }

    }


    const speed =
        deleting
            ? 45
            : 75;


    setTimeout(
        typeEffect,
        speed
    );

}


typeEffect();


/* =========================================================
   MOUSE GLOW
========================================================= */

const mouseGlow =
    document.querySelector(
        ".mouse-glow"
    );


if (mouseGlow) {


    document.addEventListener(
        "mousemove",
        event => {


            mouseGlow.style.left =
                `${event.clientX}px`;


            mouseGlow.style.top =
                `${event.clientY}px`;

        }
    );

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const revealObserver =
    new IntersectionObserver(

        entries => {


            entries.forEach(entry => {


                if (
                    entry.isIntersecting
                ) {


                    entry.target.classList.add(
                        "visible"
                    );


                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);


/* =========================================================
   SKILL BARS
========================================================= */

const skillBars =
    document.querySelectorAll(
        ".skill-bar span"
    );


const skillObserver =
    new IntersectionObserver(

        entries => {


            entries.forEach(entry => {


                if (
                    entry.isIntersecting
                ) {


                    const width =
                        entry.target.dataset.width;


                    entry.target.style.width =
                        width;


                    skillObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.5
        }

    );


skillBars.forEach(
    bar => {

        skillObserver.observe(
            bar
        );

    }
);


/* =========================================================
   FEATURED PROJECT TILT
========================================================= */

const featuredProject =
    document.querySelector(
        ".project-featured"
    );


if (
    featuredProject &&
    window.innerWidth > 900
) {


    featuredProject.addEventListener(
        "mousemove",
        event => {


            const rect =
                featuredProject
                    .getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const rotateY =
                (
                    (x / rect.width)
                    - 0.5
                ) * 2;


            const rotateX =
                (
                    (y / rect.height)
                    - 0.5
                ) * -2;


            featuredProject.style.transform =

                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)`;

        }
    );


    featuredProject.addEventListener(
        "mouseleave",
        () => {


            featuredProject.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        }
    );

}


/* =========================================================
   CONTACT FORM
========================================================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );


const formMessage =
    document.getElementById(
        "formMessage"
    );


if (contactForm) {


    contactForm.addEventListener(
        "submit",
        event => {


            event.preventDefault();


            const firstName =
                document
                    .getElementById(
                        "firstName"
                    )
                    .value
                    .trim();


            const lastName =
                document
                    .getElementById(
                        "lastName"
                    )
                    .value
                    .trim();


            const senderEmail =
                document
                    .getElementById(
                        "email"
                    )
                    .value
                    .trim();


            const message =
                document
                    .getElementById(
                        "message"
                    )
                    .value
                    .trim();


            if (
                !firstName ||
                !lastName ||
                !senderEmail ||
                !message
            ) {


                formMessage.textContent =
                    "Please complete all fields.";


                return;

            }


            const subject =

                encodeURIComponent(

                    `Portfolio Contact - ${firstName} ${lastName}`

                );


            const body =

                encodeURIComponent(

                    `Name: ${firstName} ${lastName}\n\n` +

                    `Email: ${senderEmail}\n\n` +

                    `Message:\n${message}`

                );


            formMessage.textContent =
                "Opening your email client...";


            window.location.href =

                `mailto:anujbendre2007@gmail.com?subject=${subject}&body=${body}`;


        }
    );

}


/* =========================================================
   CURRENT YEAR
========================================================= */

const currentYear =
    document.getElementById(
        "currentYear"
    );


if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


/* =========================================================
   CONSOLE
========================================================= */

console.log(
    "%cANUJ.BENDRE",
    "color:#00e5ff;font-size:20px;font-weight:bold;"
);


console.log(
    "%cBuild. Learn. Secure. Improve.",
    "color:#22c55e;font-size:12px;"
);


console.log(
    "%cPortfolio loaded successfully.",
    "color:#8f9aa8;font-size:11px;"
);