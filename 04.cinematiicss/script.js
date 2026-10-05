/* =========================================
   04.CINEMATIICSS
   JAVASCRIPT
========================================= */


/* =========================================
   SUPABASE
========================================= */

const SUPABASE_URL =
    "https://uwyiteaycgdzdcbwofiz.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_zz_vKM5CBymNf1i5jJ6NDQ_QlaiqBE3";


const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );


/* =========================================
   MOBILE MENU
========================================= */

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.querySelector(".nav-links");


if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });


    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

}


/* =========================================
   PORTFOLIO FILTER
========================================= */

const filters =
    document.querySelectorAll(".filter");

const portfolioItems =
    document.querySelectorAll(".portfolio-item");


filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(item => {

            item.classList.remove("active");

        });


        filter.classList.add("active");


        const selectedCategory =
            filter.dataset.filter;


        portfolioItems.forEach(item => {

            const itemCategory =
                item.dataset.category;


            if (
                selectedCategory === "all" ||
                selectedCategory === itemCategory
            ) {

                item.style.display = "";

            } else {

                item.style.display = "none";

            }

        });

    });

});


/* =========================================
   BOOKING FORM
========================================= */

const bookingForm =
    document.getElementById("bookingForm");


if (bookingForm) {

    bookingForm.addEventListener("submit", async function(event) {

        event.preventDefault();


        const name =
            document.getElementById("name").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const shoot =
            document.getElementById("shoot").value;

        const packageName =
            document.getElementById("package").value;

        const date =
            document.getElementById("date").value;

        const location =
            document.getElementById("location").value.trim();

        const message =
            document.getElementById("message").value.trim();


        /* =====================================
           SAVE BOOKING TO SUPABASE
        ===================================== */

        const { error } =
    await supabaseClient
        .from("bookings")
        .insert([
            {
                name: name,
                phone: phone,
                shoot: shoot,
                package: packageName,
                date: date,
                location: location,
                message: message
            }
        ]);


        if (error) {

    console.error("SUPABASE ERROR:", error);

    alert(
        "SUPABASE ERROR:\n\n" +
        error.message
    );

    return;

}

        /* =====================================
           OPEN WHATSAPP
        ===================================== */

        const businessWhatsApp =
            "918530400406";


        const whatsappMessage =

            `Hi 04.cinematiicss!%0A%0A` +

            `I'd like to enquire about a cinematic shoot.%0A%0A` +

            `*Name:* ${encodeURIComponent(name)}%0A` +

            `*WhatsApp:* ${encodeURIComponent(phone)}%0A` +

            `*Shoot Type:* ${encodeURIComponent(shoot)}%0A` +

            `*Package:* ${encodeURIComponent(packageName)}%0A` +

            `*Date:* ${encodeURIComponent(date)}%0A` +

            `*Location:* ${encodeURIComponent(location)}%0A` +

            `*Message:* ${encodeURIComponent(message)}`;


        const whatsappURL =
            `https://wa.me/${businessWhatsApp}?text=${whatsappMessage}`;


        alert(
            "Your booking enquiry has been submitted successfully!"
        );


        window.open(
            whatsappURL,
            "_blank"
        );


        bookingForm.reset();

    });

}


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


    if (!video || !playButton) {
        return;
    }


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