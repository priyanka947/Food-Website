document.addEventListener('DOMContentLoaded', () => {
  // Dark mode toggle code (same as before)
  const darkModeToggle = document.getElementById('darkModeToggle');
  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const icon = darkModeToggle.querySelector('i');
    if (document.body.classList.contains('dark')) {
      icon.classList.replace('fa-moon', 'fa-sun');
      localStorage.setItem('darkMode', 'enabled');
    } else {
      icon.classList.replace('fa-sun', 'fa-moon');
      localStorage.setItem('darkMode', 'disabled');
    }
  });
  if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark');
    darkModeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
  }

  // Login modal and logic (same as before)
  const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeBtn = loginModal.querySelector('.close');
const usernameInput = loginModal.querySelector('input[type="text"]');
const passwordInput = loginModal.querySelector('input[type="password"]');
const loginFormButton = loginModal.querySelector('button');

loginBtn.addEventListener('click', () => {
  if (localStorage.getItem('isLoggedIn') === 'true') {
    localStorage.setItem('isLoggedIn', 'false');
    loginBtn.textContent = 'Login';
    alert('You have logged out.');
  } else {
    loginModal.style.display = 'flex';
  }
});

closeBtn.addEventListener('click', () => {
  loginModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === loginModal) {
    loginModal.style.display = 'none';
  }
});

loginFormButton.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (username === "" || password === "") {
    alert("Please enter both username and password.");
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '{}');

  if (!users[username] || users[username] !== password) {
    alert("Invalid credentials.");
    return;
  }

  alert(`Welcome, ${username}! You are now logged in.`);
  loginModal.style.display = 'none';
  localStorage.setItem('isLoggedIn', 'true');
  loginBtn.textContent = 'Logout';
});


  const signupBtn = document.getElementById('signupBtn');
const signupModal = document.getElementById('signupModal');
const closeSignupBtn = signupModal.querySelector('.closesignup');
const signupUsername = signupModal.querySelector('input[type="text"]');
const signupPassword = signupModal.querySelector('input[type="password"]');
const signupFormButton = signupModal.querySelector('button');

// Open Signup Modal
signupBtn.addEventListener('click', () => {
  signupModal.style.display = 'flex';
});

// Close Signup Modal
closeSignupBtn.addEventListener('click', () => {
  signupModal.style.display = 'none';
});

// Close modal on outside click
window.addEventListener('click', (e) => {
  if (e.target === signupModal) {
    signupModal.style.display = 'none';
  }
});

