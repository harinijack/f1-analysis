/* FINAL script.js - Combined, corrected, and complete */

/* ---------------------------
   DATA: full 20-driver leaderboard (initial order = positions)
   Each driver object currently in array order represents current ranking (index 0 => pos 1).
   We store prevPos to detect gains/losses.
   country codes use flagcdn (two-letter lowercase).
---------------------------- */
let leaderboard = [
  { name: "Max Verstappen", team: "Red Bull", country: "nl", tyre: "Soft", prevPos: 1 },
  { name: "Sergio Pérez", team: "Red Bull", country: "mx", tyre: "Medium", prevPos: 2 },
  { name: "Charles Leclerc", team: "Ferrari", country: "mc", tyre: "Medium", prevPos: 3 },
  { name: "Carlos Sainz", team: "Ferrari", country: "es", tyre: "Soft", prevPos: 4 },
  { name: "Lewis Hamilton", team: "Mercedes", country: "gb", tyre: "Hard", prevPos: 5 },
  { name: "George Russell", team: "Mercedes", country: "gb", tyre: "Medium", prevPos: 6 },
  { name: "Lando Norris", team: "McLaren", country: "gb", tyre: "Soft", prevPos: 7 },
  { name: "Oscar Piastri", team: "McLaren", country: "au", tyre: "Hard", prevPos: 8 },
  { name: "Fernando Alonso", team: "Aston Martin", country: "es", tyre: "Medium", prevPos: 9 },
  { name: "Lance Stroll", team: "Aston Martin", country: "ca", tyre: "Hard", prevPos: 10 },
  { name: "Pierre Gasly", team: "Alpine", country: "fr", tyre: "Soft", prevPos: 11 },
  { name: "Esteban Ocon", team: "Alpine", country: "fr", tyre: "Medium", prevPos: 12 },
  { name: "Yuki Tsunoda", team: "RB", country: "jp", tyre: "Hard", prevPos: 13 },
  { name: "Daniel Ricciardo", team: "RB", country: "au", tyre: "Soft", prevPos: 14 },
  { name: "Alex Albon", team: "Williams", country: "th", tyre: "Medium", prevPos: 15 },
  { name: "Logan Sargeant", team: "Williams", country: "us", tyre: "Hard", prevPos: 16 },
  { name: "Valtteri Bottas", team: "Kick Sauber", country: "fi", tyre: "Medium", prevPos: 17 },
  { name: "Zhou Guanyu", team: "Kick Sauber", country: "cn", tyre: "Soft", prevPos: 18 },
  { name: "Kevin Magnussen", team: "Haas", country: "dk", tyre: "Hard", prevPos: 19 },
  { name: "Nico Hülkenberg", team: "Haas", country: "de", tyre: "Medium", prevPos: 20 }
];

