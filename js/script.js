
/* Function for Selecting a Meal */

function showOrder(mealName) {

    var message = "You have selected " + mealName +
        ". Please contact us to complete your order.";

    alert(message);

}


/* Mobile Navigation Menu */

document.addEventListener("DOMContentLoaded", function() {

    var toggle = document.querySelector(".menu-toggle");

    var navigation = document.querySelector(".main-nav");

    if (toggle && navigation) {

        toggle.addEventListener("click", function() {

            navigation.classList.toggle("open");

        });

    }


    /* Automatically Display Current Year */

    var year = document.querySelector(".year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});
/* Function for Selecting a Meal */

function showOrder(mealName) {

    var message = "You have selected " + mealName +
        ". Please contact us to complete your order.";

    alert(message);

}


/* Mobile Navigation Menu */

document.addEventListener("DOMContentLoaded", function() {

    var toggle = document.querySelector(".menu-toggle");

    var navigation = document.querySelector(".main-nav");

    if (toggle && navigation) {

        toggle.addEventListener("click", function() {

            navigation.classList.toggle("open");

        });

    }


    /* Automatically Display Current Year */

    var year = document.querySelector(".year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});
/* Function for Selecting a Meal */

function showOrder(mealName) {

    var message = "You have selected " + mealName +
        ". Please contact us to complete your order.";

    alert(message);

}


/* Mobile Navigation Menu */

document.addEventListener("DOMContentLoaded", function() {

    var toggle = document.querySelector(".menu-toggle");

    var navigation = document.querySelector(".main-nav");

    if (toggle && navigation) {

        toggle.addEventListener("click", function() {

            navigation.classList.toggle("open");

        });

    }


    /* Automatically Display Current Year */

    var year = document.querySelector(".year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});
/* Function for Selecting a Meal */

function showOrder(mealName) {

    var message = "You have selected " + mealName +
        ". Please contact us to complete your order.";

    alert(message);

}


/* Mobile Navigation Menu */

document.addEventListener("DOMContentLoaded", function() {

    var toggle = document.querySelector(".menu-toggle");

    var navigation = document.querySelector(".main-nav");

    if (toggle && navigation) {

        toggle.addEventListener("click", function() {

            navigation.classList.toggle("open");

        });

    }


    /* Automatically Display Current Year */

    var year = document.querySelector(".year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }


    /* Contact Form Validation */

    var contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function(event) {

            if (!contactForm.checkValidity()) {

                event.preventDefault();

                contactForm.reportValidity();

            } else if (
                contactForm.action.includes("YOUR_EMAIL_ADDRESS")
            ) {

                event.preventDefault();

                alert("Please configure the restaurant email address before sending messages.");

            }

        });

    }

});