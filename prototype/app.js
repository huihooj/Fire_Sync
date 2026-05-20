const incidentTypes = ["Structure Fire", "Bushfire", "Vehicle Accident", "Medical Assist", "Other"];
const fireClasses = ["A", "B", "C", "D", "E", "F"];
const roles = ["Driver", "Pump Operator", "First Responder", "Search and Rescue", "Scene Command", "Exterior Support", "Electrician"];

const state = {
  currentUser: null,
  selectedIncidentId: "INC-26-03",
  selectedVolunteerId: null,
  gps: null,
  users: [
    { userId: "U-001", displayName: "Andy Volunteer", email: "andy@firesync.demo", role: "Volunteer", linkedVolunteerId: "V-001" },
    { userId: "U-002", displayName: "Phil Captain", email: "phil@firesync.demo", role: "Captain", linkedVolunteerId: "V-005" }
  ],
  volunteers: [
    { volunteerId: "V-001", name: "Andy Nguyen", skills: "First Responder; Exterior Support", availability: "Available" },
    { volunteerId: "V-002", name: "Jordan Smith", skills: "Driver / Pump Operator", availability: "Available" },
    { volunteerId: "V-003", name: "Nathan Mercer", skills: "Search and Rescue", availability: "Available" },
    { volunteerId: "V-004", name: "Carlos Bowman", skills: "Electrician", availability: "Available" },
    { volunteerId: "V-005", name: "Phil Walker", skills: "Scene Command", availability: "Available" },
    { volunteerId: "V-006", name: "Elena Rodriguez", skills: "Exterior Support", availability: "Unavailable" }
  ],
  equipment: [
    { equipmentId: "E-001", name: "Engine 2", type: "Vehicle", serviceStatus: "InService", assignedIncidentId: "" },
    { equipmentId: "E-002", name: "Rescue 1", type: "Vehicle", serviceStatus: "InService", assignedIncidentId: "" },
    { equipmentId: "E-003", name: "Pump Kit A", type: "Pump", serviceStatus: "InService", assignedIncidentId: "" },
    { equipmentId: "E-004", name: "Thermal Camera", type: "Tool", serviceStatus: "OutOfService", assignedIncidentId: "" },
    { equipmentId: "E-005", name: "Radio Pack 4", type: "Radio", serviceStatus: "InService", assignedIncidentId: "INC-26-03" }
  ],
  incidents: [
    { incidentId: "INC-26-03", type: "Structure Fire", fireClass: "A", locationText: "123 Maple St, Industrial Park", description: "Smoke visible from rear loading bay.", status: "Active", createdAt: "2026-05-20T14:02:00", gpsLat: -33.8688, gpsLng: 151.2093 },
    { incidentId: "INC-26-02", type: "Medical Assist", fireClass: "A", locationText: "45 Oak Ave, Unit 2B", description: "Resident requires assistance.", status: "Closed", createdAt: "2026-05-20T12:45:00", gpsLat: -33.87, gpsLng: 151.21 }
  ],
  assignments: [
    { assignmentId: "ASG-001", incidentId: "INC-26-03", volunteerId: "V-002", assignedRole: "Driver", responseStatus: "Accepted", equipmentId: "E-001", assignedAt: "2026-05-20T14:05:00" },
    { assignmentId: "ASG-002", incidentId: "INC-26-03", volunteerId: "V-003", assignedRole: "Search and Rescue", responseStatus: "Pending", equipmentId: "E-005", assignedAt: "2026-05-20T14:06:00" },
    { assignmentId: "ASG-003", incidentId: "INC-26-03", volunteerId: "V-001", assignedRole: "First Responder", responseStatus: "Pending", equipmentId: "", assignedAt: "2026-05-20T14:07:00" }
  ]
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function showScreen(id) {
  $$(".screen").forEach((screen) => screen.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
  render();
}

function setMessage(selector, text, success = false) {
  const el = $(selector);
  if (!el) return;
  el.textContent = text || "";
  el.classList.toggle("success", Boolean(success));
}

function currentVolunteer() {
  if (!state.currentUser) return state.volunteers[0];
  return state.volunteers.find((v) => v.volunteerId === state.currentUser.linkedVolunteerId) || state.volunteers[0];
}

function selectedIncident() {
  return state.incidents.find((i) => i.incidentId === state.selectedIncidentId) || state.incidents[0];
}

function tagClass(value) {
  if (["Accepted", "Available", "Active", "InService"].includes(value)) return "success";
  if (["Pending", "Resolving", "Open"].includes(value)) return "warn";
  if (["Declined", "Unavailable", "OutOfService"].includes(value)) return "muted";
  return "";
}

function formatTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function fillSelect(id, values, placeholder) {
  const el = $(id);
  if (!el) return;
  el.innerHTML = "";
  if (placeholder) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = placeholder;
    el.appendChild(opt);
  }
  values.forEach((value) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = value;
    el.appendChild(opt);
  });
}

