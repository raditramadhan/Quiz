// ========================================
// DARK MODE
// ========================================

const themeBtn = document.getElementById("theme-toggle");

// Cek tema yang tersimpan
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeBtn.innerHTML = "☀️ Sun";
}else{
    themeBtn.innerHTML = "🌙 Moon";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML = "☀️ Sun";
        localStorage.setItem("theme","dark");

    }else{

        themeBtn.innerHTML = "🌙 Moon";
        localStorage.setItem("theme","light");

    }

});


// ========================================
// NAVBAR SCROLL EFFECT
// ========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.padding = "12px 8%";
        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,.25)";

    }else{

        navbar.style.padding = "18px 8%";
        navbar.style.boxShadow = "none";

    }

});


// ========================================
// SMOOTH SCROLL
// ========================================

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const tujuan = document.querySelector(this.getAttribute("href"));

        tujuan.scrollIntoView({
            behavior:"smooth"
        });

    });

});


// ========================================
// ANIMASI MUNCUL SAAT SCROLL
// ========================================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

sections.forEach(section=>{

    section.classList.add("hidden");
    observer.observe(section);

});


// ========================================
// COPYRIGHT TAHUN OTOMATIS
// ========================================

const year = new Date().getFullYear();

const copyright = document.getElementById("year");

if(copyright){
    copyright.textContent = year;
}