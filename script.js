/* ========================================= */
/* script.js */
/* ========================================= */


/* =========================================
   MOBILE NAVBAR
========================================= */

const menuBtn =
document.getElementById("menu-btn");

const navLinks =
document.getElementById("nav-links");

if(menuBtn){

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("show");

    });

}


/* =========================================
   DARK / LIGHT MODE
========================================= */

const themeBtn =
document.getElementById("theme-toggle");

if(themeBtn){

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

    });

}


/* =========================================
   SEARCH FEATURE
========================================= */

function searchFiles(){

    let input =
    document.getElementById("search");

    let filter =
    input.value.toLowerCase();

    let cards =
    document.querySelectorAll(".feature-card");

    cards.forEach((card) => {

        let text =
        card.innerText.toLowerCase();

        if(text.includes(filter)){

            card.style.display = "block";

        }
        else{

            card.style.display = "none";

        }

    });

}


/* =========================================
   COUNTER ANIMATION
========================================= */

const counters =
document.querySelectorAll(".counter");

counters.forEach((counter) => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target =
        +counter.getAttribute("data-target");

        const current =
        +counter.innerText;

        const increment =
        target / 100;

        if(current < target){

            counter.innerText =
            `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter, 20);

        }
        else{

            counter.innerText = target;

        }

    };

    updateCounter();

});


/* =========================================
   NOTIFICATION
========================================= */

function showNotification(){

    const notification =
    document.getElementById("notification");

    notification.style.display = "block";

    setTimeout(() => {

        notification.style.display = "none";

    }, 3000);

}


/* =========================================
   ACTIVE SIDEBAR
========================================= */

const menuItems =
document.querySelectorAll(".sidebar ul li");

menuItems.forEach((item) => {

    item.addEventListener("click", () => {

        menuItems.forEach((i) => {

            i.classList.remove("active");

        });

        item.classList.add("active");

    });

});


/* =========================================
   PAGE LOADER
========================================= */

window.addEventListener("load", () => {

    const loader =
    document.getElementById("loader");

    loader.style.display = "none";

});


/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(
    "SecureShare Cybersecurity UI Loaded"
);
/* =========================================
   LOGIN SYSTEM
========================================= */

function loginUser(event){

    event.preventDefault();

    let role =
    document.getElementById("role").value;

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    let message =
    document.getElementById("message");

    // ADMIN LOGIN

    if(email === "admin@gmail.com"
        &&
       password === "admin123"){

        localStorage.setItem(
            "userRole",
            "admin"
        );

        message.innerHTML =
        "Admin Login Successful";

        message.style.color =
        "lightgreen";

        setTimeout(() => {

            window.location.href =
            "dashboard.html";

        },1000);

        return;
    }

    // STUDENT LOGIN

    if(role === "student"
        &&
       email === "student@gmail.com"
        &&
       password === "1234"){

        localStorage.setItem(
            "userRole",
            "student"
        );

        message.innerHTML =
        "Student Login Successful";

        message.style.color =
        "lightgreen";

        setTimeout(() => {

            window.location.href =
            "student-dashboard.html";

        },1000);

        return;
    }

    // FACULTY LOGIN

    if(role === "faculty"
        &&
       email === "faculty@gmail.com"
        &&
       password === "1234"){

        localStorage.setItem(
            "userRole",
            "faculty"
        );

        message.innerHTML =
        "Faculty Login Successful";

        message.style.color =
        "lightgreen";

        setTimeout(() => {

            window.location.href =
            "faculty-dashboard.html";

        },1000);

        return;
    }

    message.innerHTML =
    "Invalid Credentials";

    message.style.color =
    "red";

}

   
/* =========================================
   REGISTER SYSTEM
========================================= */

function registerUser(event){

    event.preventDefault();

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("register-email").value;

    let password =
    document.getElementById("register-password").value;

    let message =
    document.getElementById("register-message");

    if(name === "" ||
       email === "" ||
       password === ""){

        message.innerHTML =
        "Please fill all fields";

        message.style.color =
        "red";

        return;
    }

    message.innerHTML =
    "Registration Successful";

    message.style.color =
    "lightgreen";

}
/* =========================================
   CONTACT FORM
========================================= */

function contactForm(event){

    event.preventDefault();

    let message =
    document.getElementById("contact-message");

    message.innerHTML =
    "Message Sent Successfully";

    message.style.color =
    "lightgreen";

}
/* =========================================
   LOGOUT FUNCTION
========================================= */

function logoutUser(){

    alert("Logged Out Successfully");

    window.location.href =
    "login.html";

}
/* =========================================
UPLOAD PAGE PROTECTION
========================================= */

if(window.location.pathname.includes("upload.html")){

    let role =
    localStorage.getItem("userRole");

    if(role !== "faculty"){

        alert(
            "Only Faculty Members Can Upload Files"
        );

        window.location.href =
        "student-dashboard.html";
    }

}