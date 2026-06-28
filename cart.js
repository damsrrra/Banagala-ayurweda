// Banagala Cart and Modal Management System

document.addEventListener("DOMContentLoaded", () => {
    // 1. Inject FontAwesome and dynamic overlays
    injectAssets();
    
    // 2. Initialize cart state
    initializeCart();

    // 3. Setup event listeners (using delegation)
    setupGlobalEventListeners();

    // 4. Update UI indicators
    updateCartUI();
});

// FontAwesome injection + Shared Drawer and Modal Markup Injection
function injectAssets() {
    // Inject FontAwesome stylesheet
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const faLink = document.createElement("link");
        faLink.rel = "stylesheet";
        faLink.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
        document.head.appendChild(faLink);
    }

    // Inject Navigation Scroll Behavior
    window.addEventListener("scroll", () => {
        const header = document.querySelector("header");
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
    });

    // Create Cart Drawer HTML
    const cartDrawerHTML = `
        <div class="drawer-overlay" id="cartOverlay"></div>
        <div class="cart-drawer" id="cartDrawer">
            <div class="drawer-header">
                <h3><i class="fas fa-shopping-leaf"></i> Your Remedy Bag</h3>
                <button class="drawer-close" id="cartCloseBtn"><i class="fas fa-times"></i></button>
            </div>
            <div class="drawer-body" id="cartDrawerBody">
                <!-- Cart items will be loaded dynamically here -->
            </div>
            <div class="drawer-footer" id="cartDrawerFooter">
                <div class="cart-summary-row">
                    <span>Subtotal</span>
                    <span id="cartSubtotal">$0.00</span>
                </div>
                <div class="cart-summary-row">
                    <span>Shipping</span>
                    <span id="cartShipping">FREE</span>
                </div>
                <div class="cart-summary-total">
                    <span>Total</span>
                    <span id="cartTotal">$0.00</span>
                </div>
                <button class="btn btn-primary" style="width: 100%;" id="checkoutOpenBtn">Proceed to Checkout</button>
            </div>
        </div>
    `;

    // Create Product Detail Modal HTML
    const productModalHTML = `
        <div class="modal-overlay" id="productModal">
            <div class="modal-content-wrapper">
                <button class="modal-close" id="productModalCloseBtn"><i class="fas fa-times"></i></button>
                <div class="product-detail-modal" id="productModalBody">
                    <!-- Loaded dynamically -->
                </div>
            </div>
        </div>
    `;

    // Create Checkout Modal HTML
    const checkoutModalHTML = `
        <div class="modal-overlay" id="checkoutModal">
            <div class="modal-content-wrapper checkout-modal-wrapper">
                <button class="modal-close" id="checkoutCloseBtn"><i class="fas fa-times"></i></button>
                <div class="checkout-wizard">
                    <div class="checkout-steps">
                        <div class="checkout-step active" id="stepIndicator1">1</div>
                        <div class="checkout-step-line" id="stepLine1"></div>
                        <div class="checkout-step active" id="stepIndicator2">2</div>
                        <div class="checkout-step-line" id="stepLine2"></div>
                        <div class="checkout-step" id="stepIndicator3">3</div>
                    </div>
                    
                    <div class="checkout-form-container" id="checkoutWizardBody">
                        <!-- Step contents injected here -->
                    </div>
                </div>
            </div>
        </div>
    `;

    // Append to body if not already present
    if (!document.getElementById("cartDrawer")) {
        const div = document.createElement("div");
        div.innerHTML = cartDrawerHTML;
        document.body.appendChild(div.firstElementChild);
        document.body.appendChild(div.lastElementChild);
    }
    if (!document.getElementById("productModal")) {
        const div = document.createElement("div");
        div.innerHTML = productModalHTML;
        document.body.appendChild(div);
    }
    if (!document.getElementById("checkoutModal")) {
        const div = document.createElement("div");
        div.innerHTML = checkoutModalHTML;
        document.body.appendChild(div);
    }
}

