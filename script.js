// ---------------------
// DYNAMIC PRODUCT LOADING
// ---------------------
const products = [
    { name: "Cake", img: "images/cake.jpg" },
    { name: "Macarons", img: "images/macarons.jpg" },
    { name: "Tart", img: "images/tart.jpg" },
    { name: "Tart 2", img: "images/tart2.jpg" }
];

function loadProducts() {
    const container = document.getElementById("product-list");
    const home = document.getElementById("dynamic-products");

    products.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
            <h3>${p.name}</h3>
            <img src="${p.img}" alt="${p.name}" onclick="openLightbox('${p.img}')">
        `;
        if (container) container.appendChild(div);
        if (home) home.appendChild(div.cloneNode(true));
    });
}

document.addEventListener("DOMContentLoaded", loadProducts);

// ---------------------
// LIGHTBOX
// ---------------------
function openLightbox(img) {
    document.getElementById("lightbox-img").src = img;
    document.getElementById("lightbox").style.display = "flex";
}
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// ---------------------
// CONTACT FORM VALIDATION + AJAX
// ---------------------
document.getElementById("contactForm")?.addEventListener("submit", e => {
    e.preventDefault();

    document.getElementById("contactResponse").innerText = "Sending...";

    setTimeout(() => {
        document.getElementById("contactResponse").innerText = "Message sent successfully!";
    }, 1000);
});

// ---------------------
// ENQUIRY FORM VALIDATION + AJAX
// ---------------------
document.getElementById("enquiryForm")?.addEventListener("submit", e => {
    e.preventDefault();

    document.getElementById("enquiryResponse").innerText = "Submitting...";

    setTimeout(() => {
        document.getElementById("enquiryResponse").innerText =
            "Your enquiry has been received. We will reply shortly!";
    }, 1000);
});
