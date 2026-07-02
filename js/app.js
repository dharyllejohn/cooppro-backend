// ===========================
// AOS INIT
// ===========================

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// ===========================
// STICKY NAVBAR
// ===========================

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.padding = "10px 0";
        navbar.style.background = "rgba(255,255,255,.97)";
        navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,.12)";

    } else {

        navbar.style.padding = "18px 0";
        navbar.style.background = "rgba(255,255,255,.88)";
        navbar.style.boxShadow = "0 8px 30px rgba(0,0,0,.08)";

    }

});

// ===========================
// SMOOTH SCROLL
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// ===========================
// ACTIVE NAV LINK
// ===========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===========================
// COUNTER ANIMATION
// ===========================

const counters = document.querySelectorAll(".stats h2");

const runCounter = () => {

    counters.forEach(counter => {

        const text = counter.innerText;

        const target = parseInt(text.replace(/\D/g, ""));

        if (!target) return;

        let count = 0;

        const speed = target / 100;

        const update = () => {

            count += speed;

            if (count < target) {

                if (text.includes("%")) {
                    counter.innerText = Math.floor(count) + "%";
                } else if (text.includes("+")) {
                    counter.innerText = Math.floor(count) + "+";
                } else {
                    counter.innerText = Math.floor(count);
                }

                requestAnimationFrame(update);

            } else {

                counter.innerText = text;

            }

        };

        update();

    });

};

let counterStarted = false;

window.addEventListener("scroll", () => {

    const stats = document.querySelector(".stats");

    if (!stats) return;

    const trigger = stats.getBoundingClientRect().top;

    if (trigger < window.innerHeight && !counterStarted) {

        counterStarted = true;

        runCounter();

    }

});

// ===========================
// BACK TO TOP BUTTON
// ===========================

const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
bottom:30px;
right:30px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#005BAC;
color:#fff;
font-size:18px;
cursor:pointer;
display:none;
z-index:9999;
box-shadow:0 10px 20px rgba(0,0,0,.2);
transition:.3s;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===========================
// BUTTON HOVER EFFECT
// ===========================

topBtn.addEventListener("mouseenter", () => {

    topBtn.style.transform = "translateY(-5px)";

});

topBtn.addEventListener("mouseleave", () => {

    topBtn.style.transform = "translateY(0)";

});

// ===========================
// PAGE LOADED
// ===========================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});
//==========================
// LOAN CALCULATOR
//==========================

function calculateLoan(){

const amount=document.getElementById("amount").value;

const months=document.getElementById("months").value;

if(amount===""||months==="") return;

const payment=(amount/months).toFixed(2);

document.getElementById("result").innerHTML=

"Monthly Payment: ₱"+payment;

}
// ===========================
// LOAN FORM DEMO
// ===========================

const loanForm = document.getElementById("loanForm");

if (loanForm) {

    loanForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert("Thank you! Your loan application has been submitted successfully.");

        loanForm.reset();

    });

}