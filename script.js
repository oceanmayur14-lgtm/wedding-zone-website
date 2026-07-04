const ADMIN_EMAIL = "admin6@gmail.com";
const ADMIN_PASSWORD = "9748928007";
const API_BASE = "/api";

const categoryDetails = {
  "topor": { name: "Topor", short: "TP", desc: "Classic groom topor pieces for Bengali wedding rituals." },
  "annaprashan-topor": { name: "Annaprashan Topor", short: "AT", desc: "Small ceremonial topor designs for annaprashan and baby rituals." },
  "bridal-mukut": { name: "Bridal Mukut", short: "BM", desc: "Bridal mukut designs with shola, pearl-style and gold detailing." },
  "dorpon": { name: "Dorpon", short: "DR", desc: "Wedding mirrors for shubho drishti and ceremony moments." },
  "gachkouto": { name: "Gachkouto", short: "GK", desc: "Decorated ritual containers and auspicious wedding accessories." },
  "kulo": { name: "Kulo", short: "KL", desc: "Decorated kulo pieces for wedding welcomes and rituals." },
  "kunke": { name: "Kunke", short: "KN", desc: "Traditional kunke accessories for Bengali wedding ceremonies." },
  "sindoor-kouto": { name: "Sindoor Kouto", short: "SK", desc: "Decorated sindoor boxes for wedding and ritual gifting." }
};

