"use strict";

import axios from "axios";
import $ from "jquery";

"use strict";

import "./style.css";
// /* ========================================
//    Helper Functions
// ======================================== */

// const getElement = (id) => document.getElementById(id);

// const CARD =
//   "overflow-hidden rounded-2xl bg-card transition hover:-translate-y-1";

// function escapeHTML(value) {
//   return String(value ?? "").replace(/[&<>"']/g, (char) => {
//     const entities = {
//       "&": "&amp;",
//       "<": "&lt;",
//       ">": "&gt;",
//       '"': "&quot;",
//       "'": "&#039;",
//     };

//     return entities[char];
//   });
// }

// /* ========================================
//    Mobile Menu
// ======================================== */

// function setupMobileMenu() {
//   const menuBtn = getElement("menuBtn");
//   const mobileMenu = getElement("mobileMenu");

//   if (!menuBtn || !mobileMenu) return;

//   function setMenu(open) {
//     mobileMenu.classList.toggle("hidden", !open);
//     mobileMenu.classList.toggle("flex", open);
//     menuBtn.setAttribute("aria-expanded", String(open));
//   }

//   menuBtn.addEventListener("click", () => {
//     const isClosed = mobileMenu.classList.contains("hidden");
//     setMenu(isClosed);
//   });

//   mobileMenu.querySelectorAll("a").forEach((link) => {
//     link.addEventListener("click", () => setMenu(false));
//   });

//   document.addEventListener("click", (event) => {
//     if (!mobileMenu.contains(event.target) && !menuBtn.contains(event.target)) {
//       setMenu(false);
//     }
//   });
// }

// /* ========================================
//    Get Creator By ID
// ======================================== */

// function getCreatorById(creators, id) {
//   return creators.find((creator) => Number(creator.id) === Number(id));
// }

// /* ========================================
//    Render Collections
// ======================================== */

// function renderCollection(collection, creator) {
//   const container = getElement("collectionsList");
//   if (!container) return;

//   const images = collection.images || [];

//   const mainImage = images[0] || "";
//   const thumb1 = images[1] || "";
//   const thumb2 = images[2] || "";

//   const creatorName = creator?.name || "Unknown Creator";
//   const creatorImage = creator?.image || "";

//   container.insertAdjacentHTML(
//     "beforeend",
//     `
//     <article class="overflow-hidden">

//       <img
//         src="${escapeHTML(mainImage)}"
//         alt="${escapeHTML(collection.name)}"
//         class="aspect-square w-full rounded-2xl object-cover"
//       >

//       <div class="mt-3 grid grid-cols-3 gap-3">

//         <img
//           src="${escapeHTML(thumb1)}"
//           alt=""
//           class="aspect-square w-full rounded-2xl object-cover"
//         >

//         <img
//           src="${escapeHTML(thumb2)}"
//           alt=""
//           class="aspect-square w-full rounded-2xl object-cover"
//         >

//         <span class="grid place-items-center rounded-2xl bg-accent font-mono font-bold">
//           ${escapeHTML(collection.total_items)}+
//         </span>

//       </div>

//       <h3 class="mt-3 text-xl font-semibold">
//         ${escapeHTML(collection.name)}
//       </h3>

//       <p class="mt-1 flex items-center gap-2">

//         <img
//           src="${escapeHTML(creatorImage)}"
//           alt=""
//           class="h-6 w-6 rounded-full object-cover"
//         >

//         ${escapeHTML(creatorName)}

//       </p>

//     </article>
//     `,
//   );
// }

// /* ========================================
//    Render Creators
// ======================================== */

// function renderCreator(creator, index) {
//   const container = getElement("creatorsList");
//   if (!container) return;

//   container.insertAdjacentHTML(
//     "beforeend",
//     `
//     <article class="${CARD} relative p-5 text-center">

//       <span class="absolute left-4 top-4 grid h-7 w-7 place-items-center rounded-full bg-base font-mono text-sm text-gray-400">
//         ${index + 1}
//       </span>

//       <img
//         src="${escapeHTML(creator.image)}"
//         alt="${escapeHTML(creator.name)}"
//         class="mx-auto h-24 w-24 rounded-full object-cover"
//       >

