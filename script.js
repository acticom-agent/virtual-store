// State
let cart = [];
let totalPrice = 0;
const PIN_CODE = "1234";

// DOM Elements
const productsContainer = document.getElementById("products-container");
const cartItemsContainer = document.getElementById("cart-items");
const totalPriceElement = document.getElementById("total-price");
const checkoutButton = document.getElementById("checkout-button");

// Data
const initialProducts = [
    {
        id: 1,
        name: "Plyšový medvídek",
        price: 80,
        image: "https://via.placeholder.com/150/ff7f7f/333333?text=Medvidek"
    },
    {
        id: 2,
        name: "Lego Stavebnice",
        price: 450,
        image: "https://via.placeholder.com/150/7fff7f/333333?text=Lego"
    },
    {
        id: 3,
        name: "Herní Konzole",
        price: 1200,
        image: "https://via.placeholder.com/150/7f7fff/333333?text=Konzole"
    }
];

// Map of current prices to track inflation
const currentPrices = {};

// DLC 2: Každý produkt se bude volat pomocí jedné funkce s parametrem
function renderProduct(product) {
    if (!currentPrices[product.id]) {
        currentPrices[product.id] = product.price;
    }

    const price = currentPrices[product.id];

    // Determine color for the individual product (DLC 1 logic applied to individual item visually if desired, but we need it on total price)
    let colorClass = "price-green";
    if (price >= 100 && price < 1000) {
        colorClass = "price-orange";
    } else if (price >= 1000) {
        colorClass = "price-red";
    }

    const productDiv = document.createElement("div");
    productDiv.className = "product";
    productDiv.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="${colorClass}">${price.toFixed(2)} Kč</p>
        <button onclick="addToCart(${product.id}, '${product.name}')">Koupit</button>
    `;
    
    return productDiv;
}

function renderProducts() {
    productsContainer.innerHTML = "";
    initialProducts.forEach(product => {
        productsContainer.appendChild(renderProduct(product));
    });
}

// Function to handle adding to cart
function addToCart(id, name) {
    const price = currentPrices[id];
    cart.push({ id, name, price });
    totalPrice += price;
    
    // DLC 3: Při kliknutí na tlačítko koupit se cena produktu začne zvedat (inflace)
    currentPrices[id] = currentPrices[id] * 1.10; // 10% inflation per click

    updateCartUI();
    renderProducts(); // Re-render to show updated price
}

// Function to update cart UI and total price
function updateCartUI() {
    // Render list
    cartItemsContainer.innerHTML = "";
    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${item.name}</span> <span>${item.price.toFixed(2)} Kč</span>`;
        cartItemsContainer.appendChild(li);
    });

    // Update total price text
    totalPriceElement.innerText = totalPrice.toFixed(2);

    // DLC 1: Cena za položky se bude ukazovat zeleně, oranžově nebo červeně
    totalPriceElement.className = ""; // clear existing
    if (totalPrice < 100) {
        totalPriceElement.classList.add("price-green");
    } else if (totalPrice >= 100 && totalPrice < 1000) {
        totalPriceElement.classList.add("price-orange");
    } else if (totalPrice >= 1000) {
        totalPriceElement.classList.add("price-red");
    }
}

// Checkout Logic
checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Košík je prázdný!");
        return;
    }

    const enteredPin = prompt("Zadejte PIN pro potvrzení nákupu (nápověda: 1234):");
    
    if (enteredPin === null) return; // User cancelled

    if (enteredPin === PIN_CODE) {
        // Correct PIN
        alert("Nákup úspěšný! Děkujeme.");
        cart = [];
        totalPrice = 0;
        updateCartUI();
    } else {
        // Wrong PIN -> Double the price
        alert("Špatný PIN! Cena vašeho nákupu se zdvojnásobila.");
        totalPrice *= 2;
        // Also update prices in cart visually to reflect doubling
        cart = cart.map(item => ({...item, price: item.price * 2}));
        updateCartUI();
    }
});

// Initialize
renderProducts();