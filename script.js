/*=====================================
    STICKY HEADER
=====================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }
});


/*=====================================
    MOBILE MENU
=====================================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (menuBtn.classList.contains("fa-bars")) {
        menuBtn.classList.remove("fa-bars");
        menuBtn.classList.add("fa-times");
    } else {
        menuBtn.classList.remove("fa-times");
        menuBtn.classList.add("fa-bars");
    }
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.classList.remove("fa-times");
        menuBtn.classList.add("fa-bars");
    });
});


/*=====================================
    SMOOTH SCROLL
=====================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            window.scrollTo({
                top: target.offsetTop - 80,
                behavior:"smooth"
            });

        }

    });

});


/*=====================================
    ACTIVE NAV LINK
=====================================*/

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/*=====================================
    SCROLL REVEAL
=====================================*/

const reveals = document.querySelectorAll(".fade-up");

function revealElements(){

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < trigger){

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealElements);

revealElements();


/*=====================================
    MENU FILTER
=====================================*/

const filterBtns = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        filterBtns.forEach(button=>button.classList.remove("active"));

        btn.classList.add("active");

        const category = btn.dataset.filter;

        menuCards.forEach(card=>{

            if(category==="all"){

                card.style.display="flex";

            }

            else if(card.dataset.category===category){

                card.style.display="flex";

            }

            else{

                card.style.display="none";

            }

        });

    });

});


/*=====================================
    COUNTER ANIMATION
=====================================*/

const counters = document.querySelectorAll(".counter");

function runCounter(counter){

    const target = +counter.dataset.target;

    let count = 0;

    const speed = target/120;

    const update = ()=>{

        count += speed;

        if(count < target){

            counter.innerText = Math.ceil(count);

            requestAnimationFrame(update);

        }else{

            counter.innerText = target;

        }

    }

    update();

}

const counterObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            runCounter(entry.target);

            counterObserver.unobserve(entry.target);

        }

    });

});

counters.forEach(counter=>counterObserver.observe(counter));


/*=====================================
    TESTIMONIAL SLIDER
=====================================*/

const testimonials = document.querySelectorAll(".testimonial-card");

let testimonialIndex = 0;

function showTestimonials(){

    testimonials.forEach(card=>{

        card.style.display="none";

    });

    testimonials[testimonialIndex].style.display="block";

}

if(testimonials.length){

    showTestimonials();

    setInterval(()=>{

        testimonialIndex++;

        if(testimonialIndex>=testimonials.length){

            testimonialIndex=0;

        }

        showTestimonials();

    },5000);

}


/*=====================================
    RESERVATION FORM
=====================================*/

const reservationForm = document.querySelector("#reservationForm");

if(reservationForm){

reservationForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name = reservationForm.querySelector("#name").value.trim();
    const email = reservationForm.querySelector("#email").value.trim();
    const phone = reservationForm.querySelector("#phone").value.trim();
    const date = reservationForm.querySelector("#date").value;

    if(name==="" || email==="" || phone==="" || date===""){

        alert("Please fill in all required fields.");

        return;

    }

    alert("Reservation request received!");

    reservationForm.reset();

});

}


/*=====================================
    CONTACT FORM
=====================================*/

const contactForm=document.querySelector("#contactForm");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const inputs=contactForm.querySelectorAll("input, textarea");

    let valid=true;

    inputs.forEach(input=>{

        if(input.value.trim()===""){

            valid=false;

        }

    });

    if(!valid){

        alert("Please complete the form.");

        return;

    }

    alert("Thank you! Your message has been sent.");

    contactForm.reset();

});

}


/*=====================================
    GALLERY HOVER EFFECT
=====================================*/

const galleryItems=document.querySelectorAll(".gallery-item");

galleryItems.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        item.style.transform="translateY(-10px)";

    });

    item.addEventListener("mouseleave",()=>{

        item.style.transform="translateY(0)";

    });

});


/*=====================================
    CURRENT YEAR
=====================================*/

const year=document.querySelector("#year");

if(year){

    year.textContent=new Date().getFullYear();

}


/*=====================================
    PRELOADER (Optional)
=====================================*/

window.addEventListener("load",()=>{

    const loader=document.querySelector(".loader");

    if(loader){

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },500);

    }

});


//const form = document.getElementById("contact-form");


emailjs.init({
    publicKey: "N2IZgeaumsrzxbhNk",
});

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    emailjs.sendForm(
        "service_h32dcmb",
        "template_70nmy3l",
        this
    )
    .then(function () {
        alert("Message sent successfully!");
        form.reset();
    })
    .catch(function (error) {
        console.error(error);
        alert("Failed to send message");
    });
});