function renderIncidents() {
  const activeIncidents = state.incidents.filter((incident) => incident.status !== "Closed");
  const memberList = $("#member-incidents");
  const captainList = $("#captain-incidents");
  const html = activeIncidents.map((incident) => {
    const responding = state.assignments.filter((a) => a.incidentId === incident.incidentId && a.responseStatus === "Accepted").length;
    return `
      <article class="incident-card">
        <div class="item-head"><span>${incident.incidentId}</span><span class="tag ${tagClass(incident.status)}">${incident.status}</span></div>
        <div class="item-body">
          <h3>${incident.locationText || "GPS incident"}</h3>
          <p>${incident.type} - Class ${incident.fireClass}</p>
          <p>${formatTime(incident.createdAt)} (${responding} responding)</p>
        </div>
        <div class="item-actions">
          <button class="ghost" data-detail="${incident.incidentId}">View Details</button>
          <button class="primary" data-assign="${incident.incidentId}">Assign Units</button>
        </div>
      </article>`;
  }).join("");

  if (memberList) {
    memberList.innerHTML = activeIncidents.map((incident) => `
      <article class="incident-card">
        <div class="item-head"><span>${incident.incidentId}</span><span class="tag ${tagClass(incident.status)}">${incident.status}</span></div>
        <div class="item-body">
          <h3>${incident.locationText || "GPS incident"}</h3>
          <p>${incident.type}</p>
          <p>${formatTime(incident.createdAt)}</p>
        </div>
        <div class="item-actions"><button class="primary" data-screen="screen-assignments">Respond</button></div>
      </article>`).join("");
  }
  if (captainList) captainList.innerHTML = html;
}

function renderSummary() {
  const available = state.volunteers.filter((v) => v.availability === "Available").length;
  const unavailable = state.volunteers.filter((v) => v.availability === "Unavailable").length;
  const responding = state.assignments.filter((a) => a.responseStatus === "Accepted").length;
  $("#count-available").textContent = available;
  $("#count-unavailable").textContent = unavailable;
  $("#count-responding").textContent = responding;
}

function renderAssignments() {
  const volunteer = currentVolunteer();
  const list = $("#assignment-list");
  if (!list) return;
  const rows = state.assignments.filter((a) => a.volunteerId === volunteer.volunteerId);
  list.innerHTML = rows.length ? rows.map((assignment) => {
    const incident = state.incidents.find((i) => i.incidentId === assignment.incidentId);
    return `
      <article class="assignment-card">
        <div class="item-head"><span>${assignment.assignmentId}</span><span class="tag ${tagClass(assignment.responseStatus)}">${assignment.responseStatus}</span></div>
        <div class="item-body">
          <h3>${assignment.assignedRole}</h3>
          <p>${incident ? incident.locationText : assignment.incidentId}</p>
          <p>${incident ? incident.type : ""}</p>
        </div>
        <div class="item-actions">
          <button class="ghost" data-decline="${assignment.assignmentId}">Decline</button>
          <button class="primary" data-accept="${assignment.assignmentId}">Accept</button>
        </div>
      </article>`;
  }).join("") : `<section class="card"><p>No assignments yet.</p></section>`;
}