//       <h3 class="mt-4 text-lg font-semibold">
//         ${escapeHTML(creator.name)}
//       </h3>

//       <p class="text-sm text-gray-400">
//         Total Sales:

//         <span class="font-mono text-white">
//           ${escapeHTML(creator.total_sales)}
//           ${escapeHTML(creator.currency)}
//         </span>
//       </p>

//     </article>
//     `,
//   );
// }

// /* ========================================
//    Render Categories
// ======================================== */

// function renderCategory(category) {
//   const container = getElement("categoriesList");
//   if (!container) return;

//   container.insertAdjacentHTML(
//     "beforeend",
//     `
//     <a href="#trending" class="block ${CARD}">

//       <div class="relative aspect-square overflow-hidden">

//         <img
//           src="${escapeHTML(category.image)}"
//           alt="${escapeHTML(category.name)}"
//           class="h-full w-full scale-125 object-cover blur-sm"
//         >

//         <img
//           src="${escapeHTML(category.icon)}"
//           alt=""
//           class="absolute inset-0 m-auto h-2/5 w-2/5"
//         >

//       </div>

//       <h3 class="px-5 py-4 text-lg font-semibold">
//         ${escapeHTML(category.name)}
//       </h3>

//     </a>
//     `,
//   );
// }

// /* ========================================
//    Render NFTs
// ======================================== */

// function renderNFT(nft, creator) {
//   const container = getElement("nftList");
//   if (!container) return;

//   const creatorName = creator?.name || "Unknown Creator";
//   const creatorImage = creator?.image || "";

//   const price = nft.price || {};
//   const highestBid = nft.highest_bid || {};

//   container.insertAdjacentHTML(
//     "beforeend",
//     `
//     <article class="${CARD}">

//       <img
//         src="${escapeHTML(nft.image)}"
//         alt="${escapeHTML(nft.name)}"
//         class="aspect-[9/8] w-full object-cover"
//       >

//       <div class="p-5">

//         <h3 class="text-xl font-semibold">
//           ${escapeHTML(nft.name)}
//         </h3>

//         <p class="mt-1 flex items-center gap-2 text-sm">

//           <img
//             src="${escapeHTML(creatorImage)}"
//             alt=""
//             class="h-6 w-6 rounded-full object-cover"
//           >

//           ${escapeHTML(creatorName)}

//         </p>

//         <div class="mt-5 flex justify-between font-mono text-sm">

//           <p>
//             <span class="block text-gray-400">Price</span>
//             ${escapeHTML(price.amount)}
//             ${escapeHTML(price.currency)}
//           </p>

//           <p class="text-right">
//             <span class="block text-gray-400">Highest Bid</span>
//             ${escapeHTML(highestBid.amount)}
//             ${escapeHTML(highestBid.currency)}
//           </p>

//         </div>

//       </div>

//     </article>
//     `,
//   );
// }

// /* ========================================
//    Fetch Data From JSON
// ======================================== */

// async function fetchData() {
//   const collectionsList = getElement("collectionsList");
//   const creatorsList = getElement("creatorsList");
//   const categoriesList = getElement("categoriesList");
//   const nftList = getElement("nftList");

//   const containers = [collectionsList, creatorsList, categoriesList, nftList];

//   if (containers.every((container) => !container)) return;

//   if (containers.some((container) => !container)) {
//     console.error(
//       "HTML Error: Check collectionsList, creatorsList, categoriesList and nftList IDs.",
//     );
//     return;
//   }

//   try {
//     console.log("Loading NFT data...");

//     const response = await fetch("./assets/data/data.json");

//     if (!response.ok) {
//       throw new Error(
//         `Could not load JSON file. HTTP Status: ${response.status}`,
//       );
//     }

//     const data = await response.json();

//     if (
//       !Array.isArray(data.collections) ||
//       !Array.isArray(data.creators) ||
//       !Array.isArray(data.categories) ||
//       !Array.isArray(data.nfts)
//     ) {
//       throw new Error("JSON structure is incorrect.");
//     }

//     const { collections, creators, categories, nfts } = data;

//     collectionsList.replaceChildren();
//     creatorsList.replaceChildren();
//     categoriesList.replaceChildren();
//     nftList.replaceChildren();

