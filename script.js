/* ================= NAVIGATION FIX ================= */

const headerHeight = document.querySelector("header").offsetHeight;

document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", function(e) {

        const targetId = this.getAttribute("href");

        if(!targetId.startsWith("#")) return;

        e.preventDefault();

        const section = document.querySelector(targetId);

        window.scrollTo({
            top: section.offsetTop - headerHeight,
            behavior: "smooth"
        });

        document.querySelectorAll("nav ul li a").forEach(l => l.classList.remove("active"));
        this.classList.add("active");
    });
});


/* ================= CERTIFICATE MODAL ================= */

const certModal = document.getElementById("certificateModal");
const certImage = document.getElementById("modalImage");
const certClose = document.getElementById("closeModal");

document.querySelectorAll(".view-cert").forEach(button => {
    button.addEventListener("click", function(e){
        e.preventDefault();

        const imgSrc = this.getAttribute("data-img");
        certImage.src = imgSrc;

        certModal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

certClose.addEventListener("click", () => {
    certModal.classList.remove("active");
    document.body.style.overflow = "auto";
});

certModal.addEventListener("click", (e) => {
    if(e.target === certModal){
        certModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
});


/* ================= PROJECT MODAL SLIDER ================= */

const projectModal = document.getElementById("projectModal");
const projectSlider = document.getElementById("projectSlider");
const projectDots = document.getElementById("projectDots");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;
let totalSlides = 0;

document.querySelectorAll(".view-project").forEach(button => {
    button.addEventListener("click", function(e){
        e.preventDefault();

        const images = this.getAttribute("data-images").split(",");

        projectSlider.innerHTML = "";
        projectDots.innerHTML = "";
        currentIndex = 0;

        images.forEach((src, index) => {

            const img = document.createElement("img");
            img.src = src.trim();
            projectSlider.appendChild(img);

            const dot = document.createElement("span");
            dot.addEventListener("click", () => goToSlide(index));
            projectDots.appendChild(dot);
        });

        totalSlides = images.length;
        updateSlider();

        projectModal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function updateSlider() {
    projectSlider.style.transform = `translateX(-${currentIndex * 100}%)`;

    document.querySelectorAll("#projectDots span").forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
}

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
});

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
});

projectModal.addEventListener("click", (e) => {
    if(e.target === projectModal){
        projectModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
});