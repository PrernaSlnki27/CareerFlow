/* ==========================================================
   CareerFlow AI
   storage.js
   Handles LocalStorage CRUD Operations
========================================================== */

const StorageManager = (() => {
  const STORAGE_KEY = "careerflow_ai_database";

  /* ==========================================
       Create Database
    ========================================== */

  function initialize() {
    if (localStorage.getItem(STORAGE_KEY)) return;

    const database = {
      applications: [
        {
          id: generateId(),
          company: "Google",
          role: "Software Engineer Intern",
          location: "Bangalore",
          package: 45,
          applicationDate: "2026-07-10",
          deadline: "2026-08-05",
          status: "Applied",
          jobLink: "https://careers.google.com",
          notes: "Resume submitted",
        },

        {
          id: generateId(),
          company: "Microsoft",
          role: "SDE Intern",
          location: "Hyderabad",
          package: 42,
          applicationDate: "2026-07-08",
          deadline: "2026-08-01",
          status: "Interview",
          jobLink: "https://careers.microsoft.com",
          notes: "Technical interview scheduled",
        },

        {
          id: generateId(),
          company: "Amazon",
          role: "Software Development Engineer",
          location: "Bangalore",
          package: 32,
          applicationDate: "2026-07-02",
          deadline: "2026-07-28",
          status: "OA",
          jobLink: "https://amazon.jobs",
          notes: "Complete OA this weekend",
        },
      ],
    };

    saveDatabase(database);
  }

  /* ==========================================
       Utilities
    ========================================== */

  function generateId() {
    return "APP_" + Date.now() + "_" + Math.floor(Math.random() * 100000);
  }

  function getDatabase() {
    const db = localStorage.getItem(STORAGE_KEY);

    return db ? JSON.parse(db) : { applications: [] };
  }

  function saveDatabase(database) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
  }

  /* ==========================================
       Read Operations
    ========================================== */

  function getApplications() {
    return getDatabase().applications;
  }

  function getApplicationById(id) {
    return getApplications().find((app) => app.id === id);
  }

  /* ==========================================
       Create
    ========================================== */

  function addApplication(application) {
    const database = getDatabase();

    const newApplication = {
      id: generateId(),

      company: application.company || "",

      role: application.role || "",

      location: application.location || "",

      package: Number(application.package) || 0,

      applicationDate:
        application.applicationDate || new Date().toISOString().split("T")[0],

      deadline: application.deadline || "",

      status: application.status || "Applied",

      jobLink: application.jobLink || "",

      notes: application.notes || "",
    };

    database.applications.unshift(newApplication);

    saveDatabase(database);

    return newApplication;
  }

  /* ==========================================
       Update
    ========================================== */
  function updateApplication(id, updatedData) {
    const database = getDatabase();

    const index = database.applications.findIndex((app) => app.id === id);

    if (index === -1) return false;

    database.applications[index] = {
      ...database.applications[index],

      ...updatedData,

      package: Number(
        updatedData.package ?? database.applications[index].package,
      ),
    };

    saveDatabase(database);

    return true;
  }

  /* ==========================================
       Delete
    ========================================== */

  function deleteApplication(id) {
    const database = getDatabase();

    database.applications = database.applications.filter(
      (app) => app.id !== id,
    );

    saveDatabase(database);
  }

  /* ==========================================
       Statistics
    ========================================== */

  function getStats() {
    const applications = getApplications();

    return {
      total: applications.length,

      applied: applications.filter((app) => app.status === "Applied").length,

      oa: applications.filter((app) => app.status === "OA").length,

      interview: applications.filter((app) => app.status === "Interview")
        .length,

      offer: applications.filter((app) => app.status === "Offer").length,

      rejected: applications.filter((app) => app.status === "Rejected").length,
    };
  }

  /* ==========================================
       Dashboard Helpers
    ========================================== */

  function getRecentApplications(limit = 5) {
    return [...getApplications()]
      .sort((a, b) => new Date(b.applicationDate) - new Date(a.applicationDate))
      .slice(0, limit);
  }

  function getUpcomingDeadlines(limit = 5) {
    const today = new Date();

    return getApplications()
      .filter((app) => {
        if (!app.deadline) return false;

        return new Date(app.deadline) >= today;
      })

      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))

      .slice(0, limit);
  }

  /* ==========================================
       Analytics Helpers
    ========================================== */

  function getHighestPackage() {
    const applications = getApplications();

    if (!applications.length) return 0;

    return Math.max(...applications.map((app) => Number(app.package) || 0));
  }

  function getAveragePackage() {
    const applications = getApplications();

    if (!applications.length) return 0;

    const total = applications.reduce(
      (sum, app) => sum + (Number(app.package) || 0),

      0,
    );

    return (total / applications.length).toFixed(1);
  }

  function getSuccessRate() {
    const stats = getStats();

    if (stats.total === 0) return 0;

    return Math.round((stats.offer / stats.total) * 100);
  }

  /* ==========================================
       Reset Database
    ========================================== */

  function clearAllApplications() {
    saveDatabase({
      applications: [],
    });
  }

  /* ==========================================
       Initialize Database
    ========================================== */

  initialize();

  /* ==========================================
       Public API
    ========================================== */

  /* ==========================================
   Analytics Helpers
========================================== */

  function getStatusDistribution() {
    const stats = getStats();

    return {
      labels: ["Applied", "OA", "Interview", "Offer", "Rejected"],

      data: [
        stats.applied,

        stats.oa,

        stats.interview,

        stats.offer,

        stats.rejected,
      ],
    };
  }

  function getMonthlyData() {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",

      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const values = new Array(12).fill(0);

    getApplications().forEach((app) => {
      if (!app.applicationDate) return;

      const month = new Date(app.applicationDate).getMonth();

      values[month]++;
    });

    return {
      labels: months,

      data: values,
    };
  }

  function getCompanyDistribution() {
    const companies = {};

    getApplications().forEach((app) => {
      companies[app.company] = (companies[app.company] || 0) + 1;
    });

    return companies;
  }

  function getMostAppliedCompany() {
    const companies = getCompanyDistribution();

    let company = "-";

    let highest = 0;

    for (const key in companies) {
      if (companies[key] > highest) {
        highest = companies[key];

        company = key;
      }
    }

    return company;
  }

  function getMostAppliedRole() {
    const roles = {};

    getApplications().forEach((app) => {
      roles[app.role] = (roles[app.role] || 0) + 1;
    });

    let role = "-";

    let highest = 0;

    for (const key in roles) {
      if (roles[key] > highest) {
        highest = roles[key];

        role = key;
      }
    }

    return role;
  }
  /* ==========================================
   Weekly Activity
========================================== */

function getWeeklyActivity() {

    const applications = getApplications();

    const now = Date.now();

    const sevenDays = 7 * 24 * 60 * 60 * 1000;

    const weeklyApplications = applications.filter(app => {

        if (!app.applicationDate) return false;

        const applicationTime = new Date(app.applicationDate).getTime();

        return (now - applicationTime) <= sevenDays &&
               applicationTime <= now;

    });

    return {

        applications: weeklyApplications.length,

        interviews: weeklyApplications.filter(
            app => app.status === "Interview"
        ).length,

        offers: weeklyApplications.filter(
            app => app.status === "Offer"
        ).length

    };

}
  return {
    getApplications,

    getWeeklyActivity,

    getApplicationById,

    addApplication,

    updateApplication,

    deleteApplication,

    getStats,

    getRecentApplications,

    getUpcomingDeadlines,

    getHighestPackage,

    getAveragePackage,

    getSuccessRate,

    getStatusDistribution,

    getMonthlyData,

    getCompanyDistribution,

    getMostAppliedCompany,

    getMostAppliedRole,

    clearAllApplications,
  };
})();

window.StorageManager = StorageManager;
