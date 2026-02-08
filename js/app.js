/* ===============================
   MASTER ACTIVITY CONFIG
================================ */

const ACTIVITY_CONFIG = {

  Spiritual: {
    Bhajans: {
      subTypes: ["Samithi","Bhajan Mandali","Devotees Home","Public Place","Temple","School"],
      nameRequiredFor: ["Bhajan Mandali","Devotees Home","Public Place","Temple","School"]
    },

    "Nagar Sankeerthan": {
      subTypes: ["Samithi","Bhajan Mandali","Devotees Home","Temple","Public Area"],
      nameRequiredFor: ["Bhajan Mandali","Devotees Home","Temple","Public Area"]
    },

    "Study Circles": {
      subTypes: ["In Person","Online"]
    },

    "Vedam Chanting": {
      subTypes: ["During Bhajan","Before Special Programme","On Pradosham Days"],
      nameRequiredFor: ["Before Special Programme"]
    },

    "Sri Sathya Sai Pancharatna Kirtans": {},

    "Samarpan Talks": {
      subTypes: ["Online","Offline"]
    },

    "Thiruvilakku Pooja": {},

    "Chanting": {
      checkboxes: [
        "Sri Sathya Sai Sahasranamam",
        "Vishnu Sahasranamam",
        "Lalitha Sahasranamam"
      ]
    },

    "Visit to Gosala": {},

    "Personal Sadhanas": {
      checkboxes: [
        "Omkaram",
        "Suprabhatam",
        "Jyothi Meditation",
        "Likhita Japam",
        "Ceiling on Desires"
      ]
    },

    "Bhajan Workshop": {},
    "Sanathana Sarathi": {}
  },

  Education: {
    "Balvikas Classes": {
      subTypes: ["Samithi","Rural Area","School"],
      nameRequiredFor: ["Rural Area","School"]
    },

    "Balvikas Gurus Training": {
      checkboxes: ["Group I","Group II","Group III"]
    },

    "Parenting Programmes": {},
    "Mother Easwaramma Day": {},
    "Disaster Management Training": {},
    "Prasanthi Service": { subTypes: ["Group III"] },
    "Spiritual Tours": {},
    "Grama Seva": {}
  },

  Service: {
    "Prasanthi Service": {},

    "Narayana Seva": {
      subTypes: ["Daily","Weekly","Monthly","Special"]
    },

    "Distribution of Amrutha Kalasam": {},

    "Medical Camps": {
      subTypes: ["General","Special"]
    },

    "Regular Eye Camps": {},
    "Dental Camps": {},
    "Veterinary Camps": {},
    "Blood Grouping Camps": {},
    "Blood Donation Camps": {},

    "Sri Sathya Sai Vidya Jyoti": {},

    "Buttermilk Distribution": {},

    "Skill Development Programmes": {
      subTypes: ["Tailoring","Computer Training","Electrical","Plumbing","Carpentry","Other"],
      nameRequiredFor: ["Other"]
    },

    "Liquid Love": {},
    "PS Service": {},
    "Disaster Management Training": {},

    "Grama Seva - Service": {},

    "Visits": {
      subTypes: ["Old Age Home","Hospital","Leprosy Centre","Orphanage"]
    },

    "Divyangjan Seva": {},
    "Sri Sathya Sai Rehabilitation Programme": {},
    "Prema Tharu": {}
  }
};

/* ===============================
   ELEMENTS
================================ */

const wing = document.getElementById("wing");
const activity = document.getElementById("activity");
const subTypeDiv = document.getElementById("subTypeDiv");
const subType = document.getElementById("subType");
const subTypeLabel = document.getElementById("subTypeLabel");
const nameDiv = document.getElementById("nameDiv");
const nameInput = document.getElementById("nameInput");
const nameLabel = document.getElementById("nameLabel");
const checkDiv = document.getElementById("checkDiv");
const checkOptions = document.getElementById("checkOptions");
const checkLabel = document.getElementById("checkLabel");

