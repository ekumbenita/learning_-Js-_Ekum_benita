let cart = [];

function addItem(item) {
  cart.push(item);
  console.log(`${item} added to cart.`);
}

function removeItem(item) {
  const index = cart.indexOf(item);
  if (index !== -1) {
    cart.splice(index, 1);
    console.log(`${item} removed from cart.`);
  } else {
    console.log(`${item} not found.`);
  }
}

function listCart() {
  console.log("Cart items:", cart);
}

// Example:

addItem("Apples");
addItem("Oranges");
removeItem("Apples");
listCart();