let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".add-to-cart");
const cartCount = document.getElementById("cart-count");

updateCartCount();

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = parseInt(button.dataset.price);
    const image = button.dataset.image;

    const existingItem = cart.find((item) => item.name === name);

    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({
        name,
        price,
        image,
        qty: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert("Produk berhasil ditambahkan");
  });
});

function updateCartCount() {
  let total = 0;

  cart.forEach((item) => {
    total += item.qty;
  });

  cartCount.innerText = total;
}