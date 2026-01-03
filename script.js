// // script.js

// // --- 1. DATA SEEDING (Run only once) ---
// const initialCars = [
//     { id: 1, make: "Tesla", model: "Model 3", year: 2022, price: 120, km: "12,000", fuel: "Electric", img: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?q=80&w=800&auto=format&fit=crop" },
//     { id: 2, make: "BMW", model: "M4 Comp", year: 2021, price: 200, km: "8,500", fuel: "Petrol", img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop" },
//     { id: 3, make: "Toyota", model: "Fortuner", year: 2023, price: 90, km: "5,000", fuel: "Diesel", img: "https://images.unsplash.com/photo-1670054953044-2605dbd0d747?q=80&w=1171&auto=format&fit=crop" },
//     { id: 4, make: "Honda", model: "Civic", year: 2020, price: 55, km: "40,000", fuel: "Petrol", img: "https://images.unsplash.com/photo-1631547891859-184677884115?q=80&w=1150&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//     { id: 5, make: "Audi", model: "R8 Spyder", year: 2021, price: 350, km: "15,000", fuel: "Petrol", img: "https://images.unsplash.com/photo-1623659249629-32fe9faf8b58?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//     { id: 6, make: "Mercedes", model: "G-Wagon", year: 2019, price: 400, km: "25,000", fuel: "Diesel", img: "https://images.unsplash.com/photo-1648413653877-ade5eefd2f1b?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
// ];

// if (!localStorage.getItem("cars_db")) localStorage.setItem("cars_db", JSON.stringify(initialCars));
// if (!localStorage.getItem("wishlist_db")) localStorage.setItem("wishlist_db", JSON.stringify([]));

// // --- UTILS ---
// const getCars = () => JSON.parse(localStorage.getItem("cars_db"));
// const setCars = (data) => localStorage.setItem("cars_db", JSON.stringify(data));
// const getWishlist = () => JSON.parse(localStorage.getItem("wishlist_db"));
// const setWishlist = (data) => localStorage.setItem("wishlist_db", JSON.stringify(data));
// const getUser = () => JSON.parse(localStorage.getItem("currentUser"));

// // --- RENDER LOGIC ---
// function renderCars(filterText = "") {
//     const grid = document.getElementById("carGrid");
//     if (!grid) return;

//     let cars = getCars();
//     if (filterText) {
//         const lower = filterText.toLowerCase();
//         cars = cars.filter(c => c.make.toLowerCase().includes(lower) || c.model.toLowerCase().includes(lower));
//     }

//     const wishlist = getWishlist();
//     grid.innerHTML = cars.map(car => generateCardHTML(car, wishlist.includes(car.id))).join('');
// }

// function renderWishlist() {
//     const grid = document.getElementById("wishlistGrid");
//     if (!grid) return;

//     const allCars = getCars();
//     const wishlistIds = getWishlist();
//     const myCars = allCars.filter(c => wishlistIds.includes(c.id));

//     if (myCars.length === 0) grid.innerHTML = "<p>No saved cars yet.</p>";
//     else grid.innerHTML = myCars.map(car => generateCardHTML(car, true)).join('');
// }

// function generateCardHTML(car, isFav) {
//     const heartColor = isFav ? '#e74c3c' : '#ccc';
//     return `
//         <div class="car-card">
//             <div style="position:relative;">
//                 <img src="${car.img}" class="car-img" alt="${car.model}">
//                 <button onclick="toggleHeart(${car.id})" class="heart-btn" style="color:${heartColor}">♥</button>
//             </div>
//             <div class="card-details">
//                 <h3 class="card-title">${car.year} ${car.make} ${car.model}</h3>
//                 <div class="card-meta"><span>${car.km} km</span> • <span>${car.fuel}</span></div>
//                 <div class="card-footer">
//                     <div class="price">$${car.price}<small>/day</small></div>
//                     <button onclick="location.href='checkout.html?id=${car.id}'" class="btn btn-outline" style="padding:8px 16px; font-size:0.8rem;">Rent</button>
//                 </div>
//             </div>
//         </div>
//     `;
// }

// // --- INTERACTIONS ---
// function toggleHeart(id) {
//     let list = getWishlist();
//     if (list.includes(id)) list = list.filter(x => x !== id);
//     else list.push(id);
//     setWishlist(list);

