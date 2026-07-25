/* ==========================================================
   CareerFlow AI
   utils.js
   Shared Utility Functions
========================================================== */

/* ==========================================
   Element Selector
========================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);

/* ==========================================
   Date Formatting
========================================== */

function formatDate(dateString) {
  if (!dateString) return "-";

  const options = {
    day: "numeric",

    month: "short",

    year: "numeric",
  };

  return new Date(dateString).toLocaleDateString("en-IN", options);
}

/* ==========================================
   Days Remaining
========================================== */

function getDaysRemaining(deadline) {
  if (!deadline) return "-";

  const today = new Date();

  const end = new Date(deadline);

  today.setHours(0, 0, 0, 0);

  end.setHours(0, 0, 0, 0);

  const difference = end - today;

  return Math.ceil(difference / (1000 * 60 * 60 * 24));
}

/* ==========================================
   Badge Color
========================================== */

function getStatusClass(status) {
  switch (status) {
    case "Applied":
      return "status-applied";

    case "OA":
      return "status-oa";

    case "Interview":
      return "status-interview";

    case "Offer":
      return "status-offer";

    case "Rejected":
      return "status-rejected";

    default:
      return "";
  }
}

/* ==========================================
   Progress Percentage
========================================== */

function calculateProgress(stats) {
  if (stats.total === 0) return 0;

  return Math.round(((stats.interview + stats.offer) / stats.total) * 100);
}

/* ==========================================
   Update Sidebar Progress
========================================== */

function updateSidebarProgress() {
  const stats = StorageManager.getStats();

  const progress = calculateProgress(stats);

  const bar = $("#sidebarProgress");

  const text = $("#sidebarProgressText");

  if (bar) {
    bar.style.width = progress + "%";
  }

  if (text) {
    text.textContent = progress + "%";
  }
}

/* ==========================================
   Notification
========================================== */

function showToast(message) {
  let toast = $("#toast");

  if (!toast) {
    toast = document.createElement("div");

    toast.id = "toast";

    toast.style.position = "fixed";

    toast.style.bottom = "30px";

    toast.style.right = "30px";

    toast.style.background = "#2563eb";

    toast.style.color = "#fff";

    toast.style.padding = "14px 22px";

    toast.style.borderRadius = "12px";

    toast.style.boxShadow = "0 15px 30px rgba(0,0,0,.15)";

    toast.style.zIndex = "9999";

    toast.style.opacity = "0";

    toast.style.transition = ".3s";

    document.body.appendChild(toast);
  }

  toast.textContent = message;

  toast.style.opacity = "1";

  setTimeout(() => {
    toast.style.opacity = "0";
  }, 2500);
}

/* ==========================================
   Confirm Delete
========================================== */

function confirmDelete() {
  return confirm("Are you sure you want to delete this application?");
}

/* ==========================================
   Currency Formatter
========================================== */

function formatPackage(value) {
  if (!value || value == 0) return "-";

  return value + " LPA";
}

/* ==========================================
   Empty State
========================================== */

function toggleEmptyState() {
  const empty = $("#emptyState");

  const grid = $("#applicationGrid");

  if (!empty || !grid) return;

  const total = StorageManager.getApplications().length;

  if (total === 0) {
    empty.classList.remove("hidden");

    grid.classList.add("hidden");
  } else {
    empty.classList.add("hidden");

    grid.classList.remove("hidden");
  }
}

/* ==========================================
   Debounce
========================================== */

function debounce(callback, delay = 300) {
  let timer;

  return (...args) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

/* ==========================================
   Generate Company Initials
========================================== */

function getCompanyInitials(company) {
  return company

    .split(" ")

    .map((word) => word[0])

    .join("")

    .substring(0, 2)

    .toUpperCase();
}

/* ==========================================
   DOM Ready
========================================== */

document.addEventListener(
  "DOMContentLoaded",

  () => {
    updateSidebarProgress();
  },
);