function renderIncidentDetail() {
  const incident = selectedIncident();
  const info = $("#incident-info");
  const roster = $("#roster-list");
  if (!info || !roster) return;
  const rows = state.assignments.filter((a) => a.incidentId === incident.incidentId);
  info.innerHTML = `
    <dt>Incident ID</dt><dd>${incident.incidentId}</dd>
    <dt>Status</dt><dd>${incident.status}</dd>
    <dt>Location</dt><dd>${incident.locationText || `${incident.gpsLat}, ${incident.gpsLng}`}</dd>
    <dt>Arrived</dt><dd>${rows.filter((a) => a.responseStatus === "Accepted").length}/${rows.length}</dd>`;
  roster.innerHTML = rows.map((assignment) => {
    const volunteer = state.volunteers.find((v) => v.volunteerId === assignment.volunteerId);
    return `
      <article class="person-card">
        <div class="item-head"><span>${volunteer ? volunteer.name : assignment.volunteerId}</span><span class="tag ${tagClass(assignment.responseStatus)}">${assignment.responseStatus}</span></div>
        <div class="item-body"><h3>${assignment.assignedRole}</h3><p>${assignment.equipmentId || "No equipment assigned"}</p></div>
      </article>`;
  }).join("");
}

function renderAssignable() {
  const list = $("#assignable-list");
  if (!list) return;
  const query = ($("#volunteer-search").value || "").toLowerCase();
  const rows = state.volunteers.filter((v) => v.availability === "Available" && (v.name.toLowerCase().includes(query) || v.skills.toLowerCase().includes(query)));
  $("#available-tab").textContent = `${state.volunteers.filter((v) => v.availability === "Available").length} Available`;
  $("#responding-tab").textContent = `${state.assignments.filter((a) => a.responseStatus === "Accepted").length} Responding`;
  $("#unavailable-tab").textContent = `${state.volunteers.filter((v) => v.availability === "Unavailable").length} Unavailable`;
  list.innerHTML = rows.map((volunteer) => `
    <button class="person-card ${state.selectedVolunteerId === volunteer.volunteerId ? "selected" : ""}" data-volunteer="${volunteer.volunteerId}">
      <div class="item-head"><span>${volunteer.name}</span><span class="tag success">Available</span></div>
      <div class="item-body"><h3>${volunteer.skills}</h3><p>${state.selectedVolunteerId === volunteer.volunteerId ? "Selected" : "Select"}</p></div>
    </button>`).join("");
}

function renderEquipment() {
  const select = $("#equipment-select");
  if (select) {
    const availableEquipment = state.equipment.filter((e) => e.serviceStatus === "InService" && !e.assignedIncidentId);
    select.innerHTML = `<option value="">No equipment</option>` + availableEquipment.map((e) => `<option value="${e.equipmentId}">${e.name}</option>`).join("");
  }

  const list = $("#equipment-list");
  if (!list) return;
  list.innerHTML = state.equipment.map((item) => `
    <article class="equipment-card">
      <div class="item-head"><span>${item.equipmentId}</span><span class="tag ${tagClass(item.serviceStatus)}">${item.serviceStatus}</span></div>
      <div class="item-body">
        <h3>${item.name}</h3>
        <p>${item.type}${item.assignedIncidentId ? ` - assigned to ${item.assignedIncidentId}` : ""}</p>
      </div>
      <div class="item-actions">
        <button class="ghost" data-equipment-status="${item.equipmentId}" data-status="OutOfService">Out of service</button>
        <button class="primary" data-equipment-status="${item.equipmentId}" data-status="InService">In service</button>
      </div>
    </article>`).join("");
}

function renderProfile() {
  const user = state.currentUser;
  $("#profile-name").textContent = user ? user.displayName : "Demo user";
  $("#profile-role").textContent = user ? user.role : "Volunteer";
}

