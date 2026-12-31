const KEY = "AIzaSyB2dPQDIKMfvOjq9bzMDL-eJcA2aYjNkYE";
const VID = "R7I-_74HV4I";
const CAST = [
  ["TD","Teardrop","#38bdf8"],["PE","Pen","#60a5fa"],["ER","Eraser","#f472b6"],
  ["MK","Marker","#a855f7"],["BH","Black Hole","#6366f1"],["PB","Puffball","#f9a8d4"],
  ["DR","Dora","#a16207"],["NONEXISTY","Nonexisty","#94a3b8"],["LP","Lollipop","#c084fc"],
  ["DN","Donut","#fbbf24"],["TA","Taco","#facc15"],["FA","Fanny","#3b82f6"],
  ["BC","Bracelety","#22d3ee"],["BK","Blocky","#ef4444"],["TR","Tree","#22c55e"],
  ["RM","Remote","#64748b"],["GT","Gaty","#c4b5fd"],["TV","TV","#4ade80"],
  ["RB","Roboty","#dc2626"],["GS","Grassy","#4ade80"],["SB","Snowball","#f8fafc"],
  ["DV","David","#e2e8f0"],["LG","Lightning","#fef08a"],["FJ","Firey Jr.","#fb923c"],
  ["PW","Pillow","#e2e8f0"],["CA","Cake","#92400e"],["BB","Barf Bag","#d6b88d"],
  ["BL","Balloony","#2dd4bf"],["BT","Bottle","#a5f3fc"],["NA","Naily","#cbd5e1"],
  ["SA","Saw","#f472b6"],["PI","Pie","#eab308"],["BE","Bell","#eab308"],
  ["EG","Eggy","#fde047"],["BS","Basketball","#ea580c"],["CD","Cloudy","#f1f5f9"],
  ["CK","Clock","#60a5fa"],["RF","Robot Flower","#e879f9"],["8B","8-Ball","#64748b"]
];
let counts = {}, customImgs = JSON.parse(localStorage.getItem("bfdiIcons") || "{}");
let timers = [], sec = new Set(), taps = {}, lastTap = 0, vTap = 0, editMode = false, targetCode = "";
CAST.forEach(c => counts[c[0]] = 0);
const src = c => customImgs[c] || `icons/${c}.png`;
const sorted = () => [...CAST].sort((a,b) => counts[b[0]] - counts[a[0]]);

function card(c, r, fV, sV) {
  const n = counts[c[0]] || 0;
  const d = r === 0 ? `${(n-sV).toLocaleString()} ahead` : (r <= 2 ? `${(fV-n).toLocaleString()} behind` : "");
  const l = c[0] === "NONEXISTY" ? "[?]" : `[${c[0]}]`;
  const ring = editMode ? "style='outline:2px dashed #4ade80;border-radius:10px;'" : "";
  return `<div class="card ${r===0?'first':''}" ${ring} onclick="tapChar('${c[0]}')"><div class="icon-wrap"><img src="${src(c[0])}" onerror="this.outerHTML='<div class=fb style=background:${c[2]}>${l}</div>'"></div><div class="votes">${n.toLocaleString()}</div><div class="code">[${c[0]}]</div>${d?`<div class="diff">${d}</div>`:""}</div>`;
}
function draw() {
  document.getElementById("tot").textContent = Object.values(counts).reduce((a,b) => a + b, 0).toLocaleString();
  const s = sorted(), fV = counts[s[0][0]] || 0, sV = counts[s[1][0]] || 0;
  document.getElementById("firstSlot").innerHTML = card(s[0], 0, fV, sV);
  document.getElementById("topRightGrid").innerHTML = s.slice(1,9).map((c,i) => card(c, i+1, fV, sV)).join("");
  document.getElementById("restGrid").innerHTML = s.slice(9).map((c,i) => card(c, i+9, fV, sV)).join("");
}
function fill(id, c, p) {
  const l = c[0] === "NONEXISTY" ? "[?]" : `[${c[0]}]`;
  document.getElementById(id).innerHTML = `<div class="tag">${p}</div><img src="${src(c[0])}" onerror="this.outerHTML='<div class=fb style=width:68px;height:68px;margin:6px;background:${c[2]}>${l}</div>'"><div style="font-weight:900;font-size:14px;">${c[1]}</div><div style="color:#93c5fd;font-weight:800;font-size:13px;">${counts[c[0]].toLocaleString()}</div>`;
}
function startRev() {
  timers.forEach(clearTimeout); timers = [];
  const top = sorted().slice(0,3), box = document.getElementById("revBox"), t = document.getElementById("revTitle"), f = document.getElementById("freeTxt");
  const third = top[2], second = top[1], first = top[0];
  ["s1","s2","s3"].forEach(id => document.getElementById(id).classList.remove("show"));
  f.style.opacity = "0"; box.style.display = "flex"; t.textContent = "WHO WILL ESCAPE THE LOL?!";
  fill("s3", third, "3rd Place"); fill("s2", second, "2nd Place"); fill("s1", first, "1st Place!");
  timers.push(setTimeout(() => { t.textContent = "3rd Most Votes..."; document.getElementById("s3").classList.add("show"); }, 800));
  timers.push(setTimeout(() => { t.textContent = "2nd Most Votes..."; document.getElementById("s2").classList.add("show"); }, 2100));
  timers.push(setTimeout(() => { t.textContent = "And Rejoining the Game..."; }, 3400));
  timers.push(setTimeout(() => {
    t.textContent = `${first[1].toUpperCase()} IS RELEASED!`; document.getElementById("s1").classList.add("show");
    f.textContent = `${first[1]} wins freedom with ${counts[first[0]].toLocaleString()} votes!`; f.style.opacity = "1";
    for (let i = 0; i < 55; i++) {
      const p = document.createElement("div"); p.className = "confetti";
      p.style.left = Math.random()*100 + "vw"; p.style.background = ["#facc15","#38bdf8","#f472b6","#4ade80","#a855f7"][i%5];
      p.style.animationDelay = (Math.random()*0.6) + "s"; document.body.appendChild(p);
      setTimeout(() => p.remove(), 3300);
    }
  }, 4700));
}
function closeRev() { timers.forEach(clearTimeout); document.getElementById("revBox").style.display = "none"; }

