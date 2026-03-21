// ===========================
// Tea Products Data
// ===========================
const teaProducts = [
    {
        id: 1,
        name: "Dragon Well Green Tea",
        category: "green",
        price: 24.99,
        description: "Premium Chinese green tea with sweet, mellow flavor",
        icon: "🍵"
    },
    {
        id: 2,
        name: "Darjeeling First Flush",
        category: "black",
        price: 29.99,
        description: "Exquisite black tea from the Himalayan foothills",
        icon: "☕"
    },
    {
        id: 3,
        name: "Tie Guan Yin Oolong",
        category: "oolong",
        price: 32.99,
        description: "Classic Chinese oolong with floral notes",
        icon: "🫖"
    },
    {
        id: 4,
        name: "Chamomile Lavender",
        category: "herbal",
        price: 18.99,
        description: "Soothing herbal blend for relaxation",
        icon: "🌸"
    },
    {
        id: 5,
        name: "Silver Needle White Tea",
        category: "white",
        price: 34.99,
        description: "Delicate white tea with subtle sweetness",
        icon: "🤍"
    },
    {
        id: 6,
        name: "Sencha Green Tea",
        category: "green",
        price: 22.99,
        description: "Japanese green tea with fresh, grassy notes",
        icon: "🍵"
    },
    {
        id: 7,
        name: "Earl Grey Supreme",
        category: "black",
        price: 21.99,
        description: "Classic black tea with bergamot essence",
        icon: "☕"
    },
    {
        id: 8,
        name: "Peppermint Fresh",
        category: "herbal",
        price: 16.99,
        description: "Refreshing peppermint herbal tea",
        icon: "🌿"
    },
    {
        id: 9,
        name: "Jade Oolong",
        category: "oolong",
        price: 28.99,
        description: "Light oolong with orchid-like aroma",
        icon: "🫖"
    },
    {
        id: 10,
        name: "White Peony",
        category: "white",
        price: 26.99,
        description: "Smooth white tea with gentle flavor",
        icon: "🤍"
    },
    {
        id: 11,
        name: "Matcha Ceremonial Grade",
        category: "green",
        price: 38.99,
        description: "Premium Japanese matcha powder",
        icon: "🍵"
    },
    {
        id: 12,
        name: "Assam Bold Breakfast",
        category: "black",
        price: 19.99,
        description: "Strong, malty breakfast tea",
        icon: "☕"
    },
    {
        id: 13,
        name: "Rooibos Orange",
        category: "herbal",
        price: 17.99,
        description: "Caffeine-free rooibos with citrus notes",
        icon: "🍊"
    },
    {
        id: 14,
        name: "Da Hong Pao Oolong",
        category: "oolong",
        price: 42.99,
        description: "Legendary rock oolong tea",
        icon: "🫖"
    },
    {
        id: 15,
        name: "Moonlight White Tea",
        category: "white",
        price: 31.99,
        description: "Rare white tea with honey-like sweetness",
        icon: "🤍"
    }
];

// ===========================
// Shopping Cart
// ===========================
let cart = [];

// ===========================
// Mobile Menu Toggle
// ===========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===========================
// Load Products
// ===========================
function loadProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    const filteredProducts = filter === 'all'
        ? teaProducts
        : teaProducts.filter(product => product.category === filter);

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-category">${product.category} Tea</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// ===========================
// Filter Products
// ===========================
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        const filter = button.getAttribute('data-filter');
        loadProducts(filter);
    });
});

// ===========================
// Add to Cart
// ===========================
function addToCart(productId) {
    const product = teaProducts.find(p => p.id === productId);

    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

// ===========================
// Remove from Cart
// ===========================
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    displayCartItems();
}

// ===========================
// Update Cart UI
// ===========================
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// ===========================
// Display Cart Items
// ===========================
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = '';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity} × $${item.price.toFixed(2)}</p>
            </div>
            <div style="display: flex; align-items: center; gap: 15px;">
                <span class="cart-item-price">$${itemTotal.toFixed(2)}</span>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartTotal.textContent = total.toFixed(2);
}

// ===========================
// Cart Modal
// ===========================
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeModal = document.querySelector('.close');

cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cartModal.classList.add('active');
    displayCartItems();
});

closeModal.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// ===========================
// Checkout
// ===========================
const checkoutBtn = document.getElementById('checkoutBtn');

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification(`Thank you for your order! Total: $${total.toFixed(2)}`, 'success');

    // Clear cart
    cart = [];
    updateCartUI();
    displayCartItems();

    setTimeout(() => {
        cartModal.classList.remove('active');
    }, 2000);
});

// ===========================
// Contact Form
// ===========================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
        showNotification('Thank you for your message! We will get back to you soon.', 'success');
        contactForm.reset();
    } else {
        showNotification('Please fill in all fields.', 'error');
    }
});

// ===========================
// Notification System
// ===========================
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===========================
// Smooth Scrolling
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Navbar Scroll Effect
// ===========================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ===========================
// Initialize Page
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartUI();

    console.log('🍵 Serenity Tea House website loaded successfully!');
});
