// Shared header, footer, cart drawer and WhatsApp button. Edit them HERE once and every page updates.
const SITE = {
  whatsapp: "919841593567",        // number used for WhatsApp links and orders (country code + number, no +)
  phone: "+91 96407 55930",        // number shown as text on the pages
  instagram: "sudivorganics"
};
const NAV = [["index.html", "Shop"], ["about.html", "Our story"], ["orders.html", "My orders"], ["delivery.html", "Delivery"], ["contact.html", "Contact"]];
const here = location.pathname.split("/").pop() || "index.html";

const headerHTML = `
<header class="site-header">
  <a class="brand" href="index.html">Sudiv Organics</a>
  <nav aria-label="Main" id="mainNav">
    ${NAV.map(([href, label]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
  </nav>
  <button class="cart-btn" id="openCart" aria-label="Open cart">Cart (<span id="cartCount">0</span>)</button>
  <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="mainNav">&#9776;</button>
</header>`;

const footerHTML = `
<footer class="site-footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <p class="footer-logo">Sudiv Organics</p>
      <p class="footer-note">Nature's goodness in every bar and bowl.</p>
    </div>
    <nav class="footer-col" aria-label="Shop">
      <h3>Shop</h3>
      <a href="index.html?cat=Soaps#shop">Soaps</a>
      <a href="index.html?cat=Powders#shop">Powders</a>
      <a href="index.html?cat=Leaves#shop">Leaves</a>
      <a href="index.html#shop">All products</a>
    </nav>
    <div class="footer-col">
      <h3>Get in touch</h3>
      <a href="https://wa.me/${SITE.whatsapp}">WhatsApp: ${SITE.phone}</a>
      <a href="https://instagram.com/${SITE.instagram}">Instagram: @${SITE.instagram}</a>
      <span>Payment: Cash on delivery or GPay (${SITE.phone})</span>
    </div>
  </div>
  <div class="footer-wordmark" aria-hidden="true">
    <div class="footer-wordmark-line"></div>
    <span class="footer-wordmark-name">Sudiv Organics</span>
    <div class="footer-wordmark-tag"><span>Pure care · Natural glow · Made by hand</span></div>
  </div>
  <div class="footer-bottom">
    <span>© <span id="year"></span> Sudiv Organics. All rights reserved.</span>
    <span class="footer-legal"><a href="terms.html">Terms &amp; Conditions</a><a href="privacy-policy.html">Privacy Policy</a></span>
  </div>
</footer>`;

const cartHTML = `
<div class="overlay" id="overlay" hidden></div>
<aside class="drawer" id="drawer" aria-label="Shopping cart" aria-hidden="true">
  <div class="drawer-head">
    <h2>Your cart</h2>
    <button id="closeCart" aria-label="Close cart">✕</button>
  </div>
  <ul id="cartItems"></ul>
  <div class="drawer-foot">
    <p class="pay-note">Payment: Cash on delivery or GPay (${SITE.phone}). We will confirm your order on WhatsApp.</p>
    <form id="orderForm" class="order-form" novalidate>
      <input id="custName" placeholder="Your name" autocomplete="name" required>
      <input id="custPhone" type="tel" placeholder="Phone number" autocomplete="tel" inputmode="tel" required>
      <textarea id="custAddress" rows="2" placeholder="Delivery address" autocomplete="street-address" required></textarea>
      <input id="custPin" placeholder="Pincode" autocomplete="postal-code" inputmode="numeric" maxlength="6" required>
      <p class="form-error" id="formError" role="alert" hidden></p>
    </form>
    <p class="line">Subtotal <span id="cartSubtotal">₹0</span></p>
    <p class="line">Delivery <span id="cartDelivery">₹0</span></p>
    <p class="free-note" id="freeNote"></p>
    <p class="total">Total: <strong id="cartTotal">₹0</strong></p>
    <button class="btn" id="checkout">Order on WhatsApp</button>
  </div>
</aside>
<a class="wa-float" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">Chat on WhatsApp</a>`;

document.getElementById("site-header").outerHTML = headerHTML;
document.getElementById("site-footer").outerHTML = footerHTML;
document.body.insertAdjacentHTML("beforeend", cartHTML);
// Page text can use <span data-site="phone"> and <a data-wa> to stay in sync with the settings above
document.querySelectorAll("[data-site]").forEach((el) => { el.textContent = SITE[el.dataset.site]; });
document.querySelectorAll("[data-wa]").forEach((a) => { a.href = "https://wa.me/" + SITE.whatsapp; });