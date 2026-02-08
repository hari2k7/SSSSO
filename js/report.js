console.log("✅ report.js loaded");

let activities = JSON.parse(localStorage.getItem("activities")) || [];
let lastReportHTML = "";

/* ===============================
   INIT FILTERS
================================ */

const samithiFilter = document.getElementById("samithiFilter");

[...new Set(activities.map(a => a.samithi))].forEach(s => {
  const opt = document.createElement("option");
  opt.value = s;
  opt.textContent = s;
  samithiFilter.appendChild(opt);
});

/* ===============================
   GENERATE REPORT
================================ */

function generateReport() {
  const period = document.getElementById("periodFilter").value;
  const samithi = samithiFilter.value;

  let filtered = [...activities];

  // Period filter
  if (period === "H1") filtered = filtered.filter(a => a.period === "H1");
  if (period === "H2") filtered = filtered.filter(a => a.period === "H2");

  // Annual = Apr–Mar → include both H1 + H2
  if (period === "ANNUAL") {
    filtered = filtered.filter(a => a.period === "H1" || a.period === "H2");
  }

  // Samithi filter
  if (samithi !== "ALL") {
    filtered = filtered.filter(a => a.samithi === samithi);
  }

  if (filtered.length === 0) {
    document.getElementById("reportOutput").innerHTML =
      "<p>No data for selected filters</p>";
    return;
  }

  renderSummary(filtered);
  renderTable(filtered);
}

/* ===============================
   SUMMARY
================================ */

function renderSummary(data) {
  let men = 0, mahilas = 0, balvikas = 0, total = 0;
  const wingSummary = {};

  data.forEach(a => {
    men += a.men || 0;
    mahilas += a.mahilas || 0;
    balvikas += a.balvikasChildren || 0;
    total += a.total || 0;

    if (!wingSummary[a.wing]) {
      wingSummary[a.wing] = { count: 0, total: 0 };
    }
    wingSummary[a.wing].count++;
    wingSummary[a.wing].total += a.total || 0;
  });

  let html = `
    <h3>Summary</h3>
    <p><b>Total Activities:</b> ${data.length}</p>
    <p><b>Total Attendance:</b> ${total}</p>
    <p><b>Men:</b> ${men} |
       <b>Mahilas:</b> ${mahilas} |
       <b>Balvikas Children:</b> ${balvikas}</p>

    <h4>Wing-wise Summary</h4>
    <ul>
  `;

  for (let w in wingSummary) {
    html += `<li>${w}: ${wingSummary[w].count} activities,
             Attendance ${wingSummary[w].total}</li>`;
  }

  html += "</ul>";

  document.getElementById("summaryBlock").innerHTML = html;
}

/* ===============================
   TABLE
================================ */

function renderTable(data) {
  let html = `
    <h3>Detailed Report</h3>
    <table border="1" cellpadding="5" cellspacing="0">
      <tr>
        <th>Date</th>
        <th>Samithi</th>
        <th>Convenor</th>
        <th>Wing</th>
        <th>Activity</th>
        <th>Sub Type</th>
        <th>Place / Name</th>
        <th>Men</th>
        <th>Mahilas</th>
        <th>Balvikas Children</th>
        <th>Total</th>
        <th>Period</th>
      </tr>
  `;

  data.forEach(a => {
    html += `
      <tr>
        <td>${a.date}</td>
        <td>${a.samithi}</td>
        <td>${a.convenor}</td>
        <td>${a.wing}</td>
        <td>${a.activity}</td>
        <td>${a.subType || ""}</td>
        <td>${a.placeName || ""}</td>
        <td>${a.men || 0}</td>
        <td>${a.mahilas || 0}</td>
        <td>${a.balvikasChildren || 0}</td>
        <td>${a.total || 0}</td>
        <td>${a.period}</td>
      </tr>
    `;
  });

  html += "</table>";

  document.getElementById("reportOutput").innerHTML = html;
  lastReportHTML = html;
}

/* ===============================
   PDF
================================ */

function downloadPDF() {
  if (!lastReportHTML) {
    alert("Generate report first");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("l", "pt", "a4");

  doc.html(lastReportHTML, {
    x: 20,
    y: 20,
    callback: () => doc.save("District_Report.pdf")
  });
}

/* ===============================
   EXCEL
================================ */

function downloadExcel() {
  if (activities.length === 0) {
    alert("No data");
    return;
  }

  const ws = XLSX.utils.json_to_sheet(activities);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Report");
  XLSX.writeFile(wb, "District_Report.xlsx");
}
