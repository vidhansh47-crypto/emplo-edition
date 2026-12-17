// EMPLO EDITION JAVASCRIPT


// 1. LOADING SCREEN

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(function () {

        loader.style.opacity = "0";

        setTimeout(function () {

            loader.style.display = "none";

        }, 700);

    }, 1000);

});


// 2. NAVBAR SHADOW

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow =
        "0 4px 20px rgba(0,0,0,0.08)";

    } else {

        header.style.boxShadow = "none";

    }

});


// 3. SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


document.querySelectorAll(".reveal").forEach(function (element) {

    observer.observe(element);

});


// 4. CLIENT ENQUIRY FORM

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
    document.getElementById("clientName").value.trim();

    const email =
    document.getElementById("clientEmail").value.trim();

    const service =
    document.getElementById("serviceType").value;

    const details =
    document.getElementById("projectDetails").value.trim();


    const message =

    `Hello EMPLO EDITION!

    Name: ${name}

    Email: ${email}

    Service: ${service}

    Project Details: ${details}`;


    const whatsappURL =

    "https://wa.me/917339974313?text=" +

    encodeURIComponent(message);


    window.open(whatsappURL, "_blank");

});


// 5. ANIMATED STATISTICS

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target =
                Number(counter.dataset.target);

                let current = 0;

                const interval = setInterval(function () {

                    current += Math.ceil(target / 50);

                    if (current >= target) {

                        current = target;

                        clearInterval(interval);

                    }

                    counter.innerText = current;

                }, 35);

                counterObserver.unobserve(counter);

            }

        });

    },

    {
        threshold: 0.5
    }

);


counters.forEach(function (counter) {

    counterObserver.observe(counter);

});


// 6. SMOOTH NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// 7. COPYRIGHT YEAR

const footerText = document.querySelector("footer p:nth-of-type(2)");

if (footerText) {

    footerText.innerText =

    `© ${new Date().getFullYear()} EMPLO EDITION. All Rights Reserved.`;

}


console.log("EMPLO EDITION Website Loaded Successfully!");