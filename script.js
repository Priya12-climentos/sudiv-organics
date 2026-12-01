// ---------- 1. Product data (edit this list; later it can come from a backend API) ----------
// image: put files in /images and set e.g. "images/bay-leaves.jpg". Leave "" to show a colour block.
// inStock: true = available, false = out of stock (if you leave it out, the product counts as available)
const PRODUCTS = [
    {
        id: 1, name: "Bay Leaves", category: "Leaves", weight: "50 g", price: 120, image: "images/bay-leaves.jpeg", color: "#4f6b3a", inStock: true,
        description: "Organic bay leaves, also known as Tej Patta. Natural, aromatic and quality selected, with a warm fragrance that lifts curries, biryani and rice dishes. (Sample text based on the pack label.)",
        ingredients: ["Organic Indian bay leaves (Tej Patta)"],
        howToUse: "Add 1 to 2 leaves to hot oil, rice, curries or soups while cooking. Remove before serving."
    },
    {
        id: 2, name: "Hibiscus Leaves Powder", category: "Powders", weight: "100 g", price: 180, image: "images/hibiscus-leaves-powder.jpeg", color: "#6b7d3e", inStock: true,
        description: "Organic hibiscus leaves powder, 100% natural and pure. Supports healthy skin, promotes healthy hair and is rich in antioxidants. (Sample text based on the pack label.)",
        ingredients: ["100% natural hibiscus leaves powder"],
        howToUse: "Mix 2 tablespoons with water or curd into a smooth paste. Apply to hair or skin, leave for 20 to 30 minutes, then rinse."
    },
    {
        id: 3, name: "Hibiscus Powder", category: "Powders", weight: "100 g", price: 190, image: "images/hibiscus-pomegranate-powder.jpeg", color: "#b3213f", inStock: true,
        description: "Premium organic hibiscus powder made from carefully selected flowers. Natural, pure and gentle for hair and skin care. (Sample text based on the pack label.)",
        ingredients: ["100% natural hibiscus flower powder"],
        howToUse: "Mix 1 to 2 tablespoons with rose water or curd into a paste. Apply as a face or hair mask for 15 to 20 minutes, then rinse."
    },
    {
        id: 4, name: "Pomegranate Powder", category: "Powders", weight: "100 g", price: 210, image: "images/hibiscus-pomegranate-powder.jpeg", color: "#8f2a3a", inStock: true,
        description: "Pure organic pomegranate powder for a natural, glowing face pack. Gentle and free from added colour. (Sample text based on the pack label.)",
        ingredients: ["100% natural pomegranate powder"],
        howToUse: "Mix 1 teaspoon with honey, milk or rose water into a paste. Apply for 10 minutes, then rinse with water."
    },
    {
        id: 5, name: "Turmeric Soap", category: "Soaps", weight: "100 g", price: 99, image: "images/organic-soaps.jpeg", color: "#e0a024", inStock: true,
        description: "Handmade natural soap with turmeric. Gentle on skin and made with love. (Sample text: replace with the real soap details from the catalog.)",
        ingredients: ["Saponified plant oils", "Turmeric", "Water"],
        howToUse: "Lather with wet hands, wash and rinse. Keep the soap dry between uses so it lasts longer."
    },
    // Example of an out-of-stock product: inStock is false
    {
        id: 6, name: "Charcoal Soap", category: "Soaps", weight: "100 g", price: 109, image: "images/organic-soaps.jpeg", color: "#3a3f3a", inStock: false,
        description: "Handmade natural soap with activated charcoal. Gentle on skin and made with love. (Sample text: replace with the real soap details from the catalog.)",
        ingredients: ["Saponified plant oils", "Activated charcoal", "Water"],
        howToUse: "Lather with wet hands, wash and rinse. Keep the soap dry between uses so it lasts longer."
    },
    {
        id: 7, name: "Neem Soap", category: "Soaps", weight: "100 g", price: 99, image: "images/organic-soaps.jpeg", color: "#2f5d34", inStock: true,
        description: "Handmade natural soap with neem. Gentle on skin and made with love. (Sample text: replace with the real soap details from the catalog.)",
        ingredients: ["Saponified plant oils", "Neem", "Water"],
        howToUse: "Lather with wet hands, wash and rinse. Keep the soap dry between uses so it lasts longer."
    },
    {
        id: 8, name: "Rose Soap", category: "Soaps", weight: "100 g", price: 119, image: "images/organic-soaps.jpeg", color: "#c9627a", inStock: true,
        description: "Handmade natural soap with rose extract. Gentle on skin and made with love. (Sample text: replace with the real soap details from the catalog.)",
        ingredients: ["Saponified plant oils", "Rose extract", "Water"],
        howToUse: "Lather with wet hands, wash and rinse. Keep the soap dry between uses so it lasts longer."
    }
];
const WHATSAPP_NUMBER = SITE.whatsapp;   // set in components.js
// Delivery settings (edit these to your real charges)
const DELIVERY_CHARGE = 40;        // charged when the order is below the free-delivery amount
const FREE_DELIVERY_ABOVE = 499;   // orders at or above this amount get free delivery

