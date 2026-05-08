const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutWa = document.getElementById("checkout-wa");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

renderCart();

function renderCart() {
  cartItems.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<h3>Keranjang kosong</h3>";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    cartItems.innerHTML += `
      <div class="cart-card">
        <img src="${item.image}" width="120">

        <div>
          <h3>${item.name}</h3>
          <p>Rp ${item.price.toLocaleString("id-ID")}</p>
          <p>Qty: ${item.qty}</p>

          <button onclick="removeItem(${index})">
            Hapus
          </button>
        </div>
      </div>
    `;
  });

  cartTotal.innerText =
    "Total: Rp " + total.toLocaleString("id-ID");

  generateWhatsApp(total);
}

function removeItem(index) {
  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
}

function generateWhatsApp(total) {
  let message = "Halo UD Fauzi Meat Shop,%0A%0A";

  message += "Saya ingin order:%0A";

  cart.forEach((item) => {
    message += - ${item.name} x${item.qty}%0A;
  });

  message += %0ATotal: Rp ${total.toLocaleString("id-ID")};

  checkoutWa.href =
    https://wa.me/6289525886723?text=${message};
}