//     collections.forEach((collection) => {
//       const creator = getCreatorById(creators, collection.creator_id);
//       renderCollection(collection, creator);
//     });

//     creators.forEach((creator, index) => {
//       renderCreator(creator, index);
//     });

//     categories.forEach((category) => {
//       renderCategory(category);
//     });

//     nfts.forEach((nft) => {
//       const creator = getCreatorById(creators, nft.creator_id);
//       renderNFT(nft, creator);
//     });

//     console.log("NFT data loaded successfully!");

//     console.log("Collections:", collections.length);
//     console.log("Creators:", creators.length);
//     console.log("Categories:", categories.length);
//     console.log("NFTs:", nfts.length);
//   } catch (error) {
//     console.error("Failed to load NFT data:", error);

//     const errorMessage = `
//       <p class="col-span-full py-5 text-center text-red-400">
//         Failed to load data. Check the JSON file path and format.
//       </p>
//     `;

//     containers.forEach((container) => {
//       if (container) {
//         container.innerHTML = errorMessage;
//       }
//     });
//   }
// }

// /* ========================================
//    Countdown Timer
// ======================================== */

// function setupCountdown() {
//   const hoursElement = getElement("h");
//   const minutesElement = getElement("m");
//   const secondsElement = getElement("s");

//   if (!hoursElement || !minutesElement || !secondsElement) return;

//   let remainingTime = 59 * 3600 + 59 * 60 + 59;

//   const pad = (number) => String(number).padStart(2, "0");

//   function tick() {
//     const hours = Math.floor(remainingTime / 3600);
//     const minutes = Math.floor((remainingTime % 3600) / 60);
//     const seconds = remainingTime % 60;

//     hoursElement.textContent = pad(hours);
//     minutesElement.textContent = pad(minutes);
//     secondsElement.textContent = pad(seconds);

//     if (remainingTime > 0) {
//       remainingTime--;
//     } else {
//       clearInterval(timer);
//     }
//   }

//   tick();

//   const timer = setInterval(tick, 1000);
// }

// /* ========================================
//    Subscribe Forms
// ======================================== */

// function setupSubscribeForms() {
//   const forms = document.querySelectorAll(".subscribe");

//   forms.forEach((form) => {
//     form.addEventListener("submit", (event) => {
//       event.preventDefault();

//       const input = form.querySelector('input[type="email"]');
//       const message = form.querySelector(".msg");

//       if (!input || !message) return;

//       const email = input.value.trim();

//       if (!email || !input.checkValidity()) {
//         message.textContent = "Please enter a valid email.";
//         message.className = "msg mt-2 h-5 text-sm text-red-400";
//         return;
//       }

//       message.textContent = "Thanks for subscribing!";
//       message.className = "msg mt-2 h-5 text-sm text-green-400";

//       form.reset();
//     });
//   });
// }

// /* ========================================
//    Wallet Buttons
// ======================================== */

// function setupWalletButtons() {
//   document.querySelectorAll(".wallet").forEach((button) => {
//     button.addEventListener("click", () => {
//       alert("Connect Wallet feature is a demo.");
//     });
//   });
// }

// /* ========================================
//    Sign Up Buttons
// ======================================== */

// function setupSignupButtons() {
//   document.querySelectorAll("button.signup").forEach((button) => {
//     button.addEventListener("click", () => {
//       window.location.href = "account.html";
//     });
//   });
// }

// /* ========================================
//    Create Account Form
// ======================================== */

// async function setupSignupForm() {
//   const form = getElement("signupForm");

//   if (!form) return;

//   const message = getElement("formMsg");

//   // Load initial users from users.json
//   let initialUsers = [];

//   try {
//     const response = await fetch("./assets/data/users.json");

//     if (!response.ok) {
//       throw new Error(`HTTP Error: ${response.status}`);
//     }

//     const data = await response.json();

//     if (!Array.isArray(data.users)) {
//       throw new Error("Users array not found in users.json");
//     }

//     initialUsers = data.users;

//     console.log("Users loaded successfully:", initialUsers.length);
//   } catch (error) {
//     console.error("Could not load users.json:", error);

//     if (message) {
//       message.textContent = "Could not load users. Please try again.";
//       message.className = "min-h-[1.25rem] text-sm text-red-400";
//     }

//     return;
//   }