//     // Refresh Current View
//     if (document.getElementById("carGrid")) renderCars();
//     if (document.getElementById("wishlistGrid")) renderWishlist();
// }

// function handleSell(e) {
//     e.preventDefault();
//     const make = document.getElementById("make").value;
//     const model = document.getElementById("model").value;
//     const price = document.getElementById("price").value;
//     const year = document.getElementById("year").value;
//     const km = document.getElementById("km").value;

//     const newCar = {
//         id: Date.now(),
//         make, model, price, year, km, fuel: "Petrol",
//         img: "https://images.unsplash.com/photo-1494905998402-395d579af905?w=500" // Placeholder
//     };

//     const cars = getCars();
//     cars.unshift(newCar);
//     setCars(cars);
//     alert("Car listed!");
//     window.location.href = "browse.html";
// }

// // --- AUTH ---
// function handleSignup(e) {
//     e.preventDefault();
//     const email = document.getElementById("s_email").value;
//     const password = document.getElementById("s_password").value;
//     const name = document.getElementById("s_name").value;

//     const users = JSON.parse(localStorage.getItem("users_db")) || [];
//     users.push({ name, email, password });
//     localStorage.setItem("users_db", JSON.stringify(users));
//     alert("Signup success! Please login.");
//     window.location.href = "login.html";
// }

// function handleLogin(e) {
//     e.preventDefault();
//     const email = document.getElementById("l_email").value;
//     const password = document.getElementById("l_password").value;
//     const users = JSON.parse(localStorage.getItem("users_db")) || [];
//     const user = users.find(u => u.email === email && u.password === password);

//     if (user) {
//         localStorage.setItem("currentUser", JSON.stringify(user));
//         window.location.href = "browse.html";
//     } else { alert("Invalid login"); }
// }

// function logout() { localStorage.removeItem("currentUser"); window.location.href = "index.html"; }

// // --- CHECKOUT & PROFILE ---
// function loadCheckout() {
//     const params = new URLSearchParams(window.location.search);
//     const car = getCars().find(c => c.id == params.get("id"));
//     if (car) {
//         document.getElementById("checkoutArea").innerHTML = `
//             <div style="display:grid; grid-template-columns: 1fr 1fr; gap:2rem; background:white; padding:2rem; border-radius:16px;">
//                 <img src="${car.img}" style="width:100%; border-radius:12px;">
//                 <div>
//                     <h1>${car.make} ${car.model}</h1>
//                     <p style="font-size:1.5rem; color:var(--primary); font-weight:bold; margin:1rem 0;">Rs${car.price}/Day</p>
//                     <p>${car.year} Model • ${car.fuel} • ${car.km} Driven</p>
//                     <hr style="margin:20px 0; border:0; border-top:1px solid #eee;">
//                     <button class="btn" style="width:100%" onclick="alert('Booking Confirmed! Check email.')">Confirm Booking</button>
//                 </div>
//             </div>`;
//     }
// }

// function loadProfile() {
//     const user = getUser();
//     if (!user) { window.location.href = "login.html"; return; }
//     document.getElementById("p_name").innerText = user.name;
//     document.getElementById("p_email").innerText = user.email;
// }

// // --- INIT ---
// document.addEventListener("DOMContentLoaded", () => {
//     if (document.getElementById("carGrid")) renderCars();
//     if (document.getElementById("wishlistGrid")) renderWishlist();
//     if (document.getElementById("checkoutArea")) loadCheckout();
//     if (document.getElementById("profileCard")) loadProfile();
// });

//     var swiper = new Swiper(".mySwiper", {
//       spaceBetween: 30,
//       centeredSlides: true,
//       autoplay: {
//         delay: 2500,
//         disableOnInteraction: false,
//       },
//       pagination: {
//         el: ".swiper-pagination",
//         clickable: true,
//       },
//       navigation: {
//         nextEl: ".swiper-button-next",
//         prevEl: ".swiper-button-prev",
//       },
//     });
// ==============================
// CARSPACE MASTER SCRIPT
// ==============================