// Global state variables
let cart = [];
let checkoutStep = 1;
let checkoutData = {
    shipping: { name: "", email: "", address: "", city: "", zip: "" },
    payment: { cardName: "", cardNumber: "", expiry: "", cvv: "" }
};

function initializeCart() {
    const savedCart = localStorage.getItem("banagala_cart");
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
        }
    }
}

function saveCart() {
    localStorage.setItem("banagala_cart", JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    // 1. Update header badges
    const counts = document.querySelectorAll(".cart-count");
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    counts.forEach(el => {
        el.textContent = totalCount;
        el.style.display = totalCount > 0 ? "flex" : "none";
    });

    // 2. Populate cart drawer items
    const body = document.getElementById("cartDrawerBody");
    const footer = document.getElementById("cartDrawerFooter");
    if (!body) return;

    if (cart.length === 0) {
        body.innerHTML = `
            <div class="empty-cart-message">
                <i class="fas fa-shopping-basket"></i>
                <h3>Your bag is empty</h3>
                <p>Explore our organic remedies and find the perfect balance for your body.</p>
                <a href="shop.html" class="btn btn-secondary" style="margin-top: 1.5rem;">Shop Remedies</a>
            </div>
        `;
        if (footer) footer.style.display = "none";
    } else {
        if (footer) footer.style.display = "block";
        
        let subtotal = 0;
        let itemsHTML = "";

        cart.forEach(item => {
            const product = PRODUCTS.find(p => p.id === item.productId);
            if (product) {
                const itemTotal = product.price * item.quantity;
                subtotal += itemTotal;
                itemsHTML += `
                    <div class="cart-item" data-id="${item.productId}">
                        <div class="cart-item-img">
                            <img src="${product.image}" alt="${product.name}">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-cat">${product.categoryName}</div>
                            <h4>${product.name}</h4>
                            <div class="cart-qty-ctrl">
                                <button class="qty-btn" data-action="qty-decrease" data-id="${item.productId}">-</button>
                                <span class="qty-val">${item.quantity}</span>
                                <button class="qty-btn" data-action="qty-increase" data-id="${item.productId}">+</button>
                            </div>
                        </div>
                        <div class="cart-item-right">
                            <span class="cart-item-price">$${itemTotal.toFixed(2)}</span>
                            <button class="cart-item-remove" data-action="remove-item" data-id="${item.productId}">
                                <i class="far fa-trash-alt"></i> Remove
                            </button>
                        </div>
                    </div>
                `;
            }
        });

        body.innerHTML = itemsHTML;
        
        // Update price calculations
        const subtotalEl = document.getElementById("cartSubtotal");
        const totalEl = document.getElementById("cartTotal");
        if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;
    }
}

// Core Operations
function addToCart(productId, quantity = 1) {
    const existing = cart.find(item => item.productId === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ productId, quantity });
    }
    saveCart();
    openCart();
    
    // Smooth micro-feedback: brief bounce on cart icons
    const cartIcons = document.querySelectorAll(".nav-btn .fa-shopping-bag");
    cartIcons.forEach(icon => {
        icon.classList.add("fa-bounce");
        setTimeout(() => icon.classList.remove("fa-bounce"), 1000);
    });
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.productId === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.productId !== productId);
        }
        saveCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.productId !== productId);
    saveCart();
}

