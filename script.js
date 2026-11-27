
// =================================
// 1. MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after selecting a link

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.textContent = "☰";

        });

    });

}


// =================================
// 2. 3D MENU CARD EFFECT
// =================================

const menuCards = document.querySelectorAll(".menu-card");

menuCards.forEach(function (card) {

    card.addEventListener("mousemove", function (event) {

        // Disable 3D mouse movement on touch devices

        if (window.matchMedia("(hover: none)").matches) {
            return;
        }

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 5;
        const rotateX = ((centerY - y) / centerY) * 5;

        card.style.transform =
            `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    card.addEventListener("mouseleave", function () {

        card.style.transform = "";

    });

});


// =================================
// 3. SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll(
    ".section-block, .experience-section"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");
        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}


// =================================
// 4. CURRENT YEAR IN FOOTER
// =================================

const footerYear = document.querySelector("footer p:last-child");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} Taste of Afghanistan. All Rights Reserved.`;

}
// 5. WhatsApp Booking Form
const bookingForm = document.getElementById("booking-form");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("customer-name").value;
        const phone = document.getElementById("customer-phone").value;
        const date = document.getElementById("booking-date").value;
        const time = document.getElementById("booking-time").value;
        const guests = document.getElementById("guest-count").value;

        const message =
            `Hello! I would like to reserve a table.%0A%0A` +
            `Name: ${encodeURIComponent(name)}%0A` +
            `Phone: ${encodeURIComponent(phone)}%0A` +
            `Date: ${encodeURIComponent(date)}%0A` +
            `Time: ${encodeURIComponent(time)}%0A` +
            `Guests: ${encodeURIComponent(guests)}`;

        const restaurantWhatsApp = "491234567890";

        const whatsappURL =
            `https://wa.me/${restaurantWhatsApp}?text=${message}`;

        window.open(whatsappURL, "_blank");
    });
}