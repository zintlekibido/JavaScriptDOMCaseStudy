//sidebar expansion (false = 50px, true = 250px)
// Track sidebar state (false = 50px closed, true = 272px open)
let isNavExpanded = false;

// Exercise credentials (replace if your brief specifies different ones)
const VALID_USERNAME = "ADMIN";
const VALID_PASSWORD = "strongpassword123";

// DOM elements matched to index.html, login.html, and style.css
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");
const errorModal = document.querySelector(".modal");

const sidebar = document.querySelector(".nav-sidebar");
const toggleButton = document.querySelector(".btn-toggle-nav");
const sidebarItems = document.querySelectorAll(
  ".nav-sidebar ul li a, .nav-sidebar ul li span"
);

/**
 * Smoothly fade sidebar links/labels and toggle pointer events.
 * @param {number} targetOpacity - 0 when collapsed, 1 when expanded
 */
function setSidebarItemsOpacity(targetOpacity) {
  sidebarItems.forEach((item) => {
    item.style.transition = "opacity 0.3s ease";
    item.style.opacity = String(targetOpacity);
    item.style.pointerEvents = targetOpacity === 0 ? "none" : "auto";
  });
}

/**
 * Set initial states once the DOM is ready.
 */
function startPage() {
  if (errorModal) {
    errorModal.style.display = "none";
  }

  if (sidebar) {
    sidebar.classList.remove("is-open");
    sidebar.style.width = "50px";
    sidebar.style.transition = "width 0.3s ease-in-out";
  }

  if (toggleButton) {
    toggleButton.style.transform = "rotate(0deg)";
    toggleButton.style.transition = "transform 0.3s ease";
  }

  setSidebarItemsOpacity(0);

  if (passwordInput) {
    passwordInput.value = "";
    passwordInput.focus();
  }
}

/**
 * Toggle .nav-sidebar between 50px and 272px, rotate .btn-toggle-nav by 90deg,
 * and toggle .is-open so .nav-sidebar ul fades in/out.
 */
function toggleNav() {
  if (!sidebar) return;

  isNavExpanded = !isNavExpanded;

  if (isNavExpanded) {
    sidebar.classList.add("is-open");
    sidebar.style.width = "272px";
    if (toggleButton) {
      toggleButton.style.transform = "rotate(90deg)";
    }
    setSidebarItemsOpacity(1);
  } else {
    sidebar.classList.remove("is-open");
    sidebar.style.width = "50px";
    if (toggleButton) {
      toggleButton.style.transform = "rotate(0deg)";
    }
    setSidebarItemsOpacity(0);
  }
}

/**
 * Validate login credentials; redirect to index.html on match,
 * or display .modal on failure.
 * @param {Event} [event]
 */
function validateLogin(event) {
  if (event) {
    event.preventDefault();
  }

  if (!usernameInput || !passwordInput) return;

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    window.location.href = "index.html";
  } else if (errorModal) {
    errorModal.style.display = "block";
  }
}

/**
 * Hide .modal when the user clicks TRY AGAIN.
 */
function dismissModal() {
  if (errorModal) {
    errorModal.style.display = "none";
  }
  if (passwordInput) {
    passwordInput.value = "";
    passwordInput.focus();
  }
}

if (loginForm) {
  loginForm.addEventListener("submit", validateLogin);
}

document.addEventListener("DOMContentLoaded", startPage);
