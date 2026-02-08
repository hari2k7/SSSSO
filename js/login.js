// =============================
// SAMITHI CONVENOR USERS
// =============================
const samithiUsers = {
  ganapathy: { samithi: "Ganapathy", convenor: "Durai Sairam", password: "ganapathy123" },
  kovaipudur: { samithi: "Kovaipudur", convenor: "Balasubramaniam Sairam", password: "kovaipudur123" },
  kuniyamuthur: { samithi: "Kuniyamuthur", convenor: "B. Ravishankar Sairam", password: "kuniyamuthur123" },
  kuppanaickenpalayam: { samithi: "Kuppanaicken Palayam", convenor: "Mahendran Sairam", password: "kuppanaickenpalayam123" },
  machampalayam: { samithi: "Machampalayam", convenor: "Palanisamy Sairam", password: "machampalayam123" },
  ondipudur: { samithi: "Ondipudur", convenor: "Sukumar Sairam", password: "ondipudur123" },
  peelamedu: { samithi: "Peelamedu", convenor: "Gopalakrishnan Sairam", password: "peelamedu123" },
  podanur: { samithi: "Podanur", convenor: "Kasiviswanathan Sairam", password: "podanur123" },
  racecourse: { samithi: "racecourse", convenor: "Shankar Sairam", password: "racecourse123" },
  ravathur: { samithi: "Ravathur", convenor: "Palanisamy Sairam", password: "ravathur123" },
  ramanathapuram: { samithi: "Ramanathapuram", convenor: "Sundararajan Sairam", password: "ramanathapuram123" },
  rspuram: { samithi: "RS Puram", convenor: "Sai Karthick S M Sairam", password: "rspuram123" },
  saibabacolony: { samithi: "Saibaba Colony", convenor: "Venkatramani Sairam", password: "saibabacolony123" },
  samichettipalayam: { samithi: "Samichettipalayam", convenor: "Raveendran Sairam", password: "samichettipalayam123" },
  singanallur: { samithi: "Singanallur", convenor: "R Raja Sairam", password: "singanallur123" },
  sivanandacolony: { samithi: "Sivananda Colony", convenor: "N. Siva Subramanyam Sairam", password: "sivanandacolony123" },
  sriramnagar: { samithi: "Sriram Nagar", convenor: "Rajesh Sairam", password: "sriramnagar123" },
  vadavalli: { samithi: "Vadavalli", convenor: "Sivakumar Sairam", password: "vadavalli123" },
  sulur: { samithi: "Sulur", convenor: "Mahendran Sairam", password: "sulur123" },
  pollachi: { samithi: "Pollachi", convenor: "Sathyanarayanan Sairam", password: "pollachi123" },
  kotturmalayandipattinam: { samithi: "Kottur Malayandi Pattinam", convenor: "Rajasekhar Sairam", password: "kotturmalayandipattinam123" },
  valparai: { samithi: "Valparai", convenor: "Shanmugavel Sairam", password: "valparai123" },
  annapooranipettai: { samithi: "Annapoorani Pettai, Mettupalayam", convenor: "Vasudevan Sairam", password: "annapooranipettai123" },
  cooperativecolony: { samithi: "Co Operative Colony, Mettupalayam", convenor: "G. Subash Sairam", password: "cooperativecolony123" },
  veerapandipirivu: { samithi: "Veerapandi Pirivu", convenor: "Sundaramoorthy Sairam", password: "veerapandipirivu123" }
};

// =============================
// DISTRICT USER
// =============================
const districtUser = {
  username: "district",
  password: "district123"
};

// =============================
// LOGIN HANDLER (SAFE)
// =============================
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password").value.trim();

  // District login
  if (username === districtUser.username && password === districtUser.password) {
    localStorage.setItem("role", "DISTRICT");
    window.location.href = "report.html";
    return;
  }

  // Samithi login
  if (samithiUsers[username] && samithiUsers[username].password === password) {
    localStorage.setItem("role", "SAMITHI");
    localStorage.setItem("samithi", samithiUsers[username].samithi);
    localStorage.setItem("convenor", samithiUsers[username].convenor);
    window.location.href = "dashboard.html";
    return;
  }

  alert("Invalid username or password");
});
