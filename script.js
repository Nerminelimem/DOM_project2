// 1️⃣ Select all the elements we need
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalPriceEl = document.querySelector(".total");

// 2️⃣ Function to calculate total price
function updateTotal() {
  let total = 0;

  // Loop through all products
  const products = document.querySelectorAll(".card-body");
  products.forEach((product) => {
    const quantityEl = product.querySelector(".quantity");
    const priceEl = product.querySelector(".unit-price");
    const price = parseFloat(priceEl.textContent); // "100 $" -> 100
    const quantity = parseInt(quantityEl.textContent);
    total += price * quantity;
  });

  totalPriceEl.textContent = total + " $";
}

// 3️⃣ Handle plus buttons
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });
});

// 4️⃣ Handle minus buttons
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantityEl.textContent);
    if (quantity > 0) {
      quantity -= 1;
      quantityEl.textContent = quantity;
      updateTotal();
    }
  });
});

// 5️⃣ Handle delete buttons
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const product = btn.closest(".card-body"); // Remove entire product card
    product.remove();
    updateTotal();
  });
});

// 6️⃣ Handle heart buttons (like toggle)
heartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    // Optional: change color
    if (btn.classList.contains("liked")) {
      btn.style.color = "red";
    } else {
      btn.style.color = "black";
    }
  });
});