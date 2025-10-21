const API_BASE = "http://127.0.0.1:8000/api/auth/";

function isLoggedIn() {
  return !!localStorage.getItem("access");
}

function logout() {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  window.location.href = "public.html";
}

function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = "private.html";
  }
}

function redirectIfNotLoggedIn() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}