//   const fields = ["username", "email", "password", "confirm"];

//   function validate(values) {
//     const errors = {};

//     if (values.username.length < 3) {
//       errors.username = "Username must be at least 3 characters.";
//     }

//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailPattern.test(values.email)) {
//       errors.email = "Please enter a valid email.";
//     }

//     if (values.password.length < 8) {
//       errors.password = "Password must be at least 8 characters.";
//     }

//     if (values.confirm !== values.password) {
//       errors.confirm = "Passwords do not match.";
//     }

//     return errors;
//   }

//   form.addEventListener("submit", (event) => {
//     event.preventDefault();

//     const values = {};

//     fields.forEach((name) => {
//       const input = form.elements[name];
//       values[name] = input ? input.value.trim() : "";
//     });

//     // Clear previous errors
//     fields.forEach((name) => {
//       const input = form.elements[name];
//       const errorElement = input?.closest("div")?.querySelector(".error");

//       if (errorElement) {
//         errorElement.textContent = "";
//       }
//     });

//     if (message) {
//       message.textContent = "";
//       message.className = "min-h-[1.25rem] text-sm";
//     }

//     // Validate form
//     const errors = validate(values);

//     fields.forEach((name) => {
//       const input = form.elements[name];
//       const errorElement = input?.closest("div")?.querySelector(".error");

//       if (errorElement) {
//         errorElement.textContent = errors[name] || "";
//       }
//     });

//     if (Object.keys(errors).length > 0) return;

//     // Read registered users from localStorage
//     let savedUsers = [];

//     try {
//       savedUsers = JSON.parse(localStorage.getItem("users") || "[]");

//       if (!Array.isArray(savedUsers)) {
//         savedUsers = [];
//       }
//     } catch {
//       savedUsers = [];
//     }

//     // Combine JSON users and registered users
//     const allUsers = [...initialUsers, ...savedUsers];

//     // Check duplicate username
//     const usernameExists = allUsers.some(
//       (user) => user.username.toLowerCase() === values.username.toLowerCase(),
//     );

//     if (usernameExists) {
//       if (message) {
//         message.textContent = "This username is already registered.";
//         message.className = "min-h-[1.25rem] text-sm text-red-400";
//       }

//       return;
//     }

//     // Check duplicate email
//     const emailExists = allUsers.some(
//       (user) => user.email.toLowerCase() === values.email.toLowerCase(),
//     );

//     if (emailExists) {
//       if (message) {
//         message.textContent = "This email is already registered.";
//         message.className = "min-h-[1.25rem] text-sm text-red-400";
//       }

//       return;
//     }

//     // Create new user
//     const newUser = {
//       id: Math.max(0, ...allUsers.map((user) => Number(user.id) || 0)) + 1,

//       username: values.username,
//       email: values.email,
//       password: values.password,
//     };

//     // Save new user in localStorage
//     savedUsers.push(newUser);

//     try {
//       localStorage.setItem("users", JSON.stringify(savedUsers));
//     } catch (error) {
//       console.error("Could not save user:", error);

//       if (message) {
//         message.textContent = "Could not save your account.";
//         message.className = "min-h-[1.25rem] text-sm text-red-400";
//       }

//       return;
//     }

//     // Success message
//     if (message) {
//       message.textContent = "Account created successfully!";
//       message.className = "min-h-[1.25rem] text-sm text-green-400";
//     }

//     console.log("New user registered:", newUser);

//     form.reset();
//   });
// }

// /* ========================================
//    Back To Top
// ======================================== */

// function setupBackToTop() {
//   const button = document.querySelector(".scrollToTop");

//   if (!button) return;

//   window.addEventListener("scroll", () => {
//     button.classList.toggle("hidden", window.scrollY < 300);
//   });

//   button.addEventListener("click", () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   });
// }

// /* ========================================
//    Initialize Website
// ======================================== */

// document.addEventListener("DOMContentLoaded", () => {
//   setupMobileMenu();
//   setupCountdown();
//   setupSubscribeForms();
//   setupWalletButtons();
//   setupSignupButtons();
//   setupSignupForm();
//   setupBackToTop();

//   fetchData();
// });


const getElement = (id) => document.getElementById(id);