const productFiles = {
  "annaprashan-topor": [
    ["laal-par-topor-2", "Laal Par Annaprashan Topor 2", 260, "annaprashan topor/laal par topor 2.jpeg"],
    ["laal-par-topor", "Laal Par Annaprashan Topor", 240, "annaprashan topor/laal par topor.jpeg"],
    ["rainbow-star-topor", "Rainbow Star Annaprashan Topor", 320, "annaprashan topor/rainbow star topor.jpeg"],
    ["sankha-topor", "Sankha Annaprashan Topor", 280, "annaprashan topor/sankha topor.jpeg"]
  ],
  "bridal-mukut": [
    ["mukto-mukut", "Mukto Bridal Mukut", 850, "bridal mukut/mukto mukut.jpeg"],
    ["sonajhuri-hash-mukut", "Sonajhuri Hash Mukut", 1150, "bridal mukut/sonajhuri hash mukut.jpeg"],
    ["sonajhuri-mukut", "Sonajhuri Bridal Mukut", 1050, "bridal mukut/sonajhuri mukut.jpeg"],
    ["pearl-bridal-mukut", "Pearl Bridal Mukut", 950, "bridal mukut/WhatsApp Image 2026-06-01 at 1.51.45 AM (2).jpeg"],
    ["gold-trim-bridal-mukut", "Gold Trim Bridal Mukut", 980, "bridal mukut/WhatsApp Image 2026-06-01 at 1.51.45 AM (3).jpeg"],
    ["classic-bridal-mukut", "Classic Bridal Mukut", 780, "bridal mukut/WhatsApp Image 2026-06-01 at 1.51.45 AM.jpeg"],
    ["deluxe-bridal-mukut", "Deluxe Bridal Mukut", 1250, "bridal mukut/WhatsApp Image 2026-06-01 at 1.51.46 AM (1).jpeg"],
    ["shola-bridal-mukut", "Shola Bridal Mukut", 900, "bridal mukut/WhatsApp Image 2026-06-01 at 1.51.46 AM.jpeg"]
  ],
  "dorpon": [
    ["classic-wedding-dorpon", "Classic Wedding Dorpon", 420, "dorpon/WhatsApp Image 2026-06-01 at 1.52.13 AM.jpeg"],
    ["red-gold-dorpon", "Red Gold Dorpon", 520, "dorpon/WhatsApp Image 2026-06-01 at 1.52.14 AM (1).jpeg"],
    ["pearl-border-dorpon", "Pearl Border Dorpon", 620, "dorpon/WhatsApp Image 2026-06-01 at 1.52.14 AM (2).jpeg"],
    ["ritual-dorpon", "Ritual Dorpon", 480, "dorpon/WhatsApp Image 2026-06-01 at 1.52.14 AM.jpeg"],
    ["premium-dorpon", "Premium Dorpon", 700, "dorpon/WhatsApp Image 2026-06-01 at 1.52.15 AM (1).jpeg"],
    ["decorated-dorpon", "Decorated Dorpon", 560, "dorpon/WhatsApp Image 2026-06-01 at 1.52.15 AM.jpeg"]
  ],
  "gachkouto": [
    ["classic-gachkouto-set", "Classic Gachkouto Set", 520, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.37 AM (1).jpeg"],
    ["red-gachkouto-set", "Red Gachkouto Set", 580, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.37 AM.jpeg"],
    ["gold-gachkouto", "Gold Detail Gachkouto", 650, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.38 AM (1).jpeg"],
    ["floral-gachkouto", "Floral Gachkouto", 720, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.38 AM (2).jpeg"],
    ["ritual-gachkouto", "Ritual Gachkouto", 540, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.38 AM.jpeg"],
    ["premium-gachkouto-pair", "Premium Gachkouto Pair", 880, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.39 AM (1).jpeg"],
    ["designer-gachkouto", "Designer Gachkouto", 760, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.39 AM (2).jpeg"],
    ["wedding-gachkouto", "Wedding Gachkouto", 620, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.39 AM.jpeg"],
    ["marigold-gachkouto", "Marigold Gachkouto", 690, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.40 AM (1).jpeg"],
    ["festive-gachkouto", "Festive Gachkouto", 740, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.40 AM (2).jpeg"],
    ["deluxe-gachkouto", "Deluxe Gachkouto", 920, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.40 AM (3).jpeg"],
    ["traditional-gachkouto", "Traditional Gachkouto", 600, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.40 AM.jpeg"],
    ["pearl-gachkouto", "Pearl Work Gachkouto", 850, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.41 AM (1).jpeg"],
    ["shubho-gachkouto", "Shubho Gachkouto", 680, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.41 AM (2).jpeg"],
    ["ceremony-gachkouto", "Ceremony Gachkouto", 720, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.41 AM.jpeg"],
    ["statement-gachkouto", "Statement Gachkouto", 980, "gachkouto/WhatsApp Image 2026-06-01 at 1.52.47 AM.jpeg"]
  ],
  "kulo": [
    ["designer-kulo", "Designer Kulo", 950, "kulo/WhatsApp Image 2026-06-01 at 1.50.37 AM.jpeg"],
    ["premium-designer-kulo", "Premium Designer Kulo", 1250, "kulo/WhatsApp Image 2026-06-01 at 1.50.38 AM.jpeg"]
  ],
  "kunke": [
    ["classic-kunke", "Classic Kunke", 320, "kunke/WhatsApp Image 2026-06-01 at 1.52.00 AM (1).jpeg"],
    ["red-gold-kunke", "Red Gold Kunke", 380, "kunke/WhatsApp Image 2026-06-01 at 1.52.00 AM (2).jpeg"],
    ["ritual-kunke", "Ritual Kunke", 350, "kunke/WhatsApp Image 2026-06-01 at 1.52.00 AM.jpeg"],
    ["designer-kunke", "Designer Kunke", 460, "kunke/WhatsApp Image 2026-06-01 at 1.52.01 AM (1).jpeg"],
    ["premium-kunke", "Premium Kunke", 520, "kunke/WhatsApp Image 2026-06-01 at 1.52.01 AM (2).jpeg"],
    ["wedding-kunke", "Wedding Kunke", 420, "kunke/WhatsApp Image 2026-06-01 at 1.52.01 AM.jpeg"]
  ],
  "sindoor-kouto": [
    ["classic-sindoor-kouto", "Classic Sindoor Kouto", 280, "sindoor kouto/WhatsApp Image 2026-06-01 at 1.52.26 AM.jpeg"],
    ["red-sindoor-kouto", "Red Sindoor Kouto", 320, "sindoor kouto/WhatsApp Image 2026-06-01 at 1.52.27 AM (1).jpeg"],
    ["designer-sindoor-kouto", "Designer Sindoor Kouto", 420, "sindoor kouto/WhatsApp Image 2026-06-01 at 1.52.27 AM (2).jpeg"],
    ["premium-sindoor-kouto", "Premium Sindoor Kouto", 480, "sindoor kouto/WhatsApp Image 2026-06-01 at 1.52.27 AM.jpeg"]
  ],
  "topor": [
    ["classic-topor", "Classic Wedding Topor", 550, "topor/WhatsApp Image 2026-06-01 at 1.51.02 AM.jpeg"],
    ["shola-topor", "Shola Topor", 620, "topor/WhatsApp Image 2026-06-01 at 1.51.03 AM.jpeg"],
    ["red-trim-topor", "Red Trim Topor", 680, "topor/WhatsApp Image 2026-06-01 at 1.51.04 AM (1).jpeg"],
    ["gold-trim-topor", "Gold Trim Topor", 720, "topor/WhatsApp Image 2026-06-01 at 1.51.04 AM (2).jpeg"],
    ["premium-wedding-topor", "Premium Wedding Topor", 850, "topor/WhatsApp Image 2026-06-01 at 1.51.04 AM (3).jpeg"],
    ["ritual-topor", "Ritual Topor", 600, "topor/WhatsApp Image 2026-06-01 at 1.51.04 AM.jpeg"],
    ["designer-topor", "Designer Topor", 780, "topor/WhatsApp Image 2026-06-01 at 1.51.05 AM (1).jpeg"],
    ["deluxe-topor", "Deluxe Topor", 950, "topor/WhatsApp Image 2026-06-01 at 1.51.05 AM (2).jpeg"],
    ["traditional-topor", "Traditional Topor", 640, "topor/WhatsApp Image 2026-06-01 at 1.51.05 AM.jpeg"],
    ["ceremony-topor", "Ceremony Topor", 700, "topor/WhatsApp Image 2026-06-01 at 1.51.06 AM (1).jpeg"],
    ["groom-topor", "Groom Topor", 760, "topor/WhatsApp Image 2026-06-01 at 1.51.06 AM.jpeg"],
    ["statement-topor", "Statement Topor", 1100, "topor/WhatsApp Image 2026-06-01 at 1.51.07 AM (1).jpeg"],
    ["festive-topor", "Festive Topor", 720, "topor/WhatsApp Image 2026-06-01 at 1.51.07 AM (2).jpeg"],
    ["royal-topor", "Royal Topor", 1250, "topor/WhatsApp Image 2026-06-01 at 1.51.07 AM.jpeg"],
    ["wedding-topor", "Wedding Topor", 680, "topor/WhatsApp Image 2026-06-01 at 1.51.08 AM.jpeg"]
  ]
};

const categories = Object.entries(categoryDetails).map(([id, entry]) => ({ id, ...entry }));
const products = Object.entries(productFiles).flatMap(([category, entries]) => entries.map(([id, name, price, file]) => ({
  id,
  category,
  name,
  price,
  image: encodeURI("img/products/" + file),
  short: categoryDetails[category].short,
  desc: categoryDetails[category].name + " with handcrafted festive detailing for Bengali ceremonies."
})));

const splash = document.getElementById("splash");
const blackout = document.getElementById("blackout");
const categoryBubbles = document.getElementById("categoryBubbles");
const categoryPage = document.getElementById("categoryPage");
const categoryKicker = document.getElementById("categoryKicker");
const categoryTitle = document.getElementById("categoryTitle");
const categoryDescription = document.getElementById("categoryDescription");
const categoryProducts = document.getElementById("categoryProducts");
const featuredProducts = document.getElementById("featuredProducts");
const backToCategories = document.getElementById("backToCategories");
const cartButton = document.getElementById("cartButton");
const closeCartButton = document.getElementById("closeCartButton");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const subtotalText = document.getElementById("subtotalText");
const deliveryText = document.getElementById("deliveryText");
const totalText = document.getElementById("totalText");
const checkoutTotalText = document.getElementById("checkoutTotalText");
const checkoutButton = document.getElementById("checkoutButton");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutModal = document.getElementById("checkoutModal");
const deliveryArea = document.getElementById("deliveryArea");
const signinButton = document.getElementById("signinButton");
const authModal = document.getElementById("authModal");
const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authCredentialsStep = document.getElementById("authCredentialsStep");
const authOtpStep = document.getElementById("authOtpStep");
const authSubmitButton = document.getElementById("authSubmitButton");
const authSwitchButton = document.getElementById("authSwitchButton");
const authNote = document.getElementById("authNote");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const otpInput = document.getElementById("otpInput");
const customOrderForm = document.getElementById("customOrderForm");
const accountPanel = document.getElementById("accountPanel");
const accountEmail = document.getElementById("accountEmail");
const accountOrdersList = document.getElementById("accountOrdersList");
const accountSignOutButton = document.getElementById("accountSignOutButton");
const adminPanel = document.getElementById("adminPanel");
const ordersList = document.getElementById("ordersList");
const customOrdersList = document.getElementById("customOrdersList");
const adminSignOutButton = document.getElementById("adminSignOutButton");
const adminSubtitle = document.getElementById("adminSubtitle");
const toast = document.getElementById("toast");
const quickAddButton = document.getElementById("quickAddButton");
const mainNavLinks = document.querySelectorAll(".brand, .main-nav a, .hero-actions a");

let cart = readStore("weddingZoneCart", []);
let user = readStore("weddingZoneUser", null);
let authMode = "signin";
let pendingSignup = null;
let adminView = "orders";
let suppressCartDrawerUntil = 0;

const isAndroid = /Android/i.test(navigator.userAgent);
const scrollBehavior = isAndroid ? "auto" : "smooth";
if (isAndroid) {
  document.documentElement.classList.add("android-device");
  document.querySelectorAll('img[src="img/logo/logo png.PNG"]').forEach(image => {
    image.src = "img/logo/logo-android.png";
  });
}
const PASSWORD_RULE_MESSAGE = "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";

window.addEventListener("load", () => {
  if (isAndroid) {
    window.setTimeout(() => {
      splash.classList.add("hide");
      blackout.hidden = false;
      window.setTimeout(() => {
        blackout.classList.add("hide");
        window.setTimeout(() => {
          blackout.hidden = true;
        }, 260);
      }, 260);
    }, 450);
    return;
  }
  window.setTimeout(() => {
    splash.classList.add("hide");
    blackout.hidden = false;
    window.setTimeout(() => {
      blackout.classList.add("hide");
      window.setTimeout(() => {
        blackout.hidden = true;
      }, 500);
    }, 1000);
  }, 1350);
});

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function writeStore(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function removeStore(key) { localStorage.removeItem(key); }
function money(value) { return `Rs ${Number(value || 0)}`; }
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" })[char]);
}
function validPassword(password) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password);
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3600);
}
async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}
async function loadRecords(path, key) {
  try {
    const data = await api(path);
    writeStore(key, data.records || []);
    return data.records || [];
  } catch {
    return readStore(key, []);
  }
}
async function saveRecord(path, key, record) {
  const records = readStore(key, []);
  records.push(record);
  writeStore(key, records);
  try {
    await api(path, { method: "POST", body: JSON.stringify(record) });
  } catch {
    showToast("Saved on this device. Server sync is unavailable.");
  }
}
function cacheRecord(key, record) {
  const records = readStore(key, []);
  if (!records.some(entry => entry.id === record.id)) records.push(record);
  writeStore(key, records);
}
async function clearRecords(path, key) {
  writeStore(key, []);
  try { await api(path, { method: "DELETE" }); } catch { showToast("Cleared on this device."); }
}

function productCard(product) {
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-visual">
        <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" decoding="async">
      </div>
      <div class="product-info">
        <p class="kicker">${escapeHTML(categories.find(c => c.id === product.category)?.name || "Wedding")}</p>
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.desc)}</p>
        <div class="product-bottom">
          <strong>${money(product.price)}</strong>
          <button class="add-to-cart" type="button" data-add="${product.id}">Add</button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  categoryBubbles.innerHTML = categories.map(category => `
    <article class="category-orb" style="--shift:${Math.round(Math.random() * 28) - 14}px">
      <button class="category-bubble" type="button" data-category="${category.id}" aria-label="${escapeHTML(category.name)}">
        <span class="bubble-icon">${escapeHTML(category.short)}</span>
      </button>
      <div class="category-caption">
        <h3>${escapeHTML(category.name)}</h3>
        <p>${escapeHTML(category.desc)}</p>
      </div>
    </article>
  `).join("");
  featuredProducts.innerHTML = products.filter((_, index) => index % 2 === 0).slice(0, 9).map(productCard).join("");
}

function setCategoryView(active) {
  document.body.classList.toggle("category-view", active);
  categoryPage.hidden = !active;
}

function openCategory(categoryId, updateHistory = true) {
  const category = categories.find(entry => entry.id === categoryId);
  if (!category) return;
  categoryKicker.textContent = "Wedding Zone category";
  categoryTitle.textContent = category.name;
  categoryDescription.textContent = category.desc;
  categoryProducts.innerHTML = products.filter(product => product.category === categoryId).map(productCard).join("");
  setCategoryView(true);
  window.scrollTo({ top: 0, behavior: scrollBehavior });
  if (updateHistory) history.pushState({ categoryId }, "", `#category-${categoryId}`);
}

function showHomepage(target = "#home", updateHistory = true) {
  setCategoryView(false);
  const destination = document.querySelector(target) || document.getElementById("home");
  destination.scrollIntoView({ behavior: scrollBehavior, block: "start" });
  if (updateHistory) history.pushState(null, "", target);
}

function cartSubtotal() { return cart.reduce((sum, item) => sum + item.price * item.qty, 0); }
function selectedDeliveryFee() { return Number(deliveryArea.selectedOptions[0]?.dataset.fee || 100); }
function selectedDeliveryLabel() { return deliveryArea.selectedOptions[0]?.textContent.replace(/\s+-\s+Rs\s+\d+$/, "") || "Kolkata / nearby"; }
function cartTotal() { return cart.length ? cartSubtotal() + selectedDeliveryFee() : 0; }

function addToCart(productId) {
  const product = products.find(entry => entry.id === productId);
  if (!product) return;
  suppressCartDrawer();
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  writeStore("weddingZoneCart", cart);
  renderCart();
  closeCart();
  showToast(`${product.name} added`);
}

function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  subtotalText.textContent = money(cartSubtotal());
  deliveryText.textContent = cart.length ? money(selectedDeliveryFee()) : money(0);
  totalText.textContent = money(cartTotal());
  checkoutTotalText.textContent = money(cartTotal());
  if (!cart.length) {
    cartItems.innerHTML = `<p class="modal-note">Your cart is empty. Add a wedding essential first.</p>`;
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <article class="cart-item">
      <div class="cart-item-icon"><img src="${item.image}" alt="" loading="lazy" decoding="async"></div>
      <div class="cart-meta">
        <h3>${escapeHTML(item.name)}</h3>
        <p>${money(item.price)} each</p>
        <div class="qty-controls">
          <button class="qty-button" data-decrease="${item.id}" type="button">-</button>
          <strong>${item.qty}</strong>
          <button class="qty-button" data-increase="${item.id}" type="button">+</button>
          <button class="remove-button" data-remove="${item.id}" type="button">Remove</button>
        </div>
      </div>
    </article>
  `).join("");
}
function checkoutDraft() {
  return {
    id: `WZ-${Date.now().toString(36).toUpperCase()}`,
    date: new Date().toLocaleString(),
    userEmail: user.email,
    customer: {
      name: document.getElementById("customerName").value.trim(),
      phone: document.getElementById("customerPhone").value.trim(),
      address: document.getElementById("customerAddress").value.trim(),
      paymentMethod: "Razorpay"
    },
    deliveryArea: selectedDeliveryLabel(),
    delivery: selectedDeliveryFee(),
    items: cart.map(item => ({ ...item })),
    subtotal: cartSubtotal(),
    total: cartTotal()
  };
}
async function startGatewayPayment(order) {
  if (!window.Razorpay) throw new Error("Payment gateway could not load. Check your connection and try again.");
  const paymentOrder = await api("/payments/create-order", { method: "POST", body: JSON.stringify(order) });
  return new Promise((resolve, reject) => {
    const checkout = new window.Razorpay({
      key: paymentOrder.key,
      amount: paymentOrder.amount,
      currency: paymentOrder.currency,
      name: paymentOrder.name,
      description: paymentOrder.description,
      order_id: paymentOrder.orderId,
      prefill: {
        name: paymentOrder.customer.name,
        email: paymentOrder.customer.email,
        contact: paymentOrder.customer.contact
      },
      theme: { color: "#b5091e" },
      modal: {
        ondismiss: () => reject(new Error("Payment was cancelled"))
      },
      handler: async payment => {
        try {
          const result = await api("/payments/verify", {
            method: "POST",
            body: JSON.stringify({ ...payment, order })
          });
          resolve(result.order);
        } catch (error) {
          reject(error);
        }
      }
    });
    checkout.open();
  });
}
function suppressCartDrawer() {
  suppressCartDrawerUntil = Date.now() + 900;
  document.body.classList.add("suppress-cart-drawer");
  closeCart();
  requestAnimationFrame(closeCart);
  window.setTimeout(closeCart, 80);
  window.setTimeout(() => {
    document.body.classList.remove("suppress-cart-drawer");
  }, 900);
}
function openCart(fromCartButton = false) {
  if (fromCartButton !== true || Date.now() < suppressCartDrawerUntil) return;
  cartDrawer.classList.remove("open");
  cartDrawer.classList.add("cart-visible");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
}
function closeCart() { cartDrawer.classList.remove("open", "cart-visible"); cartDrawer.setAttribute("aria-hidden", "true"); if (!document.querySelector(".modal[open]")) overlay.hidden = true; }
function openDialog(dialog) { dialog.showModal ? dialog.showModal() : dialog.setAttribute("open", ""); document.body.classList.add("modal-open"); }
function closeDialog(dialog) { dialog.close(); document.body.classList.remove("modal-open"); }

function setAuthMode(mode) {
  authMode = mode;
  pendingSignup = null;
  const creating = mode === "create";
  authTitle.textContent = creating ? "Create account" : "Sign in";
  authSubmitButton.textContent = creating ? "Send code" : "Sign in";
  authSwitchButton.textContent = creating ? "Back to sign in" : "Create account";
  passwordInput.minLength = creating ? 8 : 1;
  passwordInput.placeholder = creating ? "8+ chars, upper, lower, number, special" : "Password";
  authCredentialsStep.hidden = false;
  authOtpStep.hidden = true;
  otpInput.required = false;
  otpInput.value = "";
  authNote.textContent = creating ? "We will email a 4 digit verification code." : "Create an account with email verification to place and track orders.";
}

function updateHeader() {
  const isCustomer = user?.role === "customer";
  const isAdmin = user?.role === "admin";
  signinButton.textContent = user ? (isAdmin ? "Admin" : "Account") : "Sign in";
  accountPanel.hidden = !isCustomer;
  adminPanel.hidden = !isAdmin;
  if (isCustomer) renderAccount();
  if (isAdmin) renderAdmin();
}

async function renderAccount() {
  accountEmail.textContent = `Signed in as ${user.email}`;
  const orders = await loadRecords("/orders", "weddingZoneOrders");
  accountOrdersList.innerHTML = orders.filter(order => order.userEmail === user.email).reverse().map(order => orderCard(order, false)).join("") || `<p class="modal-note">No orders yet.</p>`;
}
async function renderAdmin() {
  const showingCustom = adminView === "custom";
  ordersList.hidden = showingCustom;
  customOrdersList.hidden = !showingCustom;
  adminSubtitle.textContent = showingCustom ? "Custom cards" : "Orders";
  if (showingCustom) {
    const customOrders = await loadRecords("/custom-orders", "weddingZoneCustomOrders");
    customOrdersList.innerHTML = customOrders.reverse().map(customCard).join("") || `<p class="modal-note">No custom card requests yet.</p>`;
    return;
  }
  const orders = await loadRecords("/orders", "weddingZoneOrders");
  ordersList.innerHTML = orders.reverse().map(order => orderCard(order, true)).join("") || `<p class="modal-note">No orders yet.</p>`;
}
function orderCard(order, admin) {
  const items = (order.items || []).map(item => `${escapeHTML(item.name)} x ${item.qty}`).join(", ");
  return `<article class="order-card"><h3>Order ${escapeHTML(order.id)}</h3><p><strong>Date:</strong> ${escapeHTML(order.date)}</p><p><strong>Customer:</strong> ${escapeHTML(order.customer?.name || "")} (${escapeHTML(order.userEmail || "")})</p><p><strong>Phone:</strong> ${escapeHTML(order.customer?.phone || "")}</p><p><strong>Address:</strong> ${escapeHTML(order.customer?.address || "")}</p><p><strong>Items:</strong> ${items}</p><p><strong>Total:</strong> ${money(order.total)}</p>${admin ? `<button class="remove-button" data-delete-order="${escapeHTML(order.id)}" type="button">Remove</button>` : ""}</article>`;
}
function customCard(order) {
  return `<article class="order-card"><h3>Custom ${escapeHTML(order.id)}</h3><p><strong>Name:</strong> ${escapeHTML(order.name)}</p><p><strong>Phone:</strong> ${escapeHTML(order.phone)}</p><p><strong>Budget:</strong> ${escapeHTML(order.budget)}</p><p><strong>Details:</strong> ${escapeHTML(order.details)}</p><p><strong>Address:</strong> ${escapeHTML(order.address)}</p><button class="remove-button" data-delete-custom-order="${escapeHTML(order.id)}" type="button">Remove</button></article>`;
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (!addButton) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  addToCart(addButton.dataset.add);
}, true);

document.addEventListener("click", event => {
  const categoryId = event.target.closest("[data-category]")?.dataset.category;
  if (categoryId) openCategory(categoryId);
});
mainNavLinks.forEach(link => link.addEventListener("click", event => {
  if (!document.body.classList.contains("category-view")) return;
  const target = link.getAttribute("href");
  if (!target?.startsWith("#")) return;
  event.preventDefault();
  showHomepage(target);
}));
backToCategories.addEventListener("click", () => showHomepage("#home"));
window.addEventListener("popstate", () => {
  if (location.hash.startsWith("#category-")) openCategory(location.hash.replace("#category-", ""), false);
  else setCategoryView(false);
});
quickAddButton.addEventListener("click", event => {
  event.preventDefault();
  addToCart("classic-topor");
  requestAnimationFrame(closeCart);
});
cartButton.addEventListener("click", () => openCart(true));
closeCartButton.addEventListener("click", closeCart);
overlay.addEventListener("click", () => { closeCart(); document.querySelectorAll(".modal[open]").forEach(closeDialog); });
deliveryArea.addEventListener("change", renderCart);

cartItems.addEventListener("click", event => {
  const inc = event.target.dataset.increase;
  const dec = event.target.dataset.decrease;
  const rem = event.target.dataset.remove;
  if (inc) cart.find(item => item.id === inc).qty += 1;
  if (dec) {
    const item = cart.find(entry => entry.id === dec);
    item.qty -= 1;
    if (item.qty < 1) cart = cart.filter(entry => entry.id !== dec);
  }
  if (rem) cart = cart.filter(item => item.id !== rem);
  writeStore("weddingZoneCart", cart);
  renderCart();
});

checkoutButton.addEventListener("click", () => {
  if (!cart.length) return showToast("Add a product before checkout");
  if (!user || user.role !== "customer") {
    setAuthMode("signin");
    openDialog(authModal);
    return showToast("Sign in or create an account first");
  }
  closeCart();
  openDialog(checkoutModal);
});

signinButton.addEventListener("click", () => {
  if (user?.role === "customer") return accountPanel.scrollIntoView({ behavior: scrollBehavior });
  if (user?.role === "admin") return adminPanel.scrollIntoView({ behavior: scrollBehavior });
  setAuthMode("signin");
  openDialog(authModal);
});
authSwitchButton.addEventListener("click", () => setAuthMode(authMode === "signin" ? "create" : "signin"));

authForm.addEventListener("submit", async event => {
  event.preventDefault();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  try {
    if (authMode === "create") {
      if (!validPassword(password)) return showToast(PASSWORD_RULE_MESSAGE);
      if (!pendingSignup) {
        const exists = await api("/accounts", { method: "POST", body: JSON.stringify({ action: "exists", email }) });
        if (exists.exists) { setAuthMode("signin"); return showToast("Account already exists. Sign in instead."); }
        const data = await api("/send-otp", { method: "POST", body: JSON.stringify({ email }) });
        pendingSignup = { email, token: data.token };
        authCredentialsStep.hidden = true;
        authOtpStep.hidden = false;
        otpInput.required = true;
        authSubmitButton.textContent = "Verify code";
        authNote.textContent = "Code sent. Check Gmail inbox/spam, then enter it here.";
        return;
      }
      await api("/verify-otp", { method: "POST", body: JSON.stringify({ email: pendingSignup.email, token: pendingSignup.token, otp: otpInput.value.trim() }) });
      await api("/accounts", { method: "POST", body: JSON.stringify({ action: "create", email: pendingSignup.email, password }) });
      user = { email: pendingSignup.email, role: "customer" };
    } else if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      user = { email, role: "admin" };
    } else {
      const data = await api("/accounts", { method: "POST", body: JSON.stringify({ action: "signin", email, password }) });
      user = data.account?.role === "admin" ? { email, role: "admin" } : { email, role: "customer" };
    }
    writeStore("weddingZoneUser", user);
    closeDialog(authModal);
    updateHeader();
    showToast("Signed in");
  } catch (error) {
    showToast(error.message);
  }
});

checkoutForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!cart.length) return showToast("Add a product before checkout");
  try {
    const paidOrder = await startGatewayPayment(checkoutDraft());
    cacheRecord("weddingZoneOrders", paidOrder);
    cart = [];
    writeStore("weddingZoneCart", cart);
    renderCart();
    checkoutForm.reset();
    closeDialog(checkoutModal);
    updateHeader();
    showToast("Payment received. Order placed.");
  } catch (error) {
    showToast(error.message);
  }
});

customOrderForm.addEventListener("submit", async event => {
  event.preventDefault();
  const customOrder = {
    id: `CARD-${Date.now().toString(36).toUpperCase()}`,
    date: new Date().toLocaleString(),
    userEmail: user?.email || "guest",
    details: document.getElementById("customDetails").value.trim(),
    name: document.getElementById("customName").value.trim(),
    phone: document.getElementById("customPhone").value.trim(),
    budget: document.getElementById("customBudget").value.trim(),
    address: document.getElementById("customAddress").value.trim()
  };
  await saveRecord("/custom-orders", "weddingZoneCustomOrders", customOrder);
  customOrderForm.reset();
  showToast("Custom card request submitted.");
});

accountSignOutButton.addEventListener("click", () => { user = null; removeStore("weddingZoneUser"); updateHeader(); showToast("Signed out"); });
adminSignOutButton.addEventListener("click", () => { user = null; removeStore("weddingZoneUser"); updateHeader(); showToast("Admin signed out"); });
document.querySelectorAll("[data-admin-view]").forEach(tab => tab.addEventListener("click", () => {
  adminView = tab.dataset.adminView;
  document.querySelectorAll("[data-admin-view]").forEach(entry => entry.classList.toggle("active", entry === tab));
  renderAdmin();
}));
ordersList.addEventListener("click", async event => {
  const id = event.target.dataset.deleteOrder;
  if (!id) return;
  writeStore("weddingZoneOrders", readStore("weddingZoneOrders", []).filter(order => order.id !== id));
  try { await api(`/orders/${encodeURIComponent(id)}`, { method: "DELETE" }); } catch {}
  renderAdmin();
});
customOrdersList.addEventListener("click", async event => {
  const id = event.target.dataset.deleteCustomOrder;
  if (!id) return;
  writeStore("weddingZoneCustomOrders", readStore("weddingZoneCustomOrders", []).filter(order => order.id !== id));
  try { await api(`/custom-orders/${encodeURIComponent(id)}`, { method: "DELETE" }); } catch {}
  renderAdmin();
});
document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", () => closeDialog(button.closest(".modal"))));

renderCatalog();
renderCart();
closeCart();
updateHeader();
if (location.hash.startsWith("#category-")) openCategory(location.hash.replace("#category-", ""), false);