function openCart() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (drawer && overlay) {
        drawer.classList.add("active");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeCart() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (drawer && overlay) {
        drawer.classList.remove("active");
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// Modal Detail View
function openProductDetail(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.getElementById("productModalBody");
    const modal = document.getElementById("productModal");

    if (modalBody && modal) {
        let starsHTML = "";
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(product.rating)) {
                starsHTML += '<i class="fas fa-star"></i>';
            } else {
                starsHTML += '<i class="far fa-star"></i>';
            }
        }

        let benefitsHTML = product.benefits.map(b => `<li><i class="fas fa-check-circle" style="color: var(--color-gold); margin-right: 5px;"></i> ${b}</li>`).join("");

        modalBody.innerHTML = `
            <div class="modal-img-col">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="modal-info-col">
                <span class="modal-product-cat">${product.categoryName}</span>
                <h2 class="modal-product-title">${product.name}</h2>
                
                <div class="modal-rating-row">
                    <div class="rating-stars">${starsHTML}</div>
                    <span style="font-size: 0.8rem; color: var(--color-gray-medium)">(${product.ratingCount} Customer Reviews)</span>
                </div>
                
                <div class="modal-product-price">$${product.price.toFixed(2)}</div>
                
                <p class="modal-product-desc">${product.description}</p>
                
                <div style="margin-bottom: 1.5rem;">
                    <h5 style="margin-bottom: 0.5rem; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; color: var(--color-forest-medium)">Key Benefits</h5>
                    <ul style="font-size: 0.85rem; font-weight: 300; display: flex; flex-direction: column; gap: 5px;">
                        ${benefitsHTML}
                    </ul>
                </div>

                <div class="modal-details-tabs">
                    <div class="modal-tab-row">
                        <strong>Ingredients:</strong>
                        <span>${product.ingredients}</span>
                    </div>
                    <div class="modal-tab-row">
                        <strong>Dosage/Use:</strong>
                        <span>${product.dosage}</span>
                    </div>
                    <div class="modal-tab-row">
                        <strong>Size:</strong>
                        <span>${product.size}</span>
                    </div>
                </div>

                <div class="modal-actions-row">
                    <div class="modal-qty-select">
                        <button class="modal-qty-btn" id="modalQtyDec">-</button>
                        <span class="modal-qty-val" id="modalQtyVal">1</span>
                        <button class="modal-qty-btn" id="modalQtyInc">+</button>
                    </div>
                    <button class="btn btn-primary" id="modalAddToCartBtn" data-id="${product.id}" style="flex-grow: 1;">
                        Add To Bag
                    </button>
                </div>
            </div>
        `;

        // Add internal modal click handlers
        let currentQty = 1;
        const qtyVal = document.getElementById("modalQtyVal");
        document.getElementById("modalQtyDec").addEventListener("click", () => {
            if (currentQty > 1) {
                currentQty--;
                qtyVal.textContent = currentQty;
            }
        });
        document.getElementById("modalQtyInc").addEventListener("click", () => {
            currentQty++;
            qtyVal.textContent = currentQty;
        });

        document.getElementById("modalAddToCartBtn").addEventListener("click", () => {
            addToCart(product.id, currentQty);
            closeProductDetail();
        });

        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeProductDetail() {
    const modal = document.getElementById("productModal");
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// Simulated Checkout wizard
function openCheckout() {
    closeCart();
    checkoutStep = 1;
    renderCheckoutStep();
    const modal = document.getElementById("checkoutModal");
    if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeCheckout() {
    const modal = document.getElementById("checkoutModal");
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }
}

function renderCheckoutStep() {
    const container = document.getElementById("checkoutWizardBody");
    if (!container) return;

    // Adjust step indicators
    const s1 = document.getElementById("stepIndicator1");
    const s2 = document.getElementById("stepIndicator2");
    const s3 = document.getElementById("stepIndicator3");
    const l1 = document.getElementById("stepLine1");
    const l2 = document.getElementById("stepLine2");

    s1.className = "checkout-step completed";
    l1.className = "checkout-step-line" + (checkoutStep > 1 ? " completed" : "");
    s2.className = "checkout-step" + (checkoutStep === 2 ? " active" : "") + (checkoutStep > 2 ? " completed" : "");
    l2.className = "checkout-step-line" + (checkoutStep > 2 ? " completed" : "");
    s3.className = "checkout-step" + (checkoutStep === 3 ? " active" : "");

    let html = "";

    if (checkoutStep === 1) {
        // Step 1: Shipping Form
        html = `
            <h3 style="margin-bottom: 0.5rem; font-size: 1.5rem;">Shipping Address</h3>
            <p style="font-size: 0.85rem; color: var(--color-gray-medium); margin-bottom: 1.5rem;">Where should we send your remedy package?</p>
            
            <form id="shippingForm" onsubmit="event.preventDefault(); handleShippingSubmit();">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="shipName" required value="${checkoutData.shipping.name}">
                </div>
                <div class="form-group">
                    <label>Email Address</label>
                    <input type="email" id="shipEmail" required value="${checkoutData.shipping.email}">
                </div>
                <div class="form-group">
                    <label>Street Address</label>
                    <input type="text" id="shipAddress" required value="${checkoutData.shipping.address}">
                </div>
                <div class="form-group-row">
                    <div class="form-group">
                        <label>City</label>
                        <input type="text" id="shipCity" required value="${checkoutData.shipping.city}">
                    </div>
                    <div class="form-group">
                        <label>Postal / Zip Code</label>
                        <input type="text" id="shipZip" required value="${checkoutData.shipping.zip}">
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Continue to Payment</button>
            </form>
        `;
    } else if (checkoutStep === 2) {
        // Step 2: Payment Form
        const cartTotal = cart.reduce((sum, item) => {
            const product = PRODUCTS.find(p => p.id === item.productId);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);

        html = `
            <h3 style="margin-bottom: 0.5rem; font-size: 1.5rem;">Secure Payment</h3>
            <p style="font-size: 0.85rem; color: var(--color-gray-medium); margin-bottom: 1.5rem;">Amount to pay: <strong>$${cartTotal.toFixed(2)}</strong></p>
            
            <form id="paymentForm" onsubmit="event.preventDefault(); handlePaymentSubmit();">
                <div class="form-group">
                    <label>Name on Card</label>
                    <input type="text" id="payName" required value="${checkoutData.payment.cardName}">
                </div>
                <div class="form-group">
                    <label>Card Number</label>
                    <input type="text" id="payCard" required placeholder="XXXX XXXX XXXX XXXX" value="${checkoutData.payment.cardNumber}">
                </div>
                <div class="form-group-row">
                    <div class="form-group">
                        <label>Expiry (MM/YY)</label>
                        <input type="text" id="payExpiry" required placeholder="MM/YY" value="${checkoutData.payment.expiry}">
                    </div>
                    <div class="form-group">
                        <label>CVV / CVC</label>
                        <input type="password" id="payCvv" required placeholder="***" maxLength="4" value="${checkoutData.payment.cvv}">
                    </div>
                </div>
                
                <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                    <button type="button" class="btn btn-secondary" onclick="prevCheckoutStep()" style="flex: 1;">Back</button>
                    <button type="submit" class="btn btn-gold" style="flex: 2;">Place Order</button>
                </div>
            </form>
        `;
    } else if (checkoutStep === 3) {
        // Step 3: Success Confirmation
        const randomOrderNo = Math.floor(100000 + Math.random() * 900000);
        html = `
            <div class="checkout-success-view">
                <i class="fas fa-check-circle"></i>
                <h3>Thank You for Your Order!</h3>
                <p>Your holistic remedy package is being prepared. An order confirmation has been sent to <strong>${checkoutData.shipping.email}</strong>.</p>
                
                <div style="background-color: var(--color-forest-pale); padding: 1.2rem; border-radius: var(--border-radius-md); text-align: left; margin-bottom: 2rem; border: 1px solid rgba(130, 36, 35, 0.15)">
                    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.5rem;">
                        <strong>Order Number:</strong>
                        <span>#BG-${randomOrderNo}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.5rem;">
                        <strong>Shipping To:</strong>
                        <span>${checkoutData.shipping.name}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.85rem;">
                        <strong>Status:</strong>
                        <span style="color: var(--color-forest-medium); font-weight: 600;">Processing</span>
                    </div>
                </div>
                
                <button class="btn btn-primary" onclick="closeCheckout()" style="width: 100%;">Continue Shopping</button>
            </div>
        `;

        // Clear cart
        cart = [];
        saveCart();
    }

    container.innerHTML = html;
}

window.prevCheckoutStep = function() {
    if (checkoutStep > 1) {
        checkoutStep--;
        renderCheckoutStep();
    }
};

window.handleShippingSubmit = function() {
    checkoutData.shipping.name = document.getElementById("shipName").value;
    checkoutData.shipping.email = document.getElementById("shipEmail").value;
    checkoutData.shipping.address = document.getElementById("shipAddress").value;
    checkoutData.shipping.city = document.getElementById("shipCity").value;
    checkoutData.shipping.zip = document.getElementById("shipZip").value;
    
    checkoutStep = 2;
    renderCheckoutStep();
};

window.handlePaymentSubmit = function() {
    checkoutData.payment.cardName = document.getElementById("payName").value;
    checkoutData.payment.cardNumber = document.getElementById("payCard").value;
    checkoutData.payment.expiry = document.getElementById("payExpiry").value;
    checkoutData.payment.cvv = document.getElementById("payCvv").value;
    
    checkoutStep = 3;
    renderCheckoutStep();
};


// Event delegation for general clicks
function setupGlobalEventListeners() {
    // Click outside modules or drawers to close
    document.addEventListener("click", (e) => {
        const cartDrawer = document.getElementById("cartDrawer");
        const cartOverlay = document.getElementById("cartOverlay");
        const productModal = document.getElementById("productModal");
        const checkoutModal = document.getElementById("checkoutModal");

        if (e.target === cartOverlay) {
            closeCart();
        }
        if (e.target === productModal) {
            closeProductDetail();
        }
        if (e.target === checkoutModal) {
            // Only allow closing checkout if not in success step (to avoid clearing UI abruptly)
            if (checkoutStep !== 3) {
                closeCheckout();
            }
        }
    });

    // Delegate buttons
    document.addEventListener("click", (e) => {
        const actionBtn = e.target.closest("[data-action]");
        if (!actionBtn) return;

        const action = actionBtn.getAttribute("data-action");
        const id = actionBtn.getAttribute("data-id");

        if (action === "add-to-cart") {
            e.preventDefault();
            addToCart(id, 1);
        } else if (action === "view-product") {
            e.preventDefault();
            openProductDetail(id);
        } else if (action === "qty-decrease") {
            e.preventDefault();
            updateQuantity(id, -1);
        } else if (action === "qty-increase") {
            e.preventDefault();
            updateQuantity(id, 1);
        } else if (action === "remove-item") {
            e.preventDefault();
            removeFromCart(id);
        }
    });

    // Static hooks
    const cartOpenBtn = document.getElementById("cartOpenBtn");
    const cartOpenMobileBtn = document.getElementById("cartOpenMobileBtn");
    const cartCloseBtn = document.getElementById("cartCloseBtn");
    const productModalCloseBtn = document.getElementById("productModalCloseBtn");
    const checkoutOpenBtn = document.getElementById("checkoutOpenBtn");
    const checkoutCloseBtn = document.getElementById("checkoutCloseBtn");
    const mobileMenuToggle = document.getElementById("mobileMenuToggle");
    const navMenu = document.getElementById("navMenu");

    if (cartOpenBtn) cartOpenBtn.addEventListener("click", openCart);
    if (cartOpenMobileBtn) cartOpenMobileBtn.addEventListener("click", openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);
    if (productModalCloseBtn) productModalCloseBtn.addEventListener("click", closeProductDetail);
    if (checkoutOpenBtn) checkoutOpenBtn.addEventListener("click", openCheckout);
    if (checkoutCloseBtn) checkoutCloseBtn.addEventListener("click", closeCheckout);
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("mobile-active");
            const icon = mobileMenuToggle.querySelector("i");
            if (icon.classList.contains("fa-bars")) {
                icon.className = "fas fa-times";
            } else {
                icon.className = "fas fa-bars";
            }
        });
    }
}
