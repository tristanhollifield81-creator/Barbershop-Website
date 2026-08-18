const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
const header = document.querySelector(".header");
const navItems = document.querySelectorAll(".nav-links a");

/* =========================
   MOBILE MENU
========================= */

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }
    });
}


/* =========================
   CLOSE MOBILE MENU
   AFTER CLICKING A LINK
========================= */

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


/* =========================
   NAVBAR SCROLL EFFECT
========================= */

window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


/* =========================
   CLOSE MENU WHEN CLICKING
   OUTSIDE NAVIGATION
========================= */

document.addEventListener("click", (event) => {
    const clickedInsideNavbar = event.target.closest(".navbar");

    if (!clickedInsideNavbar && navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    }
});


/* =========================
   CLOSE MOBILE MENU
   WHEN WINDOW RESIZES
========================= */

window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    }
});
/* =========================
   BOOKING PAGE
========================= */

const bookingServiceCards = document.querySelectorAll(
    ".booking-service-card"
);

const bookingBarberCards = document.querySelectorAll(
    ".booking-barber-card"
);

const bookingTimeSlots = document.querySelectorAll(
    ".time-slot"
);

const bookingDate = document.getElementById(
    "bookingDate"
);

const bookingForm = document.getElementById(
    "bookingForm"
);
const bookingModal =
    document.getElementById("bookingModal");

const bookingModalClose =
    document.getElementById("bookingModalClose");

const bookingModalDone =
    document.getElementById("bookingModalDone");

const modalService =
    document.getElementById("modalService");

const modalBarber =
    document.getElementById("modalBarber");

const modalDate =
    document.getElementById("modalDate");

const modalTime =
    document.getElementById("modalTime");

const modalDuration =
    document.getElementById("modalDuration");

const modalPrice =
    document.getElementById("modalPrice");

const bookingModalMessage =
    document.getElementById("bookingModalMessage");


/* =========================
   SUMMARY ELEMENTS
========================= */

const summaryService = document.getElementById(
    "summaryService"
);

const summaryBarber = document.getElementById(
    "summaryBarber"
);

const summaryDate = document.getElementById(
    "summaryDate"
);

const summaryTime = document.getElementById(
    "summaryTime"
);

const summaryDuration = document.getElementById(
    "summaryDuration"
);

const summaryPrice = document.getElementById(
    "summaryPrice"
);


/* =========================
   BOOKING DATA
========================= */

let selectedService = "";
let selectedBarber = "";
let selectedDate = "";
let selectedTime = "";

let selectedPrice = 0;
let selectedDuration = 0;


/* =========================
   SET MINIMUM BOOKING DATE
========================= */

if (bookingDate) {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    bookingDate.min = `${year}-${month}-${day}`;
}


/* =========================
   SERVICE SELECTION
========================= */