const pk = document.getElementById("picker");
pk.removeAttribute("multiple");
pk.parentElement.onclick = (e) => {
  e.preventDefault();
  editMode = !editMode;
  pk.parentElement.style.background = editMode ? "#ef4444" : "#059669";
  pk.parentElement.childNodes[0].textContent = editMode ? "✅ Done Icons" : "📷 Icons";
  document.getElementById("stat").textContent = editMode ? "TAP ANY CHARACTER below to pick its photo!" : "Icon edit mode saved!";
  draw();
};
pk.onchange = (e) => {
  const file = e.target.files[0];
  if (!file || !targetCode) return;
  const r = new FileReader();
  r.onload = () => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas"); cv.width = 128; cv.height = 128;
      cv.getContext("2d").drawImage(img, 0, 0, 128, 128);
      customImgs[targetCode] = cv.toDataURL("image/png");
      try { localStorage.setItem("bfdiIcons", JSON.stringify(customImgs)); } catch(err) {}
      draw();
    };
    img.src = r.result;
  };
  r.readAsDataURL(file);
  pk.value = "";
};
async function loadVotes() {
  const st = document.getElementById("stat"), v = new Map(); let tok = "", pg = 0;
  const api = ["https:/", "https://googleapis.com", "youtube", "v3", "commentThreads"].join("/") + "?part=snippet&videoId=";
  try {
    while (pg < 40) {
      if (!editMode) st.textContent = `Scanning live comments... (${v.size.toLocaleString()} votes found)`;
      let u = api + VID + "&maxResults=100&order=time&key=" + KEY + (tok ? "&pageToken=" + tok : "");
      const d = await (await fetch(u)).json(); if (d.error) throw new Error(d.error.message);
      for (const it of (d.items || [])) {
        const s = it.snippet.topLevelComment.snippet, id = s.authorChannelId?.value, m = (s.textOriginal || "").match(/\[([a-zA-Z0-9?]{1,9})\]/);
        if (id && m) { let c = m[1].toUpperCase(); if (c === "?") c = "NONEXISTY"; if (Object.prototype.hasOwnProperty.call(counts, c) && !v.has(id)) v.set(id, c); }
      }
      CAST.forEach(c => counts[c[0]] = 0); v.forEach(val => counts[val]++); draw(); tok = d.nextPageToken; pg++; if (!tok) break;
    }
    if (!editMode) st.textContent = `Live: counted ${v.size.toLocaleString()} unique voters from latest ${pg*100} comments`;
  } catch (e) { draw(); if (!editMode) st.textContent = "Error: " + e.message; }
}
function addSec(k) { sec.add(k); document.getElementById("sec").textContent = sec.size; }
function pop(txt, bg) { const m = document.getElementById("msg"); m.textContent = txt; m.style.background = bg; m.style.display = "block"; setTimeout(() => m.style.display = "none", 1300); }
function tapChar(c) {
  if (editMode) { targetCode = c; pk.click(); return; }
  taps[c] = (taps[c] || 0) + 1;
  if (c === "DV" && taps[c] >= 5) { taps[c] = 0; addSec("dv"); document.body.classList.add("shake"); pop("AW, SERIOUSLY?!","#ef4444"); setTimeout(() => document.body.classList.remove("shake"), 1200); }
  if (c === "BH") { addSec("bh"); document.body.classList.add("spin"); pop("GRAVITY SINGULARITY!","#6366f1"); setTimeout(() => document.body.classList.remove("spin"), 800); }
  if (c === "DR" && taps[c] >= 3) { taps[c] = 0; addSec("dr"); pop("DADADADADADADA!","#a16207"); }
  if (c === "TD") { if (Date.now()-lastTap < 400) { addSec("td"); const w = document.createElement("div"); w.className = "flood"; document.body.appendChild(w); setTimeout(() => w.style.opacity = 0, 100); setTimeout(() => w.remove(), 2100); } lastTap = Date.now(); }
}
document.getElementById("vPill").onclick = () => { if (++vTap >= 4) { vTap = 0; addSec("y"); document.body.classList.toggle("yoyle"); } };
draw(); loadVotes();
