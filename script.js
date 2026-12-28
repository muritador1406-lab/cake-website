// ===== JavaScript =====
const PHONE = "2348000000000"; // your WhatsApp number, country code first, no +

const cakes = [
  { name: "Vanilla sponge", price: 8000, info: "Soft and buttery, 8 inch." },
  { name: "Chocolate fudge", price: 12000, info: "Rich cocoa layers, 8 inch." },
  { name: "Red velvet", price: 14000, info: "With cream cheese icing, 8 inch." },
  { name: "Cupcakes (box of 12)", price: 7000, info: "Mix your favourite flavours." }
];
const cart = {}; // cake index -> quantity
const $ = id => document.getElementById(id);
const naira = n => "₦" + n.toLocaleString("en-NG");
const total = () => Object.entries(cart).reduce((sum, [i, q]) => sum + cakes[i].price * q, 0);
const lines = () => Object.entries(cart).map(([i, q]) => `${q} x ${cakes[i].name}`);

$("products").innerHTML = cakes.map((c, i) => `
  <article class="item">
    <h3>${c.name}</h3><p>${c.info}</p><strong>${naira(c.price)}</strong>
    <button data-add="${i}">Add to order</button>
  </article>`).join("");

function showCart() {
  const rows = Object.entries(cart).map(([i, q]) =>
    `<li>${q} x ${cakes[i].name}: ${naira(cakes[i].price * q)}
     <button data-remove="${i}" aria-label="Remove one ${cakes[i].name}">−</button></li>`);
  $("cart").innerHTML = rows.length
    ? rows.join("") + `<li><b>Total: ${naira(total())}</b></li>`
    : "<li>No cakes yet. Add one from the menu above.</li>";
}

document.addEventListener("click", e => {
  const { add, remove } = e.target.dataset;
  if (add !== undefined) {
    cart[add] = (cart[add] || 0) + 1;
    e.target.textContent = "Added. Add another";
  }
  if (remove !== undefined && --cart[remove] === 0) delete cart[remove];
  if (add !== undefined || remove !== undefined) showCart();
});

// Earliest date is 2 days from today (local time)
const min = new Date();
min.setDate(min.getDate() + 2);
$("date").min = min.toLocaleDateString("en-CA");

$("form").addEventListener("submit", e => {
  e.preventDefault();
  if (!total()) {
    $("msg").textContent = "Add at least one cake before sending your order.";
    return;
  }
  const text = [
    "Hello Sweet Crumb, I would like to order:",
    ...lines(),
    "Total: " + naira(total()),
    "Name: " + $("name").value,
    "Date: " + $("date").value,
    "Address: " + $("address").value,
    "Cake message: " + ($("note").value || "none")
  ].join("\n");
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, "_blank");
  $("msg").textContent = "Opening WhatsApp. Press send there to finish your order.";
});

showCart();