// ------------------------------
// DATA SEED (RUNS ONCE)
// ------------------------------
const initialCars = [
    { id: 1, make: "Tesla", model: "Model 3", year: 2022, price: 120, km: "12,000", fuel: "Electric", img: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?q=80&w=800&auto=format&fit=crop" },
    { id: 2, make: "Tesla", model: "Model Y", year: 2023, price: 135, km: "8,500", fuel: "Electric", img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800&auto=format&fit=crop" },
    { id: 3, make: "Tesla", model: "Model S", year: 2021, price: 180, km: "22,300", fuel: "Electric", img: "https://images.unsplash.com/photo-1511391037251-0c5df2301c80?q=80&w=800&auto=format&fit=crop" },
    { id: 4, make: "Tesla", model: "Model X", year: 2020, price: 200, km: "35,000", fuel: "Electric", img: "https://images.unsplash.com/photo-1511391037251-0c5df2301c80?q=80&w=800&auto=format&fit=crop" },
    { id: 5, make: "Toyota", model: "Corolla", year: 2019, price: 40, km: "45,000", fuel: "Petrol", img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800&auto=format&fit=crop" },
    { id: 6, make: "Toyota", model: "Fortuner", year: 2020, price: 80, km: "38,500", fuel: "Diesel", img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=800&auto=format&fit=crop" },
    { id: 7, make: "Honda", model: "City", year: 2020, price: 45, km: "30,000", fuel: "Petrol", img: "https://images.unsplash.com/photo-1541445966881-c54e9a9f1ff1?q=80&w=800&auto=format&fit=crop" },
    { id: 8, make: "Honda", model: "Civic", year: 2019, price: 48, km: "40,500", fuel: "Petrol", img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=800&auto=format&fit=crop" },
    { id: 9, make: "Hyundai", model: "i20", year: 2021, price: 28, km: "20,100", fuel: "Petrol", img: "https://images.unsplash.com/photo-1549921296-3c52d7d4df48?q=80&w=800&auto=format&fit=crop" },
    { id: 10, make: "Hyundai", model: "Creta", year: 2020, price: 42, km: "33,700", fuel: "Diesel", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop" },

    { id: 11, make: "Maruti Suzuki", model: "Swift", year: 2019, price: 18, km: "35,600", fuel: "Petrol", img: "https://images.unsplash.com/photo-1534889156217-d643df14f14c?q=80&w=800&auto=format&fit=crop" },
    { id: 12, make: "Maruti Suzuki", model: "Baleno", year: 2020, price: 20, km: "25,400", fuel: "Petrol", img: "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=800&auto=format&fit=crop" },
    { id: 13, make: "BMW", model: "3 Series", year: 2019, price: 95, km: "30,800", fuel: "Petrol", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop" },
    { id: 14, make: "BMW", model: "X3", year: 2021, price: 110, km: "18,900", fuel: "Diesel", img: "https://images.unsplash.com/photo-1542365970-a92647e52b88?q=80&w=800&auto=format&fit=crop" },
    { id: 15, make: "Mercedes-Benz", model: "C-Class", year: 2019, price: 115, km: "32,700", fuel: "Petrol", img: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=800&auto=format&fit=crop" },

    { id: 16, make: "Mercedes-Benz", model: "E-Class", year: 2020, price: 150, km: "26,300", fuel: "Diesel", img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop" },
    { id: 17, make: "Audi", model: "A4", year: 2019, price: 100, km: "34,500", fuel: "Petrol", img: "https://images.unsplash.com/photo-1527416876370-fb74d128c0b9?q=80&w=800&auto=format&fit=crop" },
    { id: 18, make: "Audi", model: "Q5", year: 2021, price: 120, km: "21,600", fuel: "Diesel", img: "https://images.unsplash.com/photo-1526715905480-5c7c1a3d79ae?q=80&w=800&auto=format&fit=crop" },
    { id: 19, make: "Kia", model: "Seltos", year: 2020, price: 32, km: "29,900", fuel: "Petrol", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop" },
    { id: 20, make: "Kia", model: "EV6", year: 2023, price: 75, km: "7,200", fuel: "Electric", img: "https://images.unsplash.com/photo-1617814076367-89e7c39f9a40?q=80&w=800&auto=format&fit=crop" },

    { id: 21, make: "Tata", model: "Nexon EV", year: 2021, price: 30, km: "18,400", fuel: "Electric", img: "https://images.unsplash.com/photo-1594501581721-9f4b87e3a26b?q=80&w=800&auto=format&fit=crop" },
    { id: 22, make: "Tata", model: "Harrier", year: 2020, price: 32, km: "27,600", fuel: "Diesel", img: "https://images.unsplash.com/photo-1527416876370-fb74d128c0b9?q=80&w=800&auto=format&fit=crop" },
    { id: 23, make: "Tata", model: "Altroz", year: 2022, price: 22, km: "12,700", fuel: "Petrol", img: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=800&auto=format&fit=crop" },
    { id: 24, make: "Tata", model: "Safari", year: 2019, price: 28, km: "39,500", fuel: "Diesel", img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800&auto=format&fit=crop" },
    { id: 25, make: "Audi", model: "e-tron", year: 2022, price: 170, km: "13,100", fuel: "Electric", img: "https://images.unsplash.com/photo-1617814076367-89e7c39f9a40?q=80&w=800&auto=format&fit=crop" }
];

// seed once
if (!localStorage.getItem("cars_db"))
    localStorage.setItem("cars_db", JSON.stringify(initialCars));
if (!localStorage.getItem("wishlist_db"))
    localStorage.setItem("wishlist_db", JSON.stringify([]));

// ------------------------------
// STORAGE HELPERS
// ------------------------------
const getCars = () => JSON.parse(localStorage.getItem("cars_db")) || [];
const getWishlist = () => JSON.parse(localStorage.getItem("wishlist_db")) || [];
const setWishlist = (list) =>
    localStorage.setItem("wishlist_db", JSON.stringify(list));

// ------------------------------
// CARD TEMPLATE
// ------------------------------
function generateCardHTML(car, saved) {
    return `
    <div class="car-card">
      <div class="car-img-wrap">
        <img src="${car.img}" class="car-img" />
        <button class="save-btn ${saved ? "saved" : ""}"
          onclick="toggleSave(${car.id})">
          ${saved ? "♥ Saved" : "♡ Save"}
        </button>
      </div>
      <div class="card-details">
        <h3>${car.make} ${car.model}</h3>
        <p>${car.year} • ${car.fuel}</p>
        <div class="card-footer">
          <span>₹${car.price}L</span>
          <button class="btn btn-outline btn-sm"
            onclick="location.href='checkout.html?id=${car.id}'">
            View
          </button>
        </div>
      </div>
    </div>
  `;
}

// ------------------------------
// RENDER BROWSE
// ------------------------------
function renderCars() {
    const grid = document.getElementById("carGrid");
    if (!grid) return;

    const wishlist = getWishlist();
    grid.innerHTML = getCars()
        .map(car => generateCardHTML(car, wishlist.includes(car.id)))
        .join("");
}

// ------------------------------
// RENDER WISHLIST
// ------------------------------
function renderWishlist() {
    const grid = document.getElementById("wishlistGrid");
    if (!grid) return;

    const wishlist = getWishlist();
    const cars = getCars().filter(c => wishlist.includes(c.id));

    grid.innerHTML = cars.length ?
        cars.map(c => generateCardHTML(c, true)).join("") :
        "<p class='empty'>No saved cars yet.</p>";
}

// ------------------------------
// SAVE / UNSAVE
// ------------------------------
function toggleSave(id) {
    let wishlist = getWishlist();
    wishlist = wishlist.includes(id) ?
        wishlist.filter(x => x !== id) :
        [...wishlist, id];
    setWishlist(wishlist);
    renderCars();
    renderWishlist();
}

// ------------------------------
// CHECKOUT
// ------------------------------
function loadCheckout() {
    const id = new URLSearchParams(location.search).get("id");
    const car = getCars().find(c => c.id == id);
    if (!car) return;

    document.getElementById("checkoutArea").innerHTML = `
    <div class="checkout-card">
      <img src="${car.img}" />
      <div>
        <h2>${car.make} ${car.model}</h2>
        <p>₹${car.price}L</p>
        <button class="btn">Confirm Booking</button>
      </div>
    </div>
  `;
}

// ------------------------------
// INIT
// ------------------------------
document.addEventListener("DOMContentLoaded", () => {
    renderCars();
    renderWishlist();
    if (document.getElementById("checkoutArea")) loadCheckout();
});