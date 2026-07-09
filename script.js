// ===============================
// FAITH HILL CHAPEL
// script.js
// ===============================

// Initialize AOS (only if loaded)
if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 1000,
        once: true
    });
}

// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML='<i class="fa-solid fa-xmark"></i>';
    }else{
        menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';
    }

});

// Close menu when clicking a link

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

        menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';

    });

});

// ===============================
// STICKY HEADER
// ===============================

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>80){

        header.style.background="rgba(0,0,0,.85)";
        header.style.boxShadow="0 10px 25px rgba(0,0,0,.4)";

    }

    else{

        header.style.background="rgba(0,0,0,.25)";
        header.style.boxShadow="none";

    }

});

// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("current");

if(link.getAttribute("href")==="#" + current){

link.classList.add("current");

}

});

});

// ===============================
// HERO TEXT ANIMATION
// ===============================

const heroTitle=document.querySelector(".hero h1");

heroTitle.animate(

[
{
opacity:0,
transform:"translateY(-40px)"
},
{
opacity:1,
transform:"translateY(0)"
}
],

{
duration:1800,
iterations:1
}

);

// ===============================
// FLOATING SCROLL ICON
// ===============================

const scrollIcon=document.querySelector(".scroll-down");

setInterval(()=>{

scrollIcon.classList.toggle("bounce");

},1000);

// ===============================
// YEAR IN FOOTER
// ===============================

const footer=document.querySelector("footer p");

footer.innerHTML=`© ${new Date().getFullYear()} Faith Hill Chapel Ghana. All Rights Reserved.`;