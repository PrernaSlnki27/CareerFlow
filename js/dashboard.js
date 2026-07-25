/* ==========================================================
   CareerFlow AI
   dashboard.js
========================================================== */

/* ==========================================
   Render Dashboard Statistics
========================================== */

function renderDashboardStats() {
  const stats = StorageManager.getStats();

  const total = document.getElementById("totalApplications");
  const oa = document.getElementById("oaCount");
  const interview = document.getElementById("interviewCount");
  const offer = document.getElementById("offerCount");

  if (total) total.textContent = stats.total;
  if (oa) oa.textContent = stats.oa;
  if (interview) interview.textContent = stats.interview;
  if (offer) offer.textContent = stats.offer;

  updateSidebarProgress();
}

/* ==========================================
   Recent Applications
========================================== */

function renderRecentApplications() {
  const container = document.getElementById("recentApplications");

  if (!container) return;

  const applications = StorageManager.getRecentApplications(5);

  if (applications.length === 0) {
    container.innerHTML = `

            <div class="empty-card">

                <i class="fa-solid fa-folder-open"></i>

                <p>No applications found.</p>

            </div>

        `;

    return;
  }

  container.innerHTML = "";

  applications.forEach((app) => {
    container.innerHTML += `

            <div class="recent-item">

                <div class="recent-left">

                    <div class="company-icon">

                        ${getCompanyInitials(app.company)}

                    </div>

                    <div>

                        <h4>${app.company}</h4>

                        <p>${app.role}</p>

                    </div>

                </div>

                <span class="${getStatusClass(app.status)}">

                    ${app.status}

                </span>

            </div>

        `;
  });
}

/* ==========================================
   Upcoming Deadlines
========================================== */

function renderDeadlines() {
  const container = document.getElementById("upcomingDeadlines");

  if (!container) return;

  const deadlines = StorageManager.getUpcomingDeadlines(5);

  if (deadlines.length === 0) {
    container.innerHTML = `

            <div class="empty-card">

                <i class="fa-solid fa-calendar"></i>

                <p>No upcoming deadlines.</p>

            </div>

        `;

    return;
  }

  container.innerHTML = "";

  deadlines.forEach((app) => {
    container.innerHTML += `

            <div class="deadline-item">

                <div>

                    <h4>${app.company}</h4>

                    <small>${formatDate(app.deadline)}</small>

                </div>

                <strong>

                    ${getDaysRemaining(app.deadline)} Days

                </strong>

            </div>

        `;
  });
}

/* ==========================================
   Dashboard Progress
========================================== */

function renderProgressCard() {
  const percentage = calculateProgress(StorageManager.getStats());

  // Hero Card
  const overallProgress = document.getElementById("overallProgress");

  if (overallProgress) {
    overallProgress.textContent = percentage + "%";
  }

  const overallProgressBar = document.getElementById("overallProgressBar");

  if (overallProgressBar) {
    overallProgressBar.style.width = percentage + "%";
  }

  // Sidebar
  const sidebarProgress = document.getElementById("sidebarProgress");

  if (sidebarProgress) {
    sidebarProgress.style.width = percentage + "%";
  }

  const sidebarProgressText = document.getElementById("sidebarProgressText");

  if (sidebarProgressText) {
    sidebarProgressText.textContent = percentage + "%";
  }
}
/* ==========================================
   Highest Package
========================================== */

function renderHighestPackage() {
  const element = document.getElementById("highestPackage");

  if (!element) return;

  element.textContent = formatPackage(StorageManager.getHighestPackage());
}

/* ==========================================
   Average Package
========================================== */

function renderAveragePackage() {
  const element = document.getElementById("averagePackage");

  if (!element) return;

  element.textContent = StorageManager.getAveragePackage() + " LPA";
}

/* ==========================================
   Welcome Greeting
========================================== */

function renderGreeting() {
  const greeting = document.getElementById("greeting");

  if (!greeting) return;

  const hour = new Date().getHours();

  let text = "Good Evening";

  if (hour < 12) text = "Good Morning";
  else if (hour < 17) text = "Good Afternoon";

  greeting.textContent = text;
}

/* ==========================================
   Weekly Activity
========================================== */

function renderWeeklyActivity() {
  const weekly = StorageManager.getWeeklyActivity();

  $("#weeklyApplications").textContent = weekly.applications;

  $("#weeklyInterviews").textContent = weekly.interviews;

  $("#weeklyOffers").textContent = weekly.offers;
}

/* ==========================================
   Upcoming Interviews
========================================== */

/* ==========================================
   Upcoming Interviews
========================================== */

function renderUpcomingInterviews() {
  const container = document.getElementById("upcomingInterviews");

  if (!container) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const interviews = StorageManager.getApplications()

    .filter((app) => {
      return app.status === "Interview" && app.deadline;
    })

    .filter((app) => {
      const interviewDate = new Date(app.deadline);

      interviewDate.setHours(0, 0, 0, 0);

      return interviewDate >= today;
    })

    .sort((a, b) => {
      return new Date(a.deadline) - new Date(b.deadline);
    });

  if (interviews.length === 0) {
    container.innerHTML = `

            <div class="empty-mini">

                <i class="fa-solid fa-calendar-days"></i>

                <p>No upcoming interviews.</p>

            </div>

        `;

    return;
  }

  container.innerHTML = "";

  interviews.forEach((app) => {
    container.innerHTML += `

            <div class="interview-item">

                <div class="interview-info">

                    <h4>${app.company}</h4>

                    <p>${app.role}</p>

                </div>

                <div class="interview-date">

                    ${formatDate(app.deadline)}

                </div>

            </div>

        `;
  });
}

function comingSoon(feature) {
    alert(`${feature} is coming soon! 🚀`);
}

/* ==========================================
   Dashboard Initialization
========================================== */

function initializeDashboard() {
  renderGreeting();

  renderDashboardStats();

  renderRecentApplications();

  renderDeadlines();

  renderProgressCard();

  renderHighestPackage();

  renderAveragePackage();

  renderWeeklyActivity();

  renderUpcomingInterviews();
}

/* ==========================================
   Auto Refresh
========================================== */

window.addEventListener(
  "storage",

  initializeDashboard,
);

document.addEventListener(
  "DOMContentLoaded",

  initializeDashboard,
);
