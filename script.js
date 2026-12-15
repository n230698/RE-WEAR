alert("Welcome to REWEAR! Old Jewellery, New Stories.");

// 1. Time Based Greeting

let hour = new Date().getHours();
let greeting = document.getElementById("greeting");

if (hour < 12) {
    greeting.textContent = "Good Morning!";
}
else if (hour < 17) {
    greeting.textContent = "Good Afternoon!";
}
else {
    greeting.textContent = "Good Evening!";
}


// 2. Jewellery Product Details

let products = [
    {
        name: "Golden Earrings",
        category: "Earrings",
        description: "Beautiful redesigned golden earrings.",
        price: 299,
        image: "Assets/charm necklace.jpeg"
    },

    {
        name: "Pearl Necklace",
        category: "Necklaces",
        description: "Elegant pearl jumka.",
        price: 599,
        image: "Assets/earrings.jpeg"
    },

    {
        name: "Classic Bracelet",
        category: "Bracelets",
        description: "A simple necklace.",
        price: 399,
        image: "Assets/necklace.jpeg"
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
        description: "A beautiful finger ring.",
        price: 699,
        image: "Assets/fingerring.jpeg"
    },

   
];


// 3. Display Products Using Loop

let productContainer =
    document.getElementById("product-container");

function displayProducts() {

    productContainer.innerHTML = "";

    for (let i = 0; i < products.length; i++) {

        let card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${products[i].image}"
                 alt="${products[i].name}">

            <h3>${products[i].name}</h3>

            <p>${products[i].description}</p>

            <p class="price">₹${products[i].price}</p>

            <button class="add-btn" data-index="${i}">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);
    }
}

displayProducts();


// 4. Add to Cart

let cartCount = 0;

let cart = document.getElementById("cart-count");

let cartMessage = document.getElementById("cart-message");

productContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-btn")) {

        let index = event.target.getAttribute("data-index");

        cartCount++;

        cart.textContent = cartCount;

        cartMessage.textContent =
            products[index].name + " added to your cart!";
    }

});


// 5. Dark Mode and Light Mode

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "Light Mode";

    }
    else {

        themeBtn.textContent = "Dark Mode";

    }

});


// 6. Current Year in Footer

document.getElementById("year").textContent =
    new Date().getFullYear();


// 7. Back to Top Button

let backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 8. Contact Form Validation

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {

        event.preventDefault();

        alert("Please enter your name correctly.");

    }

    else if (!emailPattern.test(email)) {

        event.preventDefault();

        alert("Please enter a valid email address.");

    }

    else if (message.length < 10) {

        event.preventDefault();

        alert("Please enter a message with at least 10 characters.");

    }

    else {

        let answer = confirm("Do you want to submit your message?");

        if (!answer) {

            event.preventDefault();

        }
        else {

            alert("Thank you for contacting Rewear!");

        }

    }

});


// 9. External Links Confirmation

let externalLinks = document.querySelectorAll(".external-link");

externalLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        let answer = confirm("Do you want to open this website?");

        if (!answer) {

            event.preventDefault();

        }

    });

});