// ---------- 2. State ----------
let cart = loadCart();           // [{id, qty}]
let activeCategory = "All";
let searchTerm = "";
// footer links like index.html?cat=Soaps open the shop on that category
const catParam = new URLSearchParams(location.search).get("cat");
if (PRODUCTS.some((p) => p.category === catParam)) activeCategory = catParam;

function loadCart() {
    try { return JSON.parse(localStorage.getItem("sudivCart")) || []; }
    catch { return []; }
}
function saveCart() {
    try { localStorage.setItem("sudivCart", JSON.stringify(cart)); } catch { }
}

// ---------- 3. Helpers ----------
// This file is shared by every page. If an element is not on the current page, $() returns a
// harmless stand-in so the same code runs everywhere without errors.
const stub = new Proxy(function () { }, { get: () => stub, set: () => true, apply: () => stub });
const $ = (id) => document.getElementById(id) || stub;
const rupees = (n) => "₹" + n.toLocaleString("en-IN");
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const isAvailable = (p) => p.inStock !== false;   // true unless inStock is false

const deliveryFor = (subtotal) => (subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_CHARGE);

// ---------- 4. Shop: filters + product grid ----------
function renderFilters() {
    const cats = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
    $("filters").innerHTML = cats
        .map((c) => `<button data-cat="${c}" aria-pressed="${c === activeCategory}">${c}</button>`)
        .join("");
}

