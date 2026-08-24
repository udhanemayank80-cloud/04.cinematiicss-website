/* =========================================
   04.CINEMATIICSS
   JAVASCRIPT
========================================= */


/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


/* Close mobile menu after clicking a link */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* =========================================
   PORTFOLIO FILTER
========================================= */

const filters = document.querySelectorAll(".filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(item => {
            item.classList.remove("active");
        });

        filter.classList.add("active");

        const selectedCategory = filter.dataset.filter;

        portfolioItems.forEach(item => {

            const itemCategory = item.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === itemCategory
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});


/* =========================================
   BOOKING FORM → WHATSAPP
========================================= */

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value;

    const phone =
        document.getElementById("phone").value;

    const shoot =
        document.getElementById("shoot").value;

    const date =
        document.getElementById("date").value;

    const location =
        document.getElementById("location").value;

    const message =
        document.getElementById("message").value;


    /*
       IMPORTANT:

       Replace the number below with your
       WhatsApp business number.

       India example:
       919876543210

       Do NOT put + or spaces.
    */

    const businessWhatsApp =
        "918530400406";


    const whatsappMessage =

        `Hi 04.cinematiicss!%0A%0A` +

        `I'd like to enquire about a cinematic shoot.%0A%0A` +

        `*Name:* ${name}%0A` +

        `*WhatsApp:* ${phone}%0A` +

        `*Shoot Type:* ${shoot}%0A` +

        `*Date:* ${date}%0A` +

        `*Location:* ${location}%0A` +

        `*Message:* ${message}`;


    const whatsappURL =
        `https://wa.me/${businessWhatsApp}?text=${whatsappMessage}`;


    window.open(
        whatsappURL,
        "_blank"
    );

});
/* =========================================
   PORTFOLIO VIDEO PLAY BUTTONS
========================================= */

const videoCards =
    document.querySelectorAll(".portfolio-video");


videoCards.forEach(card => {

    const video =
        card.querySelector("video");

    const playButton =
        card.querySelector(".video-play");


    playButton.addEventListener("click", () => {

        if (video.paused) {

            video.play();

            playButton.textContent = "❚❚";

        } else {

            video.pause();

            playButton.textContent = "▶";

        }

    });


    video.addEventListener("ended", () => {

        playButton.textContent = "▶";

    });

});