bookingServiceCards.forEach((card) => {

    card.addEventListener("click", () => {

        bookingServiceCards.forEach((item) => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        selectedService =
            card.dataset.service;

        selectedPrice =
            Number(card.dataset.price);

        selectedDuration =
            Number(card.dataset.duration);


        if (summaryService) {
            summaryService.textContent =
                selectedService;
        }

        if (summaryPrice) {
            summaryPrice.textContent =
                `$${selectedPrice}`;
        }

        if (summaryDuration) {
            summaryDuration.textContent =
                `${selectedDuration} min`;
        }

    });

});


/* =========================
   BARBER SELECTION
========================= */

bookingBarberCards.forEach((card) => {

    card.addEventListener("click", () => {

        bookingBarberCards.forEach((item) => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        selectedBarber =
            card.dataset.barber;


        if (summaryBarber) {
            summaryBarber.textContent =
                selectedBarber;
        }

    });

});


/* =========================
   DATE SELECTION
========================= */

if (bookingDate) {

    bookingDate.addEventListener(
        "change",
        () => {

            selectedDate =
                bookingDate.value;


            if (!selectedDate) {
                return;
            }


            const dateObject =
                new Date(
                    `${selectedDate}T12:00:00`
                );


            const formattedDate =
                dateObject.toLocaleDateString(
                    "en-US",
                    {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                    }
                );


            if (summaryDate) {
                summaryDate.textContent =
                    formattedDate;
            }

        }
    );

}


/* =========================
   TIME SELECTION
========================= */

bookingTimeSlots.forEach((slot) => {

    slot.addEventListener("click", () => {

        bookingTimeSlots.forEach((item) => {
            item.classList.remove("selected");
        });

        slot.classList.add("selected");

        selectedTime =
            slot.textContent.trim();


        if (summaryTime) {
            summaryTime.textContent =
                selectedTime;
        }

    });

});


/* =========================
   BOOKING FORM SUBMISSION
========================= */

if (bookingForm) {

    bookingForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            /* CHECK SERVICE */

            if (!selectedService) {

                alert(
                    "Please choose a service."
                );

                return;
            }


            /* CHECK BARBER */

            if (!selectedBarber) {

                alert(
                    "Please choose a barber."
                );

                return;
            }


            /* CHECK DATE */

            if (!selectedDate) {

                alert(
                    "Please choose an appointment date."
                );

                return;
            }


            /* CHECK TIME */

            if (!selectedTime) {

                alert(
                    "Please choose an appointment time."
                );

                return;
            }


            /* CUSTOMER INFORMATION */

            const firstName =
                document
                    .getElementById(
                        "bookingFirstName"
                    )
                    .value
                    .trim();

            const lastName =
                document
                    .getElementById(
                        "bookingLastName"
                    )
                    .value
                    .trim();

            const email =
                document
                    .getElementById(
                        "bookingEmail"
                    )
                    .value
                    .trim();

            const phone =
                document
                    .getElementById(
                        "bookingPhone"
                    )
                    .value
                    .trim();


            /* FINAL VALIDATION */

            if (
                !firstName ||
                !lastName ||
                !email ||
                !phone
            ) {

                alert(
                    "Please complete all required contact information."
                );

                return;
            }


            /* CONFIRMATION */

            if (bookingModal) {

    bookingModalMessage.textContent =
        `${firstName}, your appointment with ${selectedBarber} has been confirmed.`;

    modalService.textContent =
        selectedService;

    modalBarber.textContent =
        selectedBarber;

    modalDate.textContent =
        summaryDate.textContent;

    modalTime.textContent =
        selectedTime;

    modalDuration.textContent =
        `${selectedDuration} min`;

    modalPrice.textContent =
        `$${selectedPrice}`;

    bookingModal.classList.add("active");

    document.body.classList.add("modal-open");
}


            /* RESET FORM */

            bookingForm.reset();


            bookingServiceCards.forEach(
                (item) => {
                    item.classList.remove(
                        "selected"
                    );
                }
            );


            bookingBarberCards.forEach(
                (item) => {
                    item.classList.remove(
                        "selected"
                    );
                }
            );


            bookingTimeSlots.forEach(
                (item) => {
                    item.classList.remove(
                        "selected"
                    );
                }
            );


            /* RESET VALUES */

            selectedService = "";
            selectedBarber = "";
            selectedDate = "";
            selectedTime = "";

            selectedPrice = 0;
            selectedDuration = 0;


            /* RESET SUMMARY */

            if (summaryService) {
                summaryService.textContent =
                    "Not selected";
            }

            if (summaryBarber) {
                summaryBarber.textContent =
                    "Not selected";
            }

            if (summaryDate) {
                summaryDate.textContent =
                    "Not selected";
            }

            if (summaryTime) {
                summaryTime.textContent =
                    "Not selected";
            }

            if (summaryDuration) {
                summaryDuration.textContent =
                    "—";
            }

            if (summaryPrice) {
                summaryPrice.textContent =
                    "$0";
            }

        }
    );

}
/* =========================
   CLOSE BOOKING MODAL
========================= */

function closeBookingModal() {

    if (!bookingModal) {
        return;
    }

    bookingModal.classList.remove("active");

    document.body.classList.remove("modal-open");
}


if (bookingModalClose) {

    bookingModalClose.addEventListener(
        "click",
        closeBookingModal
    );
}


if (bookingModalDone) {

    bookingModalDone.addEventListener(
        "click",
        closeBookingModal
    );
}


if (bookingModal) {

    bookingModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target.classList.contains(
                    "booking-modal-backdrop"
                )
            ) {
                closeBookingModal();
            }

        }
    );
}


document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            bookingModal?.classList.contains("active")
        ) {
            closeBookingModal();
        }

    }
);