function renderProducts() {
    const list = PRODUCTS.filter((p) =>
        (activeCategory === "All" || p.category === activeCategory) &&
        (p.name + " " + p.category).toLowerCase().includes(searchTerm));
    $("noResults").hidden = list.length > 0;
    $("productGrid").innerHTML = list
        .map((p) => {
            const out = !isAvailable(p);
            return `
      <article class="card ${out ? "sold-out" : ""}">
        <div class="card-img" style="--swatch:${p.color}" data-view="${p.id}">
          ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">` : `<span>${p.name}</span>`}
          ${out ? `<span class="badge-out">Out of stock</span>` : ""}
        </div>
        <div class="card-body">
          <h3><button class="title-btn" data-view="${p.id}">${p.name}</button></h3>
          <p class="meta">${p.category} · ${p.weight}</p>
          <p class="price">${rupees(p.price)}</p>
          ${out
                    ? `<button class="btn btn-notify" data-notify="${p.id}">Notify me on WhatsApp</button>`
                    : `<button class="btn" data-add="${p.id}">Add to cart</button>`}
        </div>
      </article>`;
        })
        .join("");
}

// ---------- 5. Cart ----------
function addToCart(id) {
    const p = findProduct(id);
    if (!p || !isAvailable(p)) return;   // never add unavailable products
    const item = cart.find((i) => i.id === id);
    item ? item.qty++ : cart.push({ id, qty: 1 });
    updateCart();
    openCart();
}
function changeQty(id, delta) {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
    updateCart();
}
function removeItem(id) {
    cart = cart.filter((i) => i.id !== id);
    updateCart();
}

function updateCart() {
    // drop items that no longer exist or are now out of stock (cart is saved in the browser)
    cart = cart.filter((i) => { const p = findProduct(i.id); return p && isAvailable(p); });

    saveCart();
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + findProduct(i.id).price * i.qty, 0);
    const delivery = deliveryFor(subtotal);
    $("cartCount").textContent = count;
    $("cartSubtotal").textContent = rupees(subtotal);
    $("cartDelivery").textContent = subtotal === 0 ? "₹0" : delivery === 0 ? "Free" : rupees(delivery);
    $("cartTotal").textContent = rupees(subtotal + delivery);
    $("freeNote").textContent = delivery > 0 ? `Add ${rupees(FREE_DELIVERY_ABOVE - subtotal)} more for free delivery.` : "";
    $("checkout").disabled = cart.length === 0;

    $("cartItems").innerHTML = cart.length
        ? cart.map((i) => {
            const p = findProduct(i.id);
            return `<li>
          <div>
            <strong>${p.name}</strong><br><small>${p.weight} · ${rupees(p.price)}</small>
            <div class="qty">
              <button data-dec="${p.id}" aria-label="Decrease quantity">−</button>
              <span>${i.qty}</span>
              <button data-inc="${p.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div><strong>${rupees(p.price * i.qty)}</strong><br><button class="remove" data-remove="${p.id}">Remove</button></div>
        </li>`;
        }).join("")
        : `<li class="empty">Your cart is empty. Add a product to get started.</li>`;
}

function openCart() {
    $("drawer").classList.add("open");
    $("drawer").setAttribute("aria-hidden", "false");
    $("overlay").hidden = false;
}
function closeCart() {
    $("drawer").classList.remove("open");
    $("drawer").setAttribute("aria-hidden", "true");
    $("overlay").hidden = true;
}

// Checkout: validates the customer details, then sends the order as a WhatsApp message
function checkout() {
    if (!cart.length) return;
    const name = $("custName").value.trim();
    const phone = $("custPhone").value.replace(/[\s-]/g, "");
    const address = $("custAddress").value.trim();
    const pin = $("custPin").value.trim();
    let error = "";
    if (name.length < 2) error = "Please enter your name.";
    else if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) error = "Please enter a valid 10-digit phone number.";
    else if (address.length < 10) error = "Please enter your full delivery address.";
    else if (!/^\d{6}$/.test(pin)) error = "Please enter a valid 6-digit pincode.";
    $("formError").hidden = !error;
    $("formError").textContent = error;
    if (error) return;

    const lines = cart.map((i) => {
        const p = findProduct(i.id);
        return `${p.name} (${p.weight}) x ${i.qty} = ${rupees(p.price * i.qty)}`;
    });
    const subtotal = cart.reduce((s, i) => s + findProduct(i.id).price * i.qty, 0);
    const delivery = deliveryFor(subtotal);
    const order = {
        id: newOrderId(), date: new Date().toISOString(), items: cart.map((i) => ({ id: i.id, qty: i.qty })),
        subtotal, delivery, total: subtotal + delivery, name, phone: last10(phone), address, pin
    };
    const msg = `Hi Sudiv Organics, I'd like to order (Order ID: ${order.id}):\n${lines.join("\n")}\n` +
        `Subtotal: ${rupees(subtotal)}\nDelivery: ${delivery ? rupees(delivery) : "Free"}\nTotal: ${rupees(subtotal + delivery)}\n` +
        `Payment: Cash on delivery / GPay\n\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\nPincode: ${pin}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    saveOrder(order);          // remember on this device (for Reorder)
    sendToSheet(order);        // save to your Google Sheet (if SHEETS_URL is set)
    renderPastOrders();
    cart = []; updateCart(); closeCart();
}

// For out-of-stock products, opens WhatsApp with a ready message asking to be notified
function notifyOnWhatsApp(id) {
    const p = findProduct(id);
    if (!p) return;
    const msg = `Hi Sudiv Organics, please let me know when ${p.name} (${p.weight}) is back in stock.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

// ---------- Orders: history on this device + Google Sheet tracking ----------
const SHEETS_URL = "https://script.google.com/macros/s/AKfycbw2_qubQaydaqqY--gphZqO67htkdwvXZO04MaHBmQlHyRiH8UgHyTIOSnGSKIDg7yP/exec";   // your Google Apps Script web app URL (see Code.gs)
const last10 = (v) => String(v).replace(/\D/g, "").slice(-10);
const newOrderId = () => "SO-" + Date.now().toString(36).slice(-4).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();
function loadOrders() { try { return JSON.parse(localStorage.getItem("sudivOrders")) || []; } catch { return []; } }
function saveOrder(o) { try { localStorage.setItem("sudivOrders", JSON.stringify([o, ...loadOrders()].slice(0, 10))); } catch { } }

function sendToSheet(o) {
    if (!SHEETS_URL) return;
    const items = o.items.map((i) => `${findProduct(i.id).name} x ${i.qty}`).join(", ");
    fetch(SHEETS_URL, {
        method: "POST", mode: "no-cors", keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...o, items, payment: "COD / GPay" })
    }).catch(() => { });
}

async function trackStatus(id, phone) {
    const out = $("trackResult");
    if (!SHEETS_URL) { out.textContent = "Order tracking is not set up yet. Please message us on WhatsApp."; return; }
    out.textContent = "Checking…";
    try {
        const r = await fetch(`${SHEETS_URL}?id=${encodeURIComponent(id.trim().toUpperCase())}&phone=${encodeURIComponent(last10(phone))}`);
        const d = await r.json();
        out.textContent = d.ok ? `Order ${d.id}: ${d.status}` : "We could not find that order. Please check the order ID and phone number.";
    } catch { out.textContent = "Could not check right now. Please try again or message us on WhatsApp."; }
}

