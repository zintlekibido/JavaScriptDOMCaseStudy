//sidebar expansion (false = 50px, true = 250px)
let isNavExpanded = false;

//placeholder credentials replaced with specified values
const VALID_USERNAME = "ADMIN";
const VALID_PASSWORD = "strongpassword123";

//DOM elements
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");
const errorMessage = document.getElementById("error-message");
const sidebar = document.getElementById("sidebar");
const toggleButton = document.getElementById("toggle-button");
const sidebarItems = document.querySelectorAll(".sidebar-item");

function startPage() {
  //hide error message on page load
  if (errorMessage) {
    errorMessage.style.display = "none";
  }
}
//first closed sidebar width (50px)
if (sidebar) {
  sidebar.style.width = "50px";
  sidebar.style.transition = "width 0.3s ease";
}
if (toggleButton) {
  toggleButton.style.transform = "rotate(0deg)";
  toggleButton.style.transition = "transform 0.3s ease";
}
//hide sidebar items on page load
setSidebarItemsOpacity(0); 
//update sidebar items opacity based on sidebar state, disable pointer events when hidden
function setSidebarItemsOpacity(targetOpacity) {
  sidebarItems.forEach(item => {
    item.style.transition = "opacity 0.3s ease";
    item.style.opacity = String(targetOpacity);
    item.style.pointerEvents = targetOpacity === 0 ? "none" : "auto";
  });
}

//toggle sidebar between expanded and collapsed states, rotate toggle button by 90deg when expanded, reset to 0deg when collapsed
function toggleSidebar() {
  if (!sidebar) return;

  isNavExpanded = !isNavExpanded;

  if (isNavExpanded) {
    sidebar.style.width = "275px";
    if (toggleButton) {
      toggleButton.style.transform = "rotate(90deg)";
    }
    setSidebarItemsOpacity(1);
  } else {
    sidebar.style.width = "50px";
    if (toggleButton) {
      toggleButton.style.transform = "rotate(0deg)";
    }
    setSidebarItemsOpacity(0);
  }
}
//validating login credentials, if valid redirect to dashboard.html, if invalid display error message
function validateLogin(event) {
  event.preventDefault();
  // prevent form submission
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    window.location.href = "dashboard.html";
  } else {
    if (errorMessage) {
      errorMessage.style.display = "block";
    }
  }
}
//hide error message when user clicks try again button
function hideErrorMessage() {
  if (errorMessage) {
    errorMessage.style.display = "none";
  }
}
if (passwordInput) {
  passwordInput.value = ""; // clear password input on page load
  passwordInput.focus(); // set focus to password input on page load
}
//prevent form submission on pressing Enter key in password input field
if (passwordInput) {
  passwordInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      event.preventDefault();
    }
  });
}
//run startPage setup when the DOM content is fully loaded
document.addEventListener("DOMContentLoaded", startPage);