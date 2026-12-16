// REWEAR - interactive landing page

// Welcome message and time-based greeting
alert("Welcome to REWEAR! Old Jewellery, New Stories.");

const hour = new Date().getHours();
const greeting = document.getElementById("greeting");

if (hour < 12) {
    greeting.textContent = "Good Morning! Give your jewellery a fresh start.";
} else if (hour < 17) {
    greeting.textContent = "Good Afternoon! Discover a new story in every piece.";
} else {
    greeting.textContent = "Good Evening! Let your treasured pieces shine again.";
}

// Product data: six products for the REWEAR collection
const products = [
    {
        name: "Golden Earrings",
        category: "Earrings",
        description: "Beautiful redesigned golden earrings.",
        price: 299,
        image: "Assets/earrings.jpeg"
    },
    {
        name: "Pearl Necklace",
        category: "Necklaces",
        description: "An elegant necklace with a timeless pearl look.",
        price: 599,
        image: "Assets/necklace.jpeg"
    },
    {
        name: "Classic Bracelet",
        category: "Bracelets",
        description: "A simple finger ring.",
        price: 399,
        image: "Assets/fingerring.jpeg"
    },
    {
        name: "Traditional Jhumkas",
        category: "Earrings",
        description: "Traditional earrings with a modern touch.",
        price: 499,
        image: "Assets/jumka.jpeg"
    },
    {
        name: "Charm Necklace",
        category: "Necklaces",
        description: "A delicate necklace with a charming pendant.",
        price: 699,
        image: "Assets/charm necklace.jpeg"
    }
    
];

// Generate product cards using a loop and semantic article elements
const productContainer = document.getElementById("product-container");

function displayProducts() {
    productContainer.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${products[i].image}" alt="${products[i].name}">
            <h3>${products[i].name}</h3>
            <p>${products[i].description}</p>
            <p class="price">₹${products[i].price}</p>
            <button class="add-btn" type="button" data-index="${i}">Add to Cart</button>
        `;
        productContainer.appendChild(card);
    }
}

displayProducts();

// Add to Cart counter and message
let cartCount = 0;
const cart = document.getElementById("cart-count");
const cartMessage = document.getElementById("cart-message");

productContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("add-btn")) {
        const index = Number(event.target.getAttribute("data-index"));
        cartCount++;
        cart.textContent = cartCount;
        cartMessage.textContent = products[index].name + " added to your cart!";
    }
});

// Dark and light theme toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const darkModeEnabled = document.body.classList.contains("dark");
    themeBtn.textContent = darkModeEnabled ? "Light Mode" : "Dark Mode";
    themeBtn.setAttribute("aria-label", darkModeEnabled ? "Switch to light theme" : "Switch to dark theme");
});

// Insert current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Back to Top link appears only after scrolling 300px
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});

// Contact form validation with visible page messages
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {
        event.preventDefault();
        formMessage.textContent = "Please enter your name using at least 3 characters.";
        formMessage.style.color = "#b3261e";
    } else if (!emailPattern.test(email)) {
        event.preventDefault();
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "#b3261e";
    } else if (message.length < 10) {
        event.preventDefault();
        formMessage.textContent = "Please enter a message with at least 10 characters.";
        formMessage.style.color = "#b3261e";
    } else {
        const answer = confirm("Do you want to submit your message?");
        if (!answer) {
            event.preventDefault();
            formMessage.textContent = "Your message was not submitted.";
        } else {
            formMessage.textContent = "Thank you for contacting REWEAR!";
            formMessage.style.color = "#287a3d";
        }
    }
});

// Ask for confirmation before opening external social links
const externalLinks = document.querySelectorAll(".external-link");

externalLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        const answer = confirm("Do you want to open this website?");
        if (!answer) {
            event.preventDefault();
        }
    });
});