const CARD =
  "overflow-hidden rounded-2xl bg-card transition hover:-translate-y-1";

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[char];
  });
}

/* ========================================
   Mobile Menu
======================================== */

function setupMobileMenu() {
  const menuBtn = getElement("menuBtn");
  const mobileMenu = getElement("mobileMenu");

  if (!menuBtn || !mobileMenu) return;

  function setMenu(open) {
    mobileMenu.classList.toggle("hidden", !open);
    mobileMenu.classList.toggle("flex", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  menuBtn.addEventListener("click", () => {
    setMenu(mobileMenu.classList.contains("hidden"));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("click", (event) => {
    if (!mobileMenu.contains(event.target) && !menuBtn.contains(event.target)) {
      setMenu(false);
    }
  });
}

/* ========================================
   Get Creator By ID
======================================== */

function getCreatorById(creators, id) {
  return creators.find((creator) => Number(creator.id) === Number(id));
}

/* ========================================
   Render Collections
======================================== */

function renderCollection(collection, creator) {
  const container = getElement("collectionsList");
  if (!container) return;

  const images = collection.images || [];
  const mainImage = images[0] || "";
  const thumb1 = images[1] || "";
  const thumb2 = images[2] || "";

  const creatorName = creator?.name || "Unknown Creator";
  const creatorImage = creator?.image || "";

  container.insertAdjacentHTML(
    "beforeend",
    `
    <article class="overflow-hidden">
      <img src="${escapeHTML(mainImage)}" alt="${escapeHTML(collection.name)}" class="aspect-square w-full rounded-2xl object-cover">

      <div class="mt-3 grid grid-cols-3 gap-3">
        <img src="${escapeHTML(thumb1)}" alt="" class="aspect-square w-full rounded-2xl object-cover">
        <img src="${escapeHTML(thumb2)}" alt="" class="aspect-square w-full rounded-2xl object-cover">
        <span class="grid place-items-center rounded-2xl bg-accent font-mono font-bold">
          ${escapeHTML(collection.total_items)}+
        </span>
      </div>

      <h3 class="mt-3 text-xl font-semibold">${escapeHTML(collection.name)}</h3>

      <p class="mt-1 flex items-center gap-2">
        <img src="${escapeHTML(creatorImage)}" alt="" class="h-6 w-6 rounded-full object-cover">
        ${escapeHTML(creatorName)}
      </p>
    </article>
    `,
  );
}

/* ========================================
   Render Creators
======================================== */

function renderCreator(creator, index) {
  const container = getElement("creatorsList");
  if (!container) return;

  container.insertAdjacentHTML(
    "beforeend",
    `
    <article class="${CARD} relative p-5 text-center">
      <span class="absolute left-4 top-4 grid h-7 w-7 place-items-center rounded-full bg-base font-mono text-sm text-gray-400">
        ${index + 1}
      </span>

      <img src="${escapeHTML(creator.image)}" alt="${escapeHTML(creator.name)}" class="mx-auto h-24 w-24 rounded-full object-cover">

      <h3 class="mt-4 text-lg font-semibold">${escapeHTML(creator.name)}</h3>

      <p class="text-sm text-gray-400">
        Total Sales:
        <span class="font-mono text-white">
          ${escapeHTML(creator.total_sales)} ${escapeHTML(creator.currency)}
        </span>
      </p>
    </article>
    `,
  );
}

/* ========================================
   Render Categories
======================================== */

function renderCategory(category) {
  const container = getElement("categoriesList");
  if (!container) return;

  container.insertAdjacentHTML(
    "beforeend",
    `
    <a href="#trending" class="block ${CARD}">
      <div class="relative aspect-square overflow-hidden">
        <img src="${escapeHTML(category.image)}" alt="${escapeHTML(category.name)}" class="h-full w-full scale-125 object-cover blur-sm">
        <img src="${escapeHTML(category.icon)}" alt="" class="absolute inset-0 m-auto h-2/5 w-2/5">
      </div>

      <h3 class="px-5 py-4 text-lg font-semibold">${escapeHTML(category.name)}</h3>
    </a>
    `,
  );
}

/* ========================================
   Render NFTs
======================================== */

function renderNFT(nft, creator) {
  const container = getElement("nftList");
  if (!container) return;

  const creatorName = creator?.name || "Unknown Creator";
  const creatorImage = creator?.image || "";

  const price = nft.price || {};
  const highestBid = nft.highest_bid || {};

  container.insertAdjacentHTML(
    "beforeend",
    `
    <article class="${CARD}">
      <img src="${escapeHTML(nft.image)}" alt="${escapeHTML(nft.name)}" class="aspect-[9/8] w-full object-cover">

      <div class="p-5">
        <h3 class="text-xl font-semibold">${escapeHTML(nft.name)}</h3>

        <p class="mt-1 flex items-center gap-2 text-sm">
          <img src="${escapeHTML(creatorImage)}" alt="" class="h-6 w-6 rounded-full object-cover">
          ${escapeHTML(creatorName)}
        </p>

        <div class="mt-5 flex justify-between font-mono text-sm">
          <p>
            <span class="block text-gray-400">Price</span>
            ${escapeHTML(price.amount)} ${escapeHTML(price.currency)}
          </p>

          <p class="text-right">
            <span class="block text-gray-400">Highest Bid</span>
            ${escapeHTML(highestBid.amount)} ${escapeHTML(highestBid.currency)}
          </p>
        </div>
      </div>
    </article>
    `,
  );
}

/* ========================================
   Fetch Data From JSON
======================================== */

async function fetchData() {
  const collectionsList = getElement("collectionsList");
  const creatorsList = getElement("creatorsList");
  const categoriesList = getElement("categoriesList");
  const nftList = getElement("nftList");

  const containers = [collectionsList, creatorsList, categoriesList, nftList];

  // صفحه‌ی ثبت‌نام این بخش‌ها را ندارد
  if (containers.every((container) => !container)) return;

  if (containers.some((container) => !container)) {
    console.error(
      "HTML Error: Check collectionsList, creatorsList, categoriesList and nftList IDs.",
    );
    return;
  }

  try {
    const response = await fetch("./assets/data/data.json");

    if (!response.ok) {
      throw new Error(`Could not load JSON file. HTTP Status: ${response.status}`);
    }

    const data = await response.json();

    if (
      !Array.isArray(data.collections) ||
      !Array.isArray(data.creators) ||
      !Array.isArray(data.categories) ||
      !Array.isArray(data.nfts)
    ) {
      throw new Error("JSON structure is incorrect.");
    }

    const { collections, creators, categories, nfts } = data;

    // کارت‌های دستی HTML را پاک می‌کند تا دوبار نیایند
    containers.forEach((container) => container.replaceChildren());

    collections.forEach((collection) => {
      const creator = getCreatorById(creators, collection.creator_id);
      renderCollection(collection, creator);
    });

    creators.forEach((creator, index) => {
      renderCreator(creator, index);
    });

    categories.forEach((category) => {
      renderCategory(category);
    });

    nfts.forEach((nft) => {
      const creator = getCreatorById(creators, nft.creator_id);
      renderNFT(nft, creator);
    });
  } catch (error) {
    console.error("Failed to load NFT data:", error);

    const errorMessage = `
      <p class="col-span-full py-5 text-center text-red-400">
        Failed to load data. Check the JSON file path and format.
      </p>
    `;

    containers.forEach((container) => {
      container.innerHTML = errorMessage;
    });
  }
}

/* ========================================
   Countdown Timer
======================================== */

function setupCountdown() {
  const hoursElement = getElement("h");
  const minutesElement = getElement("m");
  const secondsElement = getElement("s");

  if (!hoursElement || !minutesElement || !secondsElement) return;

  let remainingTime = 59 * 3600 + 59 * 60 + 59;

  const pad = (number) => String(number).padStart(2, "0");

  function tick() {
    hoursElement.textContent = pad(Math.floor(remainingTime / 3600));
    minutesElement.textContent = pad(Math.floor((remainingTime % 3600) / 60));
    secondsElement.textContent = pad(remainingTime % 60);

    if (remainingTime > 0) {
      remainingTime--;
    } else {
      clearInterval(timer);
    }
  }

  tick();
  const timer = setInterval(tick, 1000);
}

/* ========================================
   Subscribe Forms
======================================== */

function setupSubscribeForms() {
  document.querySelectorAll(".subscribe").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const input = form.querySelector('input[type="email"]');
      const message = form.querySelector(".msg");

      if (!input || !message) return;

      const email = input.value.trim();

      if (!email || !input.checkValidity()) {
        message.textContent = "Please enter a valid email.";
        message.className = "msg mt-2 h-5 text-sm text-red-400";
        return;
      }

      message.textContent = "Thanks for subscribing!";
      message.className = "msg mt-2 h-5 text-sm text-green-400";
      form.reset();
    });
  });
}