const dateInput = document.getElementById("date");
const men = document.getElementById("men");
const mahilas = document.getElementById("mahilas");
const balvikasChildren = document.getElementById("balvikasChildren");
const total = document.getElementById("total");
const form = document.getElementById("activityForm");
const list = document.getElementById("activityList");

let activities = JSON.parse(localStorage.getItem("activities")) || [];

/* ===============================
   HELPERS
================================ */

function updateTotal() {
  total.value =
    (+men.value || 0) +
    (+mahilas.value || 0) +
    (+balvikasChildren.value || 0);
}

men.oninput = mahilas.oninput = balvikasChildren.oninput = updateTotal;

function getPeriod(dateStr) {
  const m = new Date(dateStr).getMonth() + 1;
  return (m >= 4 && m <= 9) ? "H1" : "H2";
}

/* ===============================
   UI LOGIC
================================ */

wing.onchange = () => {
  activity.innerHTML = `<option value="">--Select Activity--</option>`;
  Object.keys(ACTIVITY_CONFIG[wing.value] || {}).forEach(a => {
    activity.innerHTML += `<option value="${a}">${a}</option>`;
  });
};

activity.onchange = () => {
  subTypeDiv.style.display = "none";
  nameDiv.style.display = "none";
  checkDiv.style.display = "none";
  nameInput.value = "";
  checkOptions.innerHTML = "";

  const cfg = ACTIVITY_CONFIG[wing.value][activity.value];

  if (cfg?.subTypes) {
    subTypeDiv.style.display = "block";
    subTypeLabel.textContent = "Sub Type";
    subType.innerHTML =
      `<option value="">--Select--</option>` +
      cfg.subTypes.map(s => `<option value="${s}">${s}</option>`).join("");
  }

  if (cfg?.checkboxes) {
    checkDiv.style.display = "block";
    checkLabel.textContent = "Select Options";
    cfg.checkboxes.forEach(c => {
      checkOptions.innerHTML +=
        `<label><input type="checkbox" value="${c}"> ${c}</label><br>`;
    });
  }
};

subType.onchange = () => {
  const cfg = ACTIVITY_CONFIG[wing.value][activity.value];
  if (cfg?.nameRequiredFor?.includes(subType.value)) {
    nameDiv.style.display = "block";
    nameLabel.textContent = "Place / Name";
  } else {
    nameDiv.style.display = "none";
    nameInput.value = "";
  }
};

/* ===============================
   SAVE
================================ */

form.onsubmit = e => {
  e.preventDefault();

  const cfg = ACTIVITY_CONFIG[wing.value][activity.value];

  const selectedChecks =
    [...checkOptions.querySelectorAll("input:checked")].map(c => c.value);

  // VALIDATION
  if (cfg?.subTypes && !subType.value) {
    alert("Please select sub type");
    return;
  }

  if (cfg?.checkboxes && selectedChecks.length === 0) {
    alert("Please select at least one option");
    return;
  }

  if (cfg?.nameRequiredFor?.includes(subType.value) && !nameInput.value.trim()) {
    alert("Please enter place / name");
    return;
  }

  const finalSubType =
    cfg?.checkboxes
      ? selectedChecks.join(", ")
      : (cfg?.subTypes ? subType.value : null);

  const entry = {
    date: dateInput.value,
    samithi: localStorage.getItem("samithi"),
    convenor: localStorage.getItem("convenor"),
    wing: wing.value,
    activity: activity.value,

    subType: finalSubType,
    placeName: nameInput.value ? nameInput.value.trim().toLowerCase() : "",

    men: +men.value,
    mahilas: +mahilas.value,
    balvikasChildren: +balvikasChildren.value,
    total: +total.value,

    period: getPeriod(dateInput.value)
  };

  activities.push(entry);
  localStorage.setItem("activities", JSON.stringify(activities));

  list.innerHTML +=
    `<li>${entry.date} | ${entry.activity} | ${entry.total}</li>`;

  form.reset();
  total.value = "";
};

/* ===============================
   LOAD LIST
================================ */

activities
  .filter(a => a.samithi === localStorage.getItem("samithi"))
  .forEach(a => {
    list.innerHTML +=
      `<li>${a.date} | ${a.activity} | ${a.total}</li>`;
  });
