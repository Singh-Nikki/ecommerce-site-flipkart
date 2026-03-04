document.getElementById('searchForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent default form submission

    const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();

    if (searchTerm) {
      // Redirect to products.html with search term in query
      window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
    }
  });





document.addEventListener("DOMContentLoaded", function () {
  // Helper function to show message inside modal
  function showSignupMessage(message, isError = true) {
    const msgBox = document.getElementById("signupMessageBox");
    msgBox.innerText = message;
    msgBox.style.color = isError ? "red" : "green";
  }

  // Validate email format
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Validate password strength
  function isStrongPassword(password) {
    return password.length >= 6;
  }

  // SIGNUP FORM
  document.getElementById("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("signupEmail").value.trim();
    const name = document.getElementById("signupName").value.trim();
    const password = document.getElementById("signupPassword").value;

    if (!isValidEmail(email)) {
      return showSignupMessage("Please enter a valid email.");
    }

    if (!isStrongPassword(password)) {
      return showSignupMessage("Password must be at least 6 characters.");
    }

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, name, password })
      });

      const data = await res.json();

      if (!res.ok) {
  const errorMsg = data.message || data.error || "Something went wrong. Please try again.";
  return showSignupMessage(errorMsg);
}



      // Auto-login: Store login state and redirect
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      // Show success message
showSignupMessage("Signup successful! Redirecting...", false);

// Delay modal close and redirect so user sees message
setTimeout(() => {
  bootstrap.Modal.getInstance(document.getElementById("signupModal"))?.hide();
  window.location.href = "/dashboard.html";
}, 1500);


    } catch (error) {
      showSignupMessage("Something went wrong. Please try again.");
    }
  });

  // LOGIN FORM
  const loginBtn = document.querySelector("#loginModal .login-btn");
  loginBtn?.addEventListener("click", async function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail")?.value.trim();
    const password = document.getElementById("loginPassword")?.value;

    const loginMsg = document.getElementById("loginMessageBox");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        loginMsg.innerText = data.message;
        loginMsg.style.color = "red";
        return;
      }

      localStorage.setItem("isLoggedIn", "true");
localStorage.setItem("userEmail", email);

// Show success message
loginMsg.innerText = "Login successful! Redirecting...";
loginMsg.style.color = "green";

// Delay modal close so user sees message
setTimeout(() => {
  bootstrap.Modal.getInstance(document.getElementById("signupModal"))?.hide();
  // You can update UI here without redirect
  location.reload(); // optional: refresh to update UI (e.g. show logout button)
}, 1500);



    } catch (err) {
      loginMsg.innerText = "Login failed. Try again.";
    }
  });

  // LOGOUT
  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn?.addEventListener("click", function () {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    document.getElementById("beforeLoginOptions").classList.remove("d-none");
    document.getElementById("afterLoginOptions").classList.add("d-none");
    document.getElementById("loginDropdownBtn").innerHTML = '<i class="fa fa-user me-1"></i> Login';
  });

  // AUTO UI SETUP
  if (localStorage.getItem("isLoggedIn") === "true") {
    document.getElementById("beforeLoginOptions").classList.add("d-none");
    document.getElementById("afterLoginOptions").classList.remove("d-none");
    document.getElementById("loginDropdownBtn").innerHTML = '<i class="fa fa-user me-1"></i> Login';
  }
});


document.getElementById("signupPassword").addEventListener("input", function () {
  const strengthText = document.getElementById("passwordStrength");
  const val = this.value;
  let strength = 0;

  if (val.length >= 6) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;

  const messages = ["Too Weak", "Weak", "Medium", "Strong", "Very Strong"];
  const colors = ["#dc3545", "#fd7e14", "#ffc107", "#198754", "#0d6efd"];

  strengthText.innerText = messages[strength];
  strengthText.style.color = colors[strength];
});

document.getElementById("requestOtpBtn").addEventListener("click", async () => {
    const email = document.getElementById("loginEmail")?.value.trim();
    const msgBox = document.getElementById("loginMessageBox");

    if (!email) {
      msgBox.innerText = "Please enter your email to get OTP.";
      msgBox.style.color = "red";
      return;
    }

    try {
      const res = await fetch("/api/request-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const data = await res.json();
      if (res.ok) {
        msgBox.innerText = "OTP sent successfully!";
        msgBox.style.color = "green";
      } else {
        msgBox.innerText = data.message || "Failed to send OTP.";
        msgBox.style.color = "red";
      }
    } catch (err) {
      msgBox.innerText = "Something went wrong.";
      msgBox.style.color = "red";
    }
  });


  const products = {
    electronics: {
      mobiles: [
        { name: "iPhone 14", brand: "Apple", rating: 4.8, price: "₹79,999", img: "/images/iphone.jpg" },
        { name: "Galaxy M14", brand: "Samsung", rating: 4.5, price: "₹14,999", img: "/images/m14.jpg" }
      ],
      laptops: [
        { name: "HP Pavilion", brand: "HP", rating: 4.3, price: "₹54,999", img: "/images/hp.jpg" }
      ],
      tv: [],
      camera: []
    },
    men: {
      shirts: [],
      jeans: [],
      watches: [],
      shoes: []
    },
    women: {
      sarees: [],
      footwear: [],
      handbags: [],
      jewellery: []
    },
    toys: {
      vehicles: [],
      action: [],
      puzzles: [],
      educational: []
    },
    beauty: {
      cosmetics: [],
      fragrances: [],
      skincare: [],
      haircare: []
    }
  };

  function displayProducts(category, subcategory) {
    const title = document.getElementById("category-title");
    const list = document.getElementById("product-list");
    const items = products[category]?.[subcategory] || [];

    title.innerText = `${subcategory.charAt(0).toUpperCase() + subcategory.slice(1)} - ${category}`;
    list.innerHTML = "";

    if (items.length === 0) {
      list.innerHTML = `<div class="col-12 text-center text-muted">No products available in this category.</div>`;
      return;
    }

    items.forEach(p => {
      list.innerHTML += `
        <div class="col-md-3 mb-4">
          <div class="card h-100">
            <img src="${p.img}" class="card-img-top" alt="${p.name}">
            <div class="card-body">
              <h5 class="card-title">${p.name}</h5>
              <p class="card-text">Brand: ${p.brand}</p>
              <p class="card-text">Rating: ${p.rating} ⭐</p>
              <p class="card-text text-success fw-bold">${p.price}</p>
            </div>
          </div>
        </div>`;
    });
  }

  document.querySelectorAll('.subcategory-link').forEach(link => {
    link.addEventListener('click', () => {
      const category = link.getAttribute('data-category');
      const subcategory = link.getAttribute('data-subcategory');
      // Redirect to products.html with query params
      window.location.href = `products.html?category=${category}&subcategory=${subcategory}`;
    });
  });
  function scrollSlider(id, distance) {
    const slider = document.getElementById(id);
    slider.scrollBy({ left: distance, behavior: 'smooth' });
  }


