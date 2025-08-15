function register() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirmPassword").value;

  if (!name || !email || !password || !confirm) return alert("Fill all fields");
  if (password !== confirm) return alert("Passwords don't match");

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.email === email)) return alert("User already exists");

  users.push({ name, email, password, appliedJobs: [] });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registered Successfully!");
  window.location.href = "index.html";
}

function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email);

  if (!user) return alert("User not found. Please register first.");
  if (user.password !== password) return alert("Incorrect password");

  localStorage.setItem("loggedInUser", email);
  window.location.href = "dashboard.html";
}

function confirmLogout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
  }
}

const allJobs = [
  { id: 1, title: "Frontend Developer", company: "Tech Corp", location: "Remote" },
  { id: 2, title: "Backend Developer", company: "DataSys", location: "Bangalore" },
  { id: 3, title: "UI/UX Designer", company: "Creative Minds", location: "Hyderabad" },
  { id: 4, title: "Data Analyst", company: "Insight Inc", location: "Delhi" }
];

function loadDashboard() {
  const email = localStorage.getItem("loggedInUser");
  if (!email) return window.location.href = "index.html";

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email);

  document.getElementById("userName").innerText = user.name;
  showAllJobs();
}

function showAllJobs() {
  renderJobs("all");
}

function showAppliedJobs() {
  renderJobs("applied");
}

function renderJobs(filterType) {
  const email = localStorage.getItem("loggedInUser");
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email);
  const appliedJobIds = user.appliedJobs || [];

  const jobList = document.getElementById("jobList");
  jobList.innerHTML = "";

  let filteredJobs = allJobs;

  if (filterType === "applied") {
    filteredJobs = allJobs.filter(job => appliedJobIds.includes(job.id));
    if (filteredJobs.length === 0) {
      jobList.innerHTML = "<p class='text-muted'>You haven't applied for any jobs yet.</p>";
      return;
    }
  }

  filteredJobs.forEach(job => {
    const isApplied = appliedJobIds.includes(job.id);
    jobList.innerHTML += `
      <div class="col-md-6">
        <div class="job-card bg-light p-3 mb-3 rounded">
          <h5>${job.title}</h5>
          <p><strong>${job.company}</strong> - ${job.location}</p>
          ${isApplied
            ? '<span class="badge bg-success">Applied</span>'
            : `<button class="btn btn-primary btn-sm" onclick="applyJob(${job.id})">Apply</button>`}
        </div>
      </div>`;
  });
}

function applyJob(jobId) {
  const email = localStorage.getItem("loggedInUser");
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const userIndex = users.findIndex(u => u.email === email);

  if (userIndex === -1) return;

  if (!users[userIndex].appliedJobs.includes(jobId)) {
    users[userIndex].appliedJobs.push(jobId);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Job Applied!");
  } else {
    alert("You have already applied to this job.");
  }

  const activeTab = document.querySelector('.nav-link.active');
  if (activeTab && activeTab.textContent.includes("Applied")) {
    showAppliedJobs();
  } else {
    showAllJobs();
  }
}

if (window.location.pathname.includes("dashboard")) {
  window.onload = loadDashboard;
}