function render() {
  const volunteer = currentVolunteer();
  $("#volunteer-status").textContent = `Status: ${volunteer.availability}`;
  renderIncidents();
  renderSummary();
  renderAssignments();
  renderIncidentDetail();
  renderAssignable();
  renderEquipment();
  renderProfile();
}

function bootstrapForm() {
  fillSelect("#incident-type", incidentTypes, "Select incident type");
  fillSelect("#fire-class", fireClasses, "Select fire class");
  fillSelect("#assigned-role", roles, "Select role");
}

function openIncidentForm() {
  const now = new Date();
  $("#incident-id").value = `INC-${now.getFullYear().toString().slice(2)}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}-${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;
  $("#incident-date").value = now.toLocaleDateString();
  $("#incident-time").value = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  $("#incident-type").value = "";
  $("#fire-class").value = "";
  $("#location-text").value = "";
  $("#incident-description").value = "";
  state.gps = null;
  $("#gps-readout").textContent = "GPS not captured yet.";
  setMessage("#incident-message", "");
  showScreen("screen-incident-report");
}

function useGps() {
  const fallback = () => {
    state.gps = { lat: -33.8688, lng: 151.2093 };
    $("#gps-readout").textContent = `GPS captured: ${state.gps.lat.toFixed(4)}, ${state.gps.lng.toFixed(4)} (demo fallback)`;
  };
  if (!navigator.geolocation) {
    fallback();
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => {
      state.gps = { lat: position.coords.latitude, lng: position.coords.longitude };
      $("#gps-readout").textContent = `GPS captured: ${state.gps.lat.toFixed(4)}, ${state.gps.lng.toFixed(4)}`;
    },
    fallback,
    { timeout: 2500, enableHighAccuracy: true }
  );
}

function createIncident() {
  const type = $("#incident-type").value;
  const fireClass = $("#fire-class").value;
  const description = $("#incident-description").value.trim();
  const locationText = $("#location-text").value.trim();
  if (!type || !fireClass || !description || (!state.gps && !locationText)) {
    setMessage("#incident-message", "Complete incident type, fire class, description, and GPS or manual location.");
    return;
  }
  state.incidents.unshift({
    incidentId: $("#incident-id").value,
    type,
    fireClass,
    locationText,
    description,
    status: "Open",
    createdAt: new Date().toISOString(),
    gpsLat: state.gps ? state.gps.lat : "",
    gpsLng: state.gps ? state.gps.lng : ""
  });
  setMessage("#incident-message", "Incident submitted.", true);
  showScreen("screen-volunteer-home");
}

function deployAssignment() {
  const volunteerId = state.selectedVolunteerId;
  const role = $("#assigned-role").value;
  const equipmentId = $("#equipment-select").value;
  if (!volunteerId || !role) {
    setMessage("#deploy-message", "Select an available volunteer and role before deploying.");
    return;
  }
  const equipment = state.equipment.find((e) => e.equipmentId === equipmentId);
  if (equipment && equipment.serviceStatus !== "InService") {
    setMessage("#deploy-message", "Out-of-service equipment cannot be assigned.");
    return;
  }
  const assignmentId = `ASG-${Date.now().toString().slice(-6)}`;
  state.assignments.push({
    assignmentId,
    incidentId: state.selectedIncidentId,
    volunteerId,
    assignedRole: role,
    responseStatus: "Pending",
    equipmentId,
    assignedAt: new Date().toISOString()
  });
  if (equipment) equipment.assignedIncidentId = state.selectedIncidentId;
  setMessage("#deploy-message", "Assignment sent with Pending response status.", true);
  render();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button, [data-screen], [data-detail], [data-assign], [data-volunteer], [data-accept], [data-decline], [data-equipment-status]");
  if (!target) return;

  if (target.dataset.screen) {
    showScreen(target.dataset.screen);
    return;
  }

  if (target.id === "btn-sign-in") {
    const email = $("#login-email").value.trim().toLowerCase();
    const user = state.users.find((u) => u.email.toLowerCase() === email);
    state.currentUser = user || { displayName: "Demo Volunteer", email, role: "Volunteer", linkedVolunteerId: "V-001" };
    setMessage("#login-message", user ? "" : "Demo mode: email not found, continuing as Volunteer.");
    showScreen("screen-role");
    return;
  }

  if (target.id === "btn-role-member") {
    showScreen("screen-volunteer-home");
    return;
  }

  if (target.id === "btn-role-captain") {
    if (state.currentUser && state.currentUser.role === "Captain") {
      showScreen("screen-captain-id");
    } else {
      setMessage("#role-message", "Captain dashboard is restricted to captain accounts.");
    }
    return;
  }

  if (target.id === "btn-captain-enter") {
    if ($("#captain-id").value.trim() === "12345678") {
      setMessage("#captain-message", "");
      showScreen("screen-captain-home");
    } else {
      setMessage("#captain-message", "Invalid captain ID.");
    }
    return;
  }

  if (target.id === "btn-toggle-availability") {
    const volunteer = currentVolunteer();
    volunteer.availability = volunteer.availability === "Available" ? "Unavailable" : "Available";
    render();
    return;
  }

  if (target.id === "btn-report-incident") {
    openIncidentForm();
    return;
  }

  if (target.id === "btn-use-gps") {
    useGps();
    return;
  }

  if (target.id === "btn-confirm-incident") {
    createIncident();
    return;
  }

  if (target.dataset.detail) {
    state.selectedIncidentId = target.dataset.detail;
    showScreen("screen-incident-detail");
    return;
  }

  if (target.dataset.assign) {
    state.selectedIncidentId = target.dataset.assign;
    state.selectedVolunteerId = null;
    setMessage("#deploy-message", "");
    showScreen("screen-assign-volunteers");
    return;
  }

  if (target.id === "btn-change-roster") {
    showScreen("screen-assign-volunteers");
    return;
  }

  if (target.dataset.volunteer) {
    state.selectedVolunteerId = target.dataset.volunteer;
    renderAssignable();
    return;
  }

  if (target.id === "btn-deploy") {
    deployAssignment();
    return;
  }

  if (target.dataset.accept || target.dataset.decline) {
    const assignmentId = target.dataset.accept || target.dataset.decline;
    const assignment = state.assignments.find((a) => a.assignmentId === assignmentId);
    assignment.responseStatus = target.dataset.accept ? "Accepted" : "Declined";
    renderAssignments();
    return;
  }

  if (target.dataset.equipmentStatus) {
    const item = state.equipment.find((e) => e.equipmentId === target.dataset.equipmentStatus);
    item.serviceStatus = target.dataset.status;
    if (item.serviceStatus === "OutOfService") item.assignedIncidentId = "";
    renderEquipment();
    return;
  }

  if (target.classList.contains("back-home")) {
    showScreen(state.currentUser && state.currentUser.role === "Captain" ? "screen-captain-home" : "screen-volunteer-home");
  }
});

$("#volunteer-search").addEventListener("input", renderAssignable);

function applyDemoRoute() {
  const params = new URLSearchParams(window.location.search);
  const demo = params.get("demo");
  if (!demo) return false;
  if (demo === "captain") {
    state.currentUser = state.users.find((u) => u.role === "Captain");
    showScreen("screen-captain-home");
    return true;
  }
  if (demo === "assign") {
    state.currentUser = state.users.find((u) => u.role === "Captain");
    state.selectedIncidentId = "INC-26-03";
    showScreen("screen-assign-volunteers");
    return true;
  }
  if (demo === "incident") {
    state.currentUser = state.users.find((u) => u.role === "Volunteer");
    openIncidentForm();
    return true;
  }
  if (demo === "assignments") {
    state.currentUser = state.users.find((u) => u.role === "Volunteer");
    showScreen("screen-assignments");
    return true;
  }
  return false;
}

bootstrapForm();
if (!applyDemoRoute()) render();
