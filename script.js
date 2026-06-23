let carsCache = [];
let wishlistIds = [];

async function loadData() {
  try {
    [carsCache, wishlistIds] = await Promise.all([
      CarSpaceAPI.getCars(),
      CarSpaceAPI.getWishlistIds(),
    ]);
  } catch (err) {
    console.error("Failed to load from API:", err);
    carsCache = JSON.parse(localStorage.getItem("cars_db") || "[]");
    wishlistIds = JSON.parse(localStorage.getItem("wishlist_db") || "[]");
  }
}

function getCars() {
  return carsCache;
}

function getWishlist() {
  return wishlistIds;
}

function generateCardHTML(car, saved) {
  return `
    <div class="car-card">
      <div class="car-img-wrap">
        <img src="${car.img}" class="car-img" alt="${car.make} ${car.model}" />
        <button class="save-btn ${saved ? "saved" : ""}" onclick="toggleSave(${car.id})">
          ${saved ? "♥ Saved" : "♡ Save"}
        </button>
      </div>
      <div class="card-details">
        <h3>${car.make} ${car.model}</h3>
        <p>${car.year} • ${car.fuel}</p>
        <div class="card-footer">
          <span>₹${car.price}L</span>
          <button class="btn btn-outline btn-sm" onclick="location.href='checkout.html?id=${car.id}'">
            View
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderCars() {
  const grid = document.getElementById("carGrid");
  if (!grid) return;

  grid.innerHTML = getCars()
    .map((car) => generateCardHTML(car, getWishlist().includes(car.id)))
    .join("");
}

function renderWishlist() {
  const grid = document.getElementById("wishlistGrid");
  const emptyState = document.getElementById("emptyState");
  if (!grid) return;

  const saved = getCars().filter((c) => getWishlist().includes(c.id));

  if (saved.length) {
    grid.innerHTML = saved.map((c) => generateCardHTML(c, true)).join("");
    if (emptyState) emptyState.style.display = "none";
  } else {
    grid.innerHTML = "";
    if (emptyState) emptyState.style.display = "block";
    else grid.innerHTML = "<p class='empty'>No saved cars yet.</p>";
  }
}

async function toggleSave(id) {
  try {
    const result = await CarSpaceAPI.toggleWishlist(id);
    if (result.saved) {
      if (!wishlistIds.includes(id)) wishlistIds.push(id);
    } else {
      wishlistIds = wishlistIds.filter((x) => x !== id);
    }
    renderCars();
    renderWishlist();
  } catch (err) {
    if (err.status === 401) {
      alert("Please log in to save cars.");
      window.location.href = "login.html";
    }
  }
}

async function loadCheckout() {
  const area = document.getElementById("checkoutArea");
  if (!area) return;

  const id = new URLSearchParams(location.search).get("id");
  if (!id) return;

  let car;
  try {
    car = await CarSpaceAPI.getCar(id);
  } catch {
    car = getCars().find((c) => c.id == id);
  }
  if (!car) return;

  area.innerHTML = `
    <div class="checkout-card">
      <img src="${car.img}" alt="${car.make} ${car.model}" />
      <div>
        <h2>${car.make} ${car.model}</h2>
        <p>₹${car.price}L • ${car.year} • ${car.fuel}</p>
        <button class="btn" type="button">Confirm Booking</button>
      </div>
    </div>
  `;
}

async function handleSignup(event) {
  event.preventDefault();
  const name = document.getElementById("s_name").value.trim();
  const email = document.getElementById("s_email").value.trim();
  const password = document.getElementById("s_password").value;

  try {
    await CarSpaceAPI.register(name, email, password);
    window.location.href = "profile.html";
  } catch (err) {
    alert(err.message || "Signup failed");
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadData();
  renderCars();
  renderWishlist();
  await loadCheckout();
});