// Handle Signup
signupFormButton.addEventListener('click', () => {
  const user = signupUsername.value.trim();
  const pass = signupPassword.value.trim();

  if (user === '' || pass === '') {
    alert("Please fill both fields.");
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '{}');

  if (users[user]) {
    alert("Username already exists.");
    return;
  }

  users[user] = pass;
  localStorage.setItem('users', JSON.stringify(users));
  alert("Signup successful! Please login now.");
  signupModal.style.display = 'none';

  // Clear signup inputs after success
  signupUsername.value = '';
  signupPassword.value = '';
});


  // CART FUNCTIONALITY WITH MODAL & QUANTITY CONTROLS

  let cart = JSON.parse(localStorage.getItem('cart')) || {};

  const cartCountElem = document.getElementById('cartCount');
  const addToCartButtons = document.querySelectorAll('.menu-card button');

  // Cart modal elements (we'll add modal HTML later)
  const cartModal = document.createElement('div');
  cartModal.id = 'cartModal';
  cartModal.style.position = 'fixed';
  cartModal.style.top = '0';
  cartModal.style.left = '0';
  cartModal.style.width = '100vw';
  cartModal.style.height = '100vh';
  cartModal.style.backgroundColor = 'rgba(0,0,0,0.7)';
  cartModal.style.display = 'none';
  cartModal.style.justifyContent = 'center';
  cartModal.style.alignItems = 'center';
  cartModal.style.zIndex = '1000';
  cartModal.innerHTML = `
  <div style="background:#fff; padding:20px; width:90vw; max-width:600px; border-radius:10px; max-height:80vh; overflow-y:auto; position:relative;">
    <span id="closeCart" style="position:absolute; top:10px; right:15px; cursor:pointer; font-size:24px;">&times;</span>
    <h2>Your Cart</h2>
    <div id="cartItems"></div>
    
    <div style="margin-top:15px;">
      <input type="text" id="couponInput" placeholder="Enter coupon code" style="padding: 5px; width: 60%;">
      <button id="applyCouponBtn" style="padding: 5px 10px; margin-left: 5px;">Apply</button>
      <p id="couponMsg" style="color: green; margin-top: 5px;"></p>
    </div>

    <div style="text-align:right; margin-top:10px;">
      <strong>Total: ₹<span id="cartTotal">0</span></strong>
    </div>

    <button id="checkoutBtn" style="margin-top:15px; padding:10px 20px; cursor:pointer;">Checkout</button>
  </div>
`;


  document.body.appendChild(cartModal);

  const cartItemsContainer = cartModal.querySelector('#cartItems');
  const cartTotalElem = cartModal.querySelector('#cartTotal');
  const closeCartBtn = cartModal.querySelector('#closeCart');
  const checkoutBtn = cartModal.querySelector('#checkoutBtn');

  closeCartBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
  });

  window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
      cartModal.style.display = 'none';
    }
  });

  const cartBtn = document.getElementById('cartBtn');
  cartBtn.addEventListener('click', () => {
    renderCart();
    cartModal.style.display = 'flex';
  });

  // Update cart count badge
  function updateCartCount() {
    const totalCount = Object.values(cart).reduce((acc, val) => acc + val.quantity, 0);
    cartCountElem.textContent = totalCount;
  }

  // Enable or disable add buttons depending on cart
  function updateAddButtons() {
    addToCartButtons.forEach(btn => {
      const productName = btn.parentElement.querySelector('h3').textContent;
      if (cart[productName]) {
        btn.textContent = 'Added ✓';
        btn.disabled = true;
      } else {
        btn.textContent = 'Add to Cart';
        btn.disabled = false;
      }
    });
  }

  // Render cart items inside modal with images and quantity shown properly
  function renderCart() {
  cartItemsContainer.innerHTML = '';
  let totalPrice = 0;
  if (Object.keys(cart).length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
    cartTotalElem.textContent = '0';
    checkoutBtn.disabled = true;
    return;
  }
  checkoutBtn.disabled = false;

  for (const [name, item] of Object.entries(cart)) {
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;

    const itemRow = document.createElement('div');
    itemRow.className = 'item-row';
    itemRow.innerHTML = `
      <img src="${item.image}" alt="${name}">
      <div style="flex:1;">
        <strong>${name}</strong>
        <p>₹${item.price} x ${item.quantity} = ₹${itemTotal}</p>
      </div>
      <div class="qty-controls">
        <button class="qtyBtn" data-name="${name}" data-action="decrease">-</button>
        <span>${item.quantity}</span>
        <button class="qtyBtn" data-name="${name}" data-action="increase">+</button>
      </div>
      <button class="removeBtn" data-name="${name}">Remove</button>
    `;
    cartItemsContainer.appendChild(itemRow);
  }
  cartTotalElem.textContent = totalPrice;
  cartTotalElem.style.color = "#000";
  cartTotalElem.parentElement.style.fontWeight = "bold";
  // Coupon logic
const applyBtn = cartModal.querySelector('#applyCouponBtn');
const couponInput = cartModal.querySelector('#couponInput');
const couponMsg = cartModal.querySelector('#couponMsg');

applyBtn.addEventListener('click', () => {
  const code = couponInput.value.trim().toUpperCase();
  let discount = 0;

  if (code === "FOODIE10") {
    discount = totalPrice * 0.10;
    couponMsg.textContent = `Coupon applied! You saved ₹${discount.toFixed(2)}`;
  } else {
    couponMsg.textContent = "Invalid coupon code.";
    return;
  }

  const newTotal = totalPrice - discount;
  cartTotalElem.textContent = newTotal.toFixed(2);
});


  // Event listeners
  cartItemsContainer.querySelectorAll('.qtyBtn').forEach(btn => {
    btn.addEventListener('click', () => {
      const productName = btn.dataset.name;
      const action = btn.dataset.action;
      if (action === 'increase') {
        cart[productName].quantity++;
      } else if (cart[productName].quantity > 1) {
        cart[productName].quantity--;
      }
      saveCart();
      renderCart();
      updateCartCount();
      updateAddButtons();
    });
  });

  cartItemsContainer.querySelectorAll('.removeBtn').forEach(btn => {
    btn.addEventListener('click', () => {
      const productName = btn.dataset.name;
      delete cart[productName];
      saveCart();
      renderCart();
      updateCartCount();
      updateAddButtons();
    });
  });
}


  function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  // Initial count and buttons update
  updateCartCount();
  updateAddButtons();

  // Add to cart button functionality (add image src also)
