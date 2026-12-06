
// FOOD DATA
const foods = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 299,
        description: "Fresh cheese, tomato and basil.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
    },
    {
        id: 2,
        name: "Chicken Burger",
        category: "Burger",
        price: 199,
        description: "Juicy chicken with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 3,
        name: "Italian Pasta",
        category: "Pasta",
        price: 249,
        description: "Creamy pasta with Italian herbs.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
        id: 4,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 349,
        description: "Loaded with delicious melted cheese.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
        id: 5,
        name: "Classic Burger",
        category: "Burger",
        price: 179,
        description: "Classic burger with crispy lettuce.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600"
    },
    {
        id: 6,
        name: "Cold Coffee",
        category: "Drinks",
        price: 129,
        description: "Refreshing chilled coffee.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
        id: 7,
        name: "White Sauce Pasta",
        category: "Pasta",
        price: 279,
        description: "Creamy white sauce and fresh herbs.",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600"
    },
    {
        id: 8,
        name: "Fresh Orange Juice",
        category: "Drinks",
        price: 99,
        description: "Freshly squeezed orange juice.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
    },
    {
        id: 9,
        name: "Double Cheese Burger",
        category: "Burger",
        price: 249,
        description: "Double cheese with a juicy patty.",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600"
    }
];

// SELECT ELEMENTS
const foodGrid = document.getElementById("foodGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");

let selectedCategory = "All";
let cart = [];
let currentAuthMode = "login";

// TOAST MESSAGE
function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// DISPLAY FOOD
function displayFoods() {
    const searchText = searchInput.value.toLowerCase();

    const filteredFoods = foods.filter(food => {
        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    foodGrid.innerHTML = "";

    if (filteredFoods.length === 0) {
        foodGrid.innerHTML =
            '<p class="no-results">No food found. Try another search!</p>';
        return;
    }

    filteredFoods.forEach(food => {
        const card = document.createElement("article");
        card.className = "food-card";

        card.innerHTML = `
            <img src="${food.image}" alt="${food.name}" loading="lazy">
            <div class="food-details">
                <h3>${food.name}</h3>
                <p>${food.description}</p>
                <div class="food-bottom">
                    <span class="food-price">₹${food.price}</span>
                    <button class="add-btn" data-id="${food.id}">
                        <i class="fa-solid fa-plus"></i> Add
                    </button>
                </div>
            </div>
        `;

        foodGrid.appendChild(card);
    });
}

// SEARCH FOOD
searchInput.addEventListener("input", displayFoods);

// CATEGORY FILTER
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        displayFoods();
    });
});

// ADD FOOD TO CART
foodGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-btn");

    if (!button) return;

    const id = Number(button.dataset.id);
    const food = foods.find(item => item.id === id);

    if (!food) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();
    showToast(food.name + " added to cart!");
});

