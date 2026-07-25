/* ==========================================================
   CareerFlow AI
   applications.js
========================================================== */

let editingId = null;

let filteredApplications = [];

/* ==========================================
   DOM Elements
========================================== */

const applicationGrid = $("#applicationGrid");

const applicationForm = $("#applicationForm");

const applicationModal = $("#applicationModal");

const openModalBtn = $("#openModal");

const closeModalBtn = $("#closeModal");

const cancelBtn = $("#cancelBtn");

const floatingAdd = $("#floatingAdd");

const emptyAddButton = $("#emptyAddButton");

const searchInput = $("#searchInput");

const statusFilter = $("#statusFilter");

const sortApplications = $("#sortApplications");

/* ==========================================
   Render Statistics
========================================== */

function renderStatistics() {
  const stats = StorageManager.getStats();

  $("#totalApplications").textContent = stats.total;

  $("#oaCount").textContent = stats.oa;

  $("#interviewCount").textContent = stats.interview;

  $("#offerCount").textContent = stats.offer;

  updateSidebarProgress();
}

/* ==========================================
   Create Application Card
========================================== */

function createApplicationCard(application) {
  const days = getDaysRemaining(application.deadline);

  return `

    <div class="application-card">

        <div class="card-header">

            <div class="company">

                <div class="company-icon">

                    ${getCompanyInitials(application.company)}

                </div>

                <div>

                    <h3>${application.company}</h3>

                    <span>${application.role}</span>

                </div>

            </div>

            <span class="${getStatusClass(application.status)}">

                ${application.status}

            </span>

        </div>

        <div class="card-details">

            <div>

                <strong>Location</strong>

                <p>${application.location || "-"}</p>

            </div>

            <div>

                <strong>Package</strong>

                <p>${formatPackage(application.package)}</p>

            </div>

            <div>

                <strong>Applied</strong>

                <p>${formatDate(application.applicationDate)}</p>

            </div>

            <div>

                <strong>Deadline</strong>

                <p>${formatDate(application.deadline)}</p>

            </div>

        </div>

        <div class="card-footer">

            <div>

                <small>

                    ${days >= 0 ? days + " days remaining" : "Deadline Passed"}

                </small>

            </div>

            <div class="card-actions">

                <button
                    class="icon-btn edit-btn"
                    data-id="${application.id}"
                >

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="icon-btn delete-btn"
                    data-id="${application.id}"
                >

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        </div>

    </div>

    `;
}

/* ==========================================
   Render Applications
========================================== */

function renderApplications(list = null) {
  const applications = list || StorageManager.getApplications();

  filteredApplications = applications;

  applicationGrid.innerHTML = "";

  applications.forEach((application) => {
    applicationGrid.innerHTML += createApplicationCard(application);
  });

  toggleEmptyState();

  renderStatistics();

  attachCardEvents();
}

/* ==========================================
   Search + Filter + Sort
========================================== */

function applyFilters() {
  let applications = [...StorageManager.getApplications()];

  const keyword = searchInput.value

    .trim()

    .toLowerCase();

  const status = statusFilter.value;

  const sort = sortApplications.value;

  if (keyword) {
    applications = applications.filter(
      (app) =>
        app.company

          .toLowerCase()

          .includes(keyword) ||
        app.role

          .toLowerCase()

          .includes(keyword),
    );
  }

  if (status !== "All") {
    applications = applications.filter((app) => app.status === status);
  }

  switch (sort) {
    case "company":
      applications.sort((a, b) => a.company.localeCompare(b.company));

      break;

    case "deadline":
      applications.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

      break;

    case "package":
      applications.sort((a, b) => b.package - a.package);

      break;

    default:
      applications.sort(
        (a, b) => new Date(b.applicationDate) - new Date(a.applicationDate),
      );
  }

  renderApplications(applications);
}
/* ==========================================
   Modal Functions
========================================== */

function openModal() {
  applicationModal.classList.remove("hidden");
}

function closeModal() {
  applicationModal.classList.add("hidden");

  applicationForm.reset();

  editingId = null;
}

/* ==========================================
   Edit Application
========================================== */

function editApplication(id) {
  const application = StorageManager.getApplicationById(id);

  if (!application) return;

  editingId = id;

  $("#company").value = application.company;
  $("#role").value = application.role;
  $("#location").value = application.location;
  $("#package").value = application.package;
  $("#applicationDate").value = application.applicationDate;
  $("#deadline").value = application.deadline;
  $("#status").value = application.status;
  $("#jobLink").value = application.jobLink;
  $("#notes").value = application.notes;

  applicationModal.classList.remove("hidden");
}

/* ==========================================
   Delete Application
========================================== */

function deleteApplication(id) {
  if (!confirmDelete()) return;

  StorageManager.deleteApplication(id);

  renderApplications();

  showToast("Application deleted.");
}

/* ==========================================
   Attach Card Events
========================================== */

function attachCardEvents() {
  document.querySelectorAll(".edit-btn").forEach((button) => {
    button.addEventListener("click", () => {
      editApplication(button.dataset.id);
    });
  });

  document.querySelectorAll(".delete-btn").forEach((button) => {
    button.addEventListener("click", () => {
      deleteApplication(button.dataset.id);
    });
  });
}

/* ==========================================
   Save Form
========================================== */

applicationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const application = {
    company: $("#company").value.trim(),

    role: $("#role").value.trim(),

    location: $("#location").value.trim(),

    package: $("#package").value,

    applicationDate: $("#applicationDate").value,

    deadline: $("#deadline").value,

    status: $("#status").value,

    jobLink: $("#jobLink").value.trim(),

    notes: $("#notes").value.trim(),
  };

  if (!application.company || !application.role) {
    showToast("Company and Role are required.");

    return;
  }

  if (editingId) {
    StorageManager.updateApplication(
      editingId,

      application,
    );

    showToast("Application updated successfully.");
  } else {
    StorageManager.addApplication(application);

    showToast("Application added successfully.");
  }

  closeModal();

  renderApplications();
});

/* ==========================================
   Button Events
========================================== */

openModalBtn.addEventListener(
  "click",

  openModal,
);

floatingAdd.addEventListener(
  "click",

  openModal,
);

if (emptyAddButton) {
  emptyAddButton.addEventListener(
    "click",

    openModal,
  );
}

closeModalBtn.addEventListener(
  "click",

  closeModal,
);

cancelBtn.addEventListener(
  "click",

  closeModal,
);

/* ==========================================
   Close Modal Outside
========================================== */

window.addEventListener("click", function (event) {
  if (event.target === applicationModal) {
    closeModal();
  }
});

/* ==========================================
   Search / Filter / Sort
========================================== */

searchInput.addEventListener(
  "input",

  debounce(applyFilters),
);

statusFilter.addEventListener(
  "change",

  applyFilters,
);

sortApplications.addEventListener(
  "change",

  applyFilters,
);

/* ==========================================
   Initial Load
========================================== */

document.addEventListener(
  "DOMContentLoaded",

  () => {
    renderApplications();
  },
);