addToCartButtons.forEach(button => {
  const productCard = button.closest('.menu-card');
  const productName = productCard.querySelector('h3').textContent;
  const productPriceText = productCard.querySelector('p').textContent;
  const productPrice = parseInt(productPriceText.replace('₹', ''));
  const productImage = button.dataset.img;

  // If already in cart on load
  if (cart[productName]) {
    showQtyControls(button, productName, productPrice, productImage);
  }

  button.addEventListener('click', () => {
    cart[productName] = {
      price: productPrice,
      quantity: 1,
      image: productImage
    };
    saveCart();
    updateCartCount();
    showQtyControls(button, productName, productPrice, productImage);
  });
});


function showQtyControls(button, name, price, img) {
  const card = button.parentElement;
  button.remove();

  const controls = document.createElement('div');
  controls.className = 'qty-inline-controls';

  controls.innerHTML = `
    <button class="qty-decrease">-</button>
    <span>${cart[name].quantity}</span>
    <button class="qty-increase">+</button>
  `;

  // Events
  controls.querySelector('.qty-increase').addEventListener('click', () => {
    cart[name].quantity++;
    saveCart();
    updateCartCount();
    controls.querySelector('span').textContent = cart[name].quantity;
  });

  controls.querySelector('.qty-decrease').addEventListener('click', () => {
    if (cart[name].quantity > 1) {
      cart[name].quantity--;
      saveCart();
      updateCartCount();
      controls.querySelector('span').textContent = cart[name].quantity;
    } else {
      delete cart[name];
      saveCart();
      updateCartCount();
      controls.remove();

      // Add back button
      const newBtn = document.createElement('button');
      newBtn.textContent = 'Add to Cart';
      newBtn.dataset.img = img;
      newBtn.addEventListener('click', () => {
        cart[name] = { price: price, quantity: 1, image: img };
        saveCart();
        updateCartCount();
        showQtyControls(newBtn, name, price, img);
      });
      card.appendChild(newBtn);
    }
  });

  card.appendChild(controls);
}


function resetAllAddToCartButtons() {
  document.querySelectorAll('.menu-card').forEach(card => {
    const existingControls = card.querySelector('.qty-inline-controls');
    const oldButton = card.querySelector('button');

    // Remove existing qty controls if present
    if (existingControls) existingControls.remove();
    
    // Remove old button
    if (oldButton) oldButton.remove();

    // Create fresh Add to Cart button
    const newBtn = document.createElement('button');
    newBtn.textContent = 'Add to Cart';
    newBtn.dataset.img = card.querySelector('img')?.src || ''; // Safe fallback

    // Get product data
    const name = card.querySelector('h3')?.textContent;
    const priceText = card.querySelector('p')?.textContent || '';
    const price = parseInt(priceText.replace('₹', ''));

    // Click logic
    newBtn.addEventListener('click', () => {
      cart[name] = {
        price: price,
        quantity: 1,
        image: newBtn.dataset.img
      };
      saveCart();
      updateCartCount();
      showQtyControls(newBtn, name, price, newBtn.dataset.img);
    });

    // Append button to card
    card.appendChild(newBtn);
  });
}





  // Checkout button
checkoutBtn.addEventListener('click', () => {
  // Check if user is logged in
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    alert('Please login first to place your order!');
    loginModal.style.display = 'flex';  // Login modal khol do
    return;  // Checkout aage na badhe
  }

  // Agar logged in hai tabhi ye chalega
  const confirmed = confirm('Are you sure you want to checkout and place the order?');
  if (!confirmed) return;

  alert('Checkout successful! Thank you for your order.');
  cart = {};
  saveCart();
  renderCart();
  updateCartCount();
  resetAllAddToCartButtons();
  cartModal.style.display = 'none';
});
});