// UPDATE CART
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price * item.quantity}</p>

                <div class="quantity-controls">
                    <button data-action="decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button data-action="increase" data-id="${item.id}">+</button>
                </div>
            </div>
        `;

        cartItems.appendChild(div);
    });

    cartCount.textContent = count;
    cartTotal.textContent = "₹" + total;
}

// CART QUANTITY CONTROL
document.getElementById("cartItems").addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(food => food.id === id);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    } else if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(food => food.id !== id);
        }
    }

    updateCart();
});

// CART OPEN / CLOSE
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function openCart() {
    cartPanel.classList.add("open");
    overlay.classList.add("show");
}

function closeCart() {
    cartPanel.classList.remove("open");
    overlay.classList.remove("show");
}

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// CHECKOUT DEMO
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    showToast("Demo order placed! Total: ₹" + total);

    cart = [];
    updateCart();
    closeCart();
});

// DARK / LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");

    themeToggle.innerHTML = theme === "dark"
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

    localStorage.setItem("restaurantTheme", theme);
}

const savedTheme = localStorage.getItem("restaurantTheme") || "light";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark")
        ? "light"
        : "dark";

    setTheme(newTheme);
});

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuToggle.innerHTML = navLinks.classList.contains("show")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// RESERVATION FORM
const bookingDate = document.getElementById("bookingDate");

// Prevent booking past dates
const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

bookingDate.min = localToday;

document.getElementById("reservationForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("guestName").value;
    const email = document.getElementById("guestEmail").value;
    const phone = document.getElementById("guestPhone").value;
    const date = bookingDate.value;
    const time = document.getElementById("bookingTime").value;
    const guests = document.getElementById("guestCount").value;

    if (date < localToday) {
        showToast("Please select a valid date!");
        return;
    }

    const reservation = {
        name,
        email,
        phone,
        date,
        time,
        guests
    };

    // Demo: save reservation in browser
    const reservations = JSON.parse(
        localStorage.getItem("restaurantBookings") || "[]"
    );

    reservations.push(reservation);

    localStorage.setItem(
        "restaurantBookings",
        JSON.stringify(reservations)
    );

    showToast("Reservation submitted successfully!");

    event.target.reset();
});

// LOGIN / SIGNUP
const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authName = document.getElementById("authName");
const authForm = document.getElementById("authForm");
const authSubmit = document.getElementById("authSubmit");
const switchAuth = document.getElementById("switchAuth");
const switchText = document.getElementById("switchText");

function updateAuthUI() {
    const isSignup = currentAuthMode === "signup";

    authTitle.textContent = isSignup ? "Create Account" : "Welcome Back!";
    authSubtitle.textContent = isSignup
        ? "Sign up to get started"
        : "Login to your account";

    authName.hidden = !isSignup;
    authName.required = isSignup;

    authSubmit.textContent = isSignup ? "Sign Up" : "Login";

    switchText.textContent = isSignup
        ? "Already have an account?"
        : "Don't have an account?";

    switchAuth.textContent = isSignup ? "Login" : "Sign Up";
}

document.getElementById("openAuth").addEventListener("click", () => {
    currentAuthMode = "login";
    updateAuthUI();
    authModal.classList.add("show");
});

document.getElementById("closeAuth").addEventListener("click", () => {
    authModal.classList.remove("show");
});

switchAuth.addEventListener("click", () => {
    currentAuthMode = currentAuthMode === "login"
        ? "signup"
        : "login";

    updateAuthUI();
});

authModal.addEventListener("click", event => {
    if (event.target === authModal) {
        authModal.classList.remove("show");
    }
});

authForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = authName.value.trim();
    const email = document.getElementById("authEmail").value.trim().toLowerCase();
    const password = document.getElementById("authPassword").value;

    // Demo-only account storage. Never store real passwords in localStorage.
    const users = JSON.parse(
        localStorage.getItem("restaurantUsers") || "[]"
    );

    if (currentAuthMode === "signup") {
        if (users.some(user => user.email === email)) {
            showToast("This email is already registered!");
            return;
        }

        users.push({
            name,
            email
        });

        localStorage.setItem(
            "restaurantUsers",
            JSON.stringify(users)
        );

        showToast("Account created! Now login.");
        currentAuthMode = "login";
        updateAuthUI();
        authForm.reset();

    } else {
        const user = users.find(user => user.email === email);

        if (!user) {
            showToast("Account not found. Please sign up first.");
            return;
        }

        showToast("Welcome back, " + user.name + "!");

        document.getElementById("openAuth").textContent = "Hi, " + user.name;

        localStorage.setItem("restaurantLoggedIn", email);

        authModal.classList.remove("show");
        authForm.reset();
    }
});

// INITIALIZE
displayFoods();
updateCart();

// Restore demo login display
const loggedInEmail = localStorage.getItem("restaurantLoggedIn");

if (loggedInEmail) {
    const users = JSON.parse(
        localStorage.getItem("restaurantUsers") || "[]"
    );

    const user = users.find(item => item.email === loggedInEmail);

    if (user) {
        document.getElementById("openAuth").textContent = "Hi, " + user.name;
    }
}