/* ========================================
   Wallet Buttons
======================================== */

function setupWalletButtons() {
  document.querySelectorAll(".wallet").forEach((button) => {
    button.addEventListener("click", () => {
      alert("Connect Wallet feature is a demo.");
    });
  });
}

/* ========================================
   Sign Up Buttons (فقط دکمه‌هایی که button هستند)
======================================== */

function setupSignupButtons() {
  document.querySelectorAll("button.signup").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = "user.html";
    });
  });
}

/* ========================================
   Create Account Form
======================================== */

async function setupSignupForm() {
  const form = getElement("signupForm");
  if (!form) return;

  const message = getElement("formMsg");

  const setMessage = (text, type) => {
    if (!message) return;
    message.textContent = text;
    message.className =
      "min-h-[1.25rem] text-sm " +
      (type === "error" ? "text-red-400" : type === "success" ? "text-green-400" : "");
  };

  // کاربران اولیه از users.json
  let initialUsers = [];

  try {
    const response = await fetch("./assets/data/users.json");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data.users)) {
      throw new Error("Users array not found in users.json");
    }

    initialUsers = data.users;
  } catch (error) {
    console.error("Could not load users.json:", error);
    setMessage("Could not load users. Please try again.", "error");
    return;
  }

  const fields = ["username", "email", "password", "confirm"];

  function validate(values) {
    const errors = {};

    if (values.username.length < 3) {
      errors.username = "Username must be at least 3 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = "Please enter a valid email.";
    }

    if (values.password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }

    if (values.confirm !== values.password) {
      errors.confirm = "Passwords do not match.";
    }

    return errors;
  }

  const errorOf = (name) =>
    form.elements[name]?.closest("div")?.querySelector(".error");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const values = {};
    fields.forEach((name) => {
      const input = form.elements[name];
      values[name] = input ? input.value.trim() : "";
    });

    setMessage("", "");

    const errors = validate(values);

    fields.forEach((name) => {
      const el = errorOf(name);
      if (el) el.textContent = errors[name] || "";
    });

    if (Object.keys(errors).length > 0) return;

    // کاربران ثبت‌نام‌شده از localStorage
    let savedUsers = [];

    try {
      savedUsers = JSON.parse(localStorage.getItem("users") || "[]");
      if (!Array.isArray(savedUsers)) savedUsers = [];
    } catch {
      savedUsers = [];
    }

    const allUsers = [...initialUsers, ...savedUsers];

    if (
      allUsers.some(
        (user) => user.username.toLowerCase() === values.username.toLowerCase(),
      )
    ) {
      setMessage("This username is already registered.", "error");
      return;
    }

    if (
      allUsers.some(
        (user) => user.email.toLowerCase() === values.email.toLowerCase(),
      )
    ) {
      setMessage("This email is already registered.", "error");
      return;
    }

    const newUser = {
      id: Math.max(0, ...allUsers.map((user) => Number(user.id) || 0)) + 1,
      username: values.username,
      email: values.email,
      password: values.password,
    };

    savedUsers.push(newUser);

    try {
      localStorage.setItem("users", JSON.stringify(savedUsers));
    } catch (error) {
      console.error("Could not save user:", error);
      setMessage("Could not save your account.", "error");
      return;
    }

    setMessage("Account created successfully!", "success");
    form.reset();
  });
}

/* ========================================
   Back To Top
======================================== */

function setupBackToTop() {
  const button = document.querySelector(".scrollToTop");
  if (!button) return;

  window.addEventListener("scroll", () => {
    button.classList.toggle("hidden", window.scrollY < 300);
  });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ========================================
   Initialize Website
======================================== */

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupCountdown();
  setupSubscribeForms();
  setupWalletButtons();
  setupSignupButtons();
  setupSignupForm();
  setupBackToTop();

  fetchData();
});
