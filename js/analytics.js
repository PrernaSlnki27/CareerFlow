/* ==========================================================
   CareerFlow AI
   analytics.js
========================================================== */

let monthlyChart;
let statusChart;
let companyChart;
let timelineChart;
let funnelChart;

/* ==========================================
   Dashboard Cards
========================================== */

function renderAnalyticsCards() {
  const stats = StorageManager.getStats();

  $("#analyticsApplications").textContent = stats.total;

  $("#analyticsInterviews").textContent = stats.interview;

  $("#analyticsOffers").textContent = stats.offer;

  $("#analyticsSuccess").textContent = StorageManager.getSuccessRate() + "%";

  $("#highestPackage").textContent = formatPackage(
    StorageManager.getHighestPackage(),
  );

  $("#averagePackage").textContent =
    StorageManager.getAveragePackage() + " LPA";

  $("#bestCompany").textContent = StorageManager.getMostAppliedCompany();

  $("#bestRole").textContent = StorageManager.getMostAppliedRole();

  updateSidebarProgress();
}

/* ==========================================
   Destroy Existing Charts
========================================== */

function destroyCharts() {
  if (monthlyChart) monthlyChart.destroy();

  if (statusChart) statusChart.destroy();

  if (companyChart) companyChart.destroy();

  if (timelineChart) timelineChart.destroy();

  if (funnelChart) funnelChart.destroy();
}

/* ==========================================
   Monthly Applications Chart
========================================== */

function createMonthlyChart() {
  const data = StorageManager.getMonthlyData();

  const ctx = $("#applicationsChart");

  if (!ctx) return;

  monthlyChart = new Chart(ctx, {
    type: "bar",

    data: {
      labels: data.labels,

      datasets: [
        {
          label: "Applications",

          data: data.data,

          borderWidth: 1,

          borderRadius: 10,
        },
      ],
    },

    options: {
      responsive: true,

      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false,
        },
      },
    },
  });
}

/* ==========================================
   Status Distribution
========================================== */

function createStatusChart() {
  const result = StorageManager.getStatusDistribution();

  const ctx = $("#statusChart");

  if (!ctx) return;

  statusChart = new Chart(ctx, {
    type: "doughnut",

    data: {
      labels: result.labels,

      datasets: [
        {
          data: result.data,
        },
      ],
    },

    options: {
      responsive: true,

      maintainAspectRatio: false,
    },
  });
}

/* ==========================================
   Company Distribution
========================================== */

function createCompanyChart() {
  const companies = StorageManager.getCompanyDistribution();

  const ctx = $("#companyChart");

  if (!ctx) return;

  companyChart = new Chart(ctx, {
    type: "pie",

    data: {
      labels: Object.keys(companies),

      datasets: [
        {
          data: Object.values(companies),
        },
      ],
    },

    options: {
      responsive: true,

      maintainAspectRatio: false,
    },
  });
}

/* ==========================================
   Timeline Chart
========================================== */

function createTimelineChart() {
  const data = StorageManager.getMonthlyData();

  const ctx = $("#timelineChart");

  if (!ctx) return;

  timelineChart = new Chart(ctx, {
    type: "line",

    data: {
      labels: data.labels,

      datasets: [
        {
          label: "Applications",

          data: data.data,

          tension: 0.35,

          fill: false,
        },
      ],
    },

    options: {
      responsive: true,

      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false,
        },
      },

      scales: {
        y: {
          beginAtZero: true,

          ticks: {
            precision: 0,
          },
        },
      },
    },
  });
}

/* ==========================================
   Interview Funnel
========================================== */

function createFunnelChart() {
  const stats = StorageManager.getStats();

  const ctx = $("#funnelChart");

  if (!ctx) return;

  funnelChart = new Chart(ctx, {
    type: "bar",

    data: {
      labels: ["Applied", "OA", "Interview", "Offer"],

      datasets: [
        {
          label: "Count",

          data: [stats.applied, stats.oa, stats.interview, stats.offer],

          borderRadius: 8,
        },
      ],
    },

    options: {
      indexAxis: "y",

      responsive: true,

      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false,
        },
      },

      scales: {
        x: {
          beginAtZero: true,

          ticks: {
            precision: 0,
          },
        },
      },
    },
  });
}

/* ==========================================
   Activity Timeline
========================================== */

function renderActivityTimeline() {
  const container = $("#activityTimeline");

  if (!container) return;

  const applications = StorageManager.getRecentApplications(8);

  if (applications.length === 0) {
    container.innerHTML = `

            <div class="timeline-item">

                <div class="timeline-dot"></div>

                <div>

                    <h4>No Activity</h4>

                    <p>Start applying to companies.</p>

                </div>

            </div>

        `;

    return;
  }

  container.innerHTML = "";

  applications.forEach((app) => {
    container.innerHTML += `

            <div class="timeline-item">

                <div class="timeline-dot"></div>

                <div>

                    <h4>${app.company}</h4>

                    <p>

                        ${app.role}

                        •

                        ${app.status}

                    </p>

                    <small>

                        ${formatDate(app.applicationDate)}

                    </small>

                </div>

            </div>

        `;
  });
}

/* ==========================================
   Initialize Analytics
========================================== */

function initializeAnalytics() {
  destroyCharts();

  renderAnalyticsCards();

  createMonthlyChart();

  createStatusChart();

  createCompanyChart();

  createTimelineChart();

  createFunnelChart();

  renderActivityTimeline();
}

/* ==========================================
   Auto Refresh
========================================== */

window.addEventListener(
  "storage",

  initializeAnalytics,
);

/* ==========================================
   Initial Load
========================================== */

document.addEventListener(
  "DOMContentLoaded",

  () => {
    initializeAnalytics();
  },
);