/* ---------------------------
   UTILS
---------------------------- */
function escapeHtml(text) {
  if (text === undefined || text === null) return "";
  return String(text).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

/* ---------------------------
   RENDER LEADERBOARD
   - position is index+1
   - prevPos used to show arrows and color classes
---------------------------- */
function renderLeaderboard() {
  const container = document.getElementById("leaderboard");
  if (!container) return;
  container.innerHTML = "";

  // ensure prevPos exists for each driver
  leaderboard.forEach((d, idx) => {
    if (!d.prevPos) d.prevPos = idx + 1;
  });

  leaderboard.forEach((d, idx) => {
    const position = idx + 1;
    const prev = d.prevPos;
    const row = document.createElement("div");
    row.className = "driver-row";
    if (prev > position) row.classList.add("gain");
    if (prev < position) row.classList.add("loss");

    const arrow = prev > position ? "🔺" : prev < position ? "🔻" : "";
    const tyreClass = d.tyre ? d.tyre.toLowerCase() : "medium";

    row.innerHTML = `
      <div class="driver-left">
        <div class="driver-pos">${position}</div>
        <img class="flag" src="https://flagcdn.com/h20/${d.country}.png" alt="${escapeHtml(d.country)}">
        <div class="driver-name">${escapeHtml(d.name)}</div>
      </div>
      <div class="driver-team">${escapeHtml(d.team)}</div>
      <div class="tyre ${tyreClass}">🛞 ${escapeHtml(d.tyre)}</div>
      <div class="position-change">${arrow}</div>
    `;
    container.appendChild(row);
  });
}

/* ---------------------------
   RANDOMIZE POSITIONS (simulate overtakes/pitstops)
   - We update prevPos first (record current positions)
   - Then randomly swap adjacent drivers a few times per cycle
   - Occasionally change tyre of a driver to simulate pit stops
---------------------------- */
function randomizePositions() {
  // record previous positions
  leaderboard.forEach((d, idx) => { d.prevPos = idx + 1; });

  // number of random swaps per cycle
  const swaps = 1 + Math.floor(Math.random() * 3); // 1..3 swaps
  for (let i = 0; i < swaps; i++) {
    // pick a random index to attempt swap with neighbor
    const idx = Math.floor(Math.random() * (leaderboard.length - 1)); // 0..length-2
    // swap positions with neighbor (simulate overtake)
    const swapWith = (Math.random() > 0.5) ? idx + 1 : idx; // sometimes do nothing
    // perform swap of adjacent pair idx and idx+1
    const a = leaderboard[idx];
    const b = leaderboard[idx + 1];
    // only swap some of the time (random)
    if (Math.random() > 0.5) {
      leaderboard[idx] = b;
      leaderboard[idx + 1] = a;
    }
  }

  // occasionally change tyres (pit stop)
  const tyreChoices = ["Soft","Medium","Hard"];
  leaderboard.forEach(driver => {
    if (Math.random() > 0.92) {
      driver.tyre = tyreChoices[Math.floor(Math.random() * tyreChoices.length)];
    }
  });

  // after swaps, render leaderboard (positions are index-based)
  renderLeaderboard();
}

/* ---------------------------
   COUNTDOWN + LIVE FEED
---------------------------- */
const nextRace = { name: "São Paulo GP", date: new Date("2025-11-17T20:30:00") };

function updateCountdown() {
  const now = new Date();
  const diff = nextRace.date - now;
  if (diff <= 0) {
    document.getElementById("timer").textContent = "🏁 Race LIVE!";
    return;
  }
  const d = Math.floor(diff / 86400000),
        h = Math.floor((diff / 3600000) % 24),
        m = Math.floor((diff / 60000) % 60),
        s = Math.floor((diff / 1000) % 60);
  document.getElementById("raceName").textContent = nextRace.name;
  document.getElementById("timer").textContent = `${d}d ${h}h ${m}m ${s}s`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

const updates = [
  "Lap 3: Verstappen sets the fastest lap ⚡",
  "Lap 6: Norris closes on Hamilton 🔥",
  "Lap 9: Piastri pits for Soft tyres 🛞",
  "Lap 13: Safety Car deployed ⚠️",
  "Lap 17: Alonso up to P4 after restart",
  "Lap 22: Pérez reports understeer",
  "Lap 27: Russell pits - change to Mediums 🛞",
  "Lap 32: Norris leading by 2.1s"
];
let feedIndex = 0;
function updateLiveFeed() {
  const el = document.getElementById("liveText");
  if (!el) return;
  el.textContent = updates[feedIndex];
  el.style.animation = "none"; void el.offsetWidth; el.style.animation = null;
  feedIndex = (feedIndex + 1) % updates.length;
}
setInterval(updateLiveFeed, 4000);
updateLiveFeed();

/* ---------------------------
   POPUP HANDLER & OTHER SECTIONS
   - Driver Performance, Driver List, Race Results, Skill, Team, Season, Tyre
---------------------------- */
const driversForList = [
  { team: "Red Bull", names: ["Max Verstappen","Sergio Pérez"] },
  { team: "Ferrari", names: ["Charles Leclerc","Carlos Sainz"] },
  { team: "Mercedes", names: ["Lewis Hamilton","George Russell"] },
  { team: "McLaren", names: ["Lando Norris","Oscar Piastri"] },
  { team: "Aston Martin", names: ["Fernando Alonso","Lance Stroll"] },
  { team: "Alpine", names: ["Pierre Gasly","Esteban Ocon"] },
  { team: "RB", names: ["Yuki Tsunoda","Daniel Ricciardo"] },
  { team: "Williams", names: ["Alex Albon","Logan Sargeant"] },
  { team: "Kick Sauber", names: ["Valtteri Bottas","Zhou Guanyu"] },
  { team: "Haas", names: ["Kevin Magnussen","Nico Hülkenberg"] }
];

function showPopup(type){
  const pop = document.getElementById("popup");
  const body = document.getElementById("popup-body");
  if (!pop || !body) return;
  pop.classList.remove("hidden");
  body.innerHTML = "";

  switch(type) {
    case "driver":
      body.innerHTML = `
        <h2>📊 Driver Performance</h2>
        <p>Example live-style table (connect to API to populate dynamically).</p>
        <table>
          <thead><tr><th>Driver</th><th>Team</th><th>Lap Time</th><th>Tyre</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Max Verstappen</td><td>Red Bull</td><td>1:12.345</td><td>Soft</td><td>On Track</td></tr>
            <tr><td>Lando Norris</td><td>McLaren</td><td>1:12.999</td><td>Medium</td><td>Pit Stop</td></tr>
          </tbody>
        </table>
      `;
      break;

    case "driverList":
      body.innerHTML = `<h2>🧾 Drivers List</h2>` + driversForList.map(d => `<p><b>${escapeHtml(d.team)}</b>: ${d.names.map(escapeHtml).join(", ")}</p>`).join("");
      break;

    case "race":
      body.innerHTML = `<h2>🏁 Race Results</h2><p>Official standings & fastest laps (connect to API for live data)</p>`;
      break;

    case "skill":
      body.innerHTML = `<h2>🧠 Skill Score</h2><canvas id="skillChart"></canvas>`;
      setTimeout(renderSkillChart, 30);
      break;

    case "team":
      body.innerHTML = `<h2>🕹️ Team Comparison</h2><canvas id="teamChart"></canvas>`;
      setTimeout(renderTeamChart, 30);
      break;

    case "season":
      body.innerHTML = `<h2>📆 Season Tracker</h2><p>Upcoming & past races. (Add API connection for real calendar)</p>`;
      break;

    case "tyre":
      body.innerHTML = `<h2>🛞 Tyre Analysis</h2>
        <ul>
          <li><b>Soft</b> — Fastest but wears quickly.</li>
          <li><b>Medium</b> — Balanced pace & durability.</li>
          <li><b>Hard</b> — Slowest but most durable.</li>
        </ul>`;
      break;

    default:
      body.innerHTML = "<p>Unknown section</p>";
  }
}

function closePopup(){
  const pop = document.getElementById("popup");
  if (!pop) return;
  pop.classList.add("hidden");
}

/* ---------------------------
   CHARTS (Skill & Team)
---------------------------- */
function renderSkillChart(){
  const canvas = document.getElementById("skillChart");
  if (!canvas) return;
  if (canvas._chart) canvas._chart.destroy();

  const labels = [
    "Max Verstappen","Sergio Pérez","Charles Leclerc","Carlos Sainz",
    "Lewis Hamilton","George Russell","Lando Norris","Oscar Piastri",
    "Fernando Alonso","Pierre Gasly","Esteban Ocon","Yuki Tsunoda"
  ];

  const data = [97,91,90,88,89,87,92,86,85,83,82,80];

  const ctx = canvas.getContext("2d");
  canvas._chart = new Chart(ctx, {
    type: "bar",
    data: { labels, datasets: [{ label: "Skill Score (0-100)", data, backgroundColor: labels.map(teamColorForDriver) }] },
    options: {
      indexAxis: "y",
      plugins: { legend: { display: false }, title: { display: true, text: "Driver Skill Score", color: "#fff" } },
      scales: { x: { ticks: { color: "white" } }, y: { ticks: { color: "white" } } }
    }
  });
}

function renderTeamChart(){
  const canvas = document.getElementById("teamChart");
  if (!canvas) return;
  if (canvas._chart) canvas._chart.destroy();

  const labels = ["Red Bull","Ferrari","Mercedes","McLaren","Aston Martin","Alpine","RB","Williams","Kick Sauber","Haas"];
  const data = [860,690,580,520,290,230,180,140,100,80];

  const ctx = canvas.getContext("2d");
  canvas._chart = new Chart(ctx, {
    type: "bar",
    data: { labels, datasets: [{ label: "Points", data, backgroundColor: ["#1E41FF","#DC0000","#00A19C","#FF8700","#2D826D","#0090FF","#8F00FF","#005AFF","#00C0A3","#9E9E9E"] }] },
    options: { plugins: { legend: { display: false }, title: { display: true, text: "Constructors Points", color: "#fff" } }, scales: { x: { ticks: { color: "white" } }, y: { ticks: { color: "white" } } } }
  });
}

function teamColorForDriver(label) {
  if (label.includes("Verstappen") || label.includes("Pérez")) return "#1E41FF";
  if (label.includes("Leclerc") || label.includes("Sainz")) return "#DC0000";
  if (label.includes("Hamilton") || label.includes("Russell")) return "#00A19C";
  if (label.includes("Norris") || label.includes("Piastri")) return "#FF8700";
  if (label.includes("Alonso")) return "#2D826D";
  return "#9E9E9E";
}

/* ---------------------------
   INIT
---------------------------- */
renderLeaderboard();
// randomize simulation every 5s
setInterval(randomizePositions, 5000);