function renderPastOrders() {
    const orders = loadOrders();
    $("pastOrders").innerHTML = orders.length ? orders.map((o) => `
    <article class="past-order">
      <div>
        <strong>${o.id}</strong> · ${new Date(o.date).toLocaleDateString("en-IN")} · ${rupees(o.total)}
        <p>${o.items.map((i) => { const p = findProduct(i.id); return p ? `${p.name} x ${i.qty}` : ""; }).filter(Boolean).join(", ")}</p>
      </div>
      <div class="past-actions">
        <button class="btn" data-reorder="${o.id}">Reorder</button>
        <button class="btn btn-notify" data-track="${o.id}">Check status</button>
      </div>
    </article>`).join("") : `<p class="no-results">No orders yet. Orders placed on this phone will appear here.</p>`;
}

function reorder(id) {
    const o = loadOrders().find((x) => x.id === id);
    if (!o) return;
    let skipped = 0;
    o.items.forEach((i) => {
        const p = findProduct(i.id);
        if (!p || !isAvailable(p)) { skipped++; return; }
        const c = cart.find((x) => x.id === i.id);
        c ? (c.qty += i.qty) : cart.push({ id: i.id, qty: i.qty });
    });
    $("custName").value = o.name; $("custPhone").value = o.phone; $("custAddress").value = o.address; $("custPin").value = o.pin;
    updateCart(); openCart();
    $("formError").hidden = !skipped;
    $("formError").textContent = skipped ? `${skipped} item(s) from that order are out of stock and were skipped.` : "";
}

// ---------- 5b. Product detail popup ----------
function openProduct(id) {
    const p = findProduct(id);
    const out = !isAvailable(p);
    $("detailBody").innerHTML = `
    <div class="detail-img" style="--swatch:${p.color}">
      ${p.image ? `<img src="${p.image}" alt="${p.name}">` : `<span>${p.name}</span>`}
      ${out ? `<span class="badge-out">Out of stock</span>` : ""}
    </div>
    <div class="detail-info">
      <h2 id="detailTitle">${p.name}</h2>
      <p class="meta">${p.category} · ${p.weight}</p>
      <p class="price">${rupees(p.price)}</p>
      <p>${p.description}</p>
      <h3>Ingredients</h3>
      <ul>${p.ingredients.map((x) => `<li>${x}</li>`).join("")}</ul>
      <h3>How to use</h3>
      <p>${p.howToUse}</p>
      ${out
            ? `<p class="out-note">Currently out of stock</p><button class="btn btn-notify" data-notify="${p.id}">Notify me on WhatsApp</button>`
            : `<button class="btn" data-add-close="${p.id}">Add to cart</button>`}
    </div>`;
    $("detail").showModal();
}

// ---------- 6. Events ----------
document.addEventListener("click", (e) => {
    const el = (attr) => e.target.closest(`[data-${attr}]`);
    let b;
    if ((b = el("cat"))) { activeCategory = b.dataset.cat; searchTerm = ""; $("search").value = ""; renderFilters(); renderProducts(); }
    else if ((b = el("add-close"))) { $("detail").close(); addToCart(Number(b.dataset.addClose)); }
    else if ((b = el("add"))) addToCart(Number(b.dataset.add));
    else if ((b = el("view"))) openProduct(Number(b.dataset.view));
    else if ((b = el("inc"))) changeQty(Number(b.dataset.inc), 1);
    else if ((b = el("dec"))) changeQty(Number(b.dataset.dec), -1);
    else if ((b = el("remove"))) removeItem(Number(b.dataset.remove));
    else if ((b = el("notify"))) notifyOnWhatsApp(Number(b.dataset.notify));
    else if ((b = el("reorder"))) reorder(b.dataset.reorder);
    else if ((b = el("track"))) { const o = loadOrders().find((x) => x.id === b.dataset.track); if (o) trackStatus(o.id, o.phone); }
});
$("closeDetail").addEventListener("click", () => $("detail").close());
$("detail").addEventListener("click", (e) => { if (e.target === $("detail")) $("detail").close(); }); // click backdrop
$("openCart").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("overlay").addEventListener("click", closeCart);
$("checkout").addEventListener("click", checkout);
$("trackForm").addEventListener("submit", (e) => { e.preventDefault(); trackStatus($("trackId").value, $("trackPhone").value); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeCart(); closeMenu(); } });
$("search").addEventListener("input", (e) => { searchTerm = e.target.value.trim().toLowerCase(); renderProducts(); });

// Mobile menu
const nav = $("mainNav");
function closeMenu() { nav.classList.remove("open"); $("menuBtn").setAttribute("aria-expanded", "false"); }
$("menuBtn").addEventListener("click", () => {
    $("menuBtn").setAttribute("aria-expanded", String(nav.classList.toggle("open")));
});
nav.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });

// ---------- 7. Init ----------
$("year").textContent = new Date().getFullYear();
$("deliveryText").textContent = `Delivery charge is ${rupees(DELIVERY_CHARGE)}. Orders of ${rupees(FREE_DELIVERY_ABOVE)} or more get free delivery.`;
renderFilters();
renderProducts();
updateCart();
renderPastOrders();