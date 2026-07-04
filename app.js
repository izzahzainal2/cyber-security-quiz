// ============================================================
// APP LOGIC — Cyber Security Revision Quiz (CSF3233 & CSF3404)
// ============================================================

const STORAGE_KEY = "cyberquiz_v1_session";
let memoryStore = {}; // fallback if localStorage is blocked

const storage = {
  get(key){
    try{
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : null;
    }catch(e){ return memoryStore[key] || null; }
  },
  set(key, val){
    try{ localStorage.setItem(key, JSON.stringify(val)); }
    catch(e){ memoryStore[key] = val; }
  },
  remove(key){
    try{ localStorage.removeItem(key); }catch(e){ delete memoryStore[key]; }
  }
};

// ---------- derive sections from QUESTIONS ----------
function getSections(){
  const map = {};
  const order = [];
  QUESTIONS.forEach(q=>{
    const key = q.paper + "||" + q.part;
    if(!map[key]){ map[key] = {paper:q.paper, part:q.part, count:0, marks:0, key}; order.push(key); }
    map[key].count++;
    map[key].marks += q.marks;
  });
  return order.map(k=>map[k]);
}
const SECTIONS = getSections();

// ---------- state ----------
let selectedSections = new Set(SECTIONS.map(s=>s.key));
let selectedMode = "practice";
let state = null; // active quiz session

function newState(sections, mode){
  const order = QUESTIONS.filter(q => sections.has(q.paper+"||"+q.part)).map(q=>q.id);
  return {
    sections: Array.from(sections),
    mode,
    order,
    currentIndex: 0,
    answers: {},      // qId -> string | array
    selfMarks: {},    // qId -> number (essay)
    revealed: {},     // qId -> true (essay model answer shown)
    checked: {},      // qId -> true (mcq checked in practice mode)
    finished: false,
    startedAt: Date.now()
  };
}

function saveState(){ if(state) storage.set(STORAGE_KEY, state); }
function loadSavedState(){ return storage.get(STORAGE_KEY); }
function clearSavedState(){ storage.remove(STORAGE_KEY); }

function qById(id){ return QUESTIONS.find(q=>q.id===id); }

// ============================================================
// HOME SCREEN
// ============================================================
function renderSectionChecks(){
  const container = document.getElementById("section-checks");
  container.innerHTML = "";
  SECTIONS.forEach(s=>{
    const row = document.createElement("label");
    row.className = "choice-row";
    row.innerHTML = `
      <input type="checkbox" data-key="${s.key}" ${selectedSections.has(s.key) ? "checked":""} onchange="onSectionToggle('${s.key}', this.checked)">
      <span class="cr-title">${s.paper} — ${s.part}</span>
      <span class="cr-sub">${s.count} Q · ${s.marks} marks</span>
    `;
    container.appendChild(row);
  });
}
function onSectionToggle(key, checked){
  if(checked) selectedSections.add(key); else selectedSections.delete(key);
}
function toggleAll(on){
  selectedSections = new Set(on ? SECTIONS.map(s=>s.key) : []);
  renderSectionChecks();
}
function selectPaper(paper){
  selectedSections = new Set(SECTIONS.filter(s=>s.paper===paper).map(s=>s.key));
  renderSectionChecks();
}
function selectMode(mode){
  selectedMode = mode;
  document.querySelectorAll(".mode-card").forEach(c=>{
    c.classList.toggle("selected", c.dataset.mode === mode);
  });
}

function renderResumeBox(){
  const container = document.getElementById("resume-container");
  const saved = loadSavedState();
  if(!saved || saved.finished || !saved.order || saved.order.length === 0){
    container.innerHTML = "";
    return;
  }
  const answeredCount = Object.keys(saved.answers).length + Object.keys(saved.selfMarks).length;
  const modeLabel = saved.mode === "practice" ? "Practice Test" : "Exam Mock";
  container.innerHTML = `
    <div class="resume-box">
      <div class="rb-title">You have a saved session in progress</div>
      <div class="rb-detail">${modeLabel} · Question ${saved.currentIndex+1} of ${saved.order.length} · ${answeredCount} answered so far</div>
      <div class="btn-row">
        <button class="btn small" onclick="resumeSession()">Resume</button>
        <button class="btn secondary small" onclick="discardSession()">Discard &amp; start new</button>
      </div>
    </div>
  `;
}
function resumeSession(){
  state = loadSavedState();
  showScreen("quiz");
  renderQuestion();
}
function discardSession(){
  clearSavedState();
  renderResumeBox();
}

function startQuiz(){
  if(selectedSections.size === 0){
    alert("Please select at least one section to begin.");
    return;
  }
  state = newState(selectedSections, selectedMode);
  if(state.order.length === 0){
    alert("No questions found for the selected sections.");
    return;
  }
  saveState();
  showScreen("quiz");
  renderQuestion();
}

// ============================================================
// SCREEN SWITCHING
// ============================================================
function showScreen(name){
  ["home","quiz","results"].forEach(s=>{
    document.getElementById("screen-"+s).classList.toggle("hidden", s!==name);
  });
  window.scrollTo(0,0);
}
function goHome(){
  showScreen("home");
  renderResumeBox();
  renderSectionChecks();
}

// ============================================================
// QUIZ SCREEN
// ============================================================
function currentQ(){ return qById(state.order[state.currentIndex]); }

function renderQuestion(){
  const q = currentQ();
  const idx = state.currentIndex;
  const total = state.order.length;

  document.getElementById("q-tag").textContent = `${q.paper} · ${q.part} · Q${q.num} · Question ${idx+1} of ${total}`;
  document.getElementById("q-marks").textContent = `${q.marks} mark${q.marks>1?"s":""}`;
  document.getElementById("progress-fill").style.width = `${((idx+1)/total)*100}%`;
  document.getElementById("q-text").textContent = q.text;

  const optsContainer = document.getElementById("options-container");
  const essayContainer = document.getElementById("essay-container");
  const multiHint = document.getElementById("multi-hint");
  const feedbackContainer = document.getElementById("feedback-container");
  feedbackContainer.innerHTML = "";

  if(q.type === "mcq" || q.type === "mcq_multi"){
    essayContainer.classList.add("hidden");
    optsContainer.classList.remove("hidden");
    multiHint.classList.toggle("hidden", q.type !== "mcq_multi");
    if(q.type === "mcq_multi"){
      multiHint.textContent = `Choose exactly ${q.answer.length} answers`;
    }
    renderOptions(q);
    const wasChecked = state.mode === "practice" && state.checked[q.id];
    if(wasChecked) showFeedback(q, true);
  } else {
    optsContainer.classList.add("hidden");
    multiHint.classList.add("hidden");
    essayContainer.classList.remove("hidden");
    const essayInput = document.getElementById("essay-input");
    essayInput.value = state.answers[q.id] || "";
    essayInput.oninput = () => { state.answers[q.id] = essayInput.value; saveState(); };

    const revealed = !!state.revealed[q.id];
    const box = document.getElementById("model-answer-box");
    const selfRow = document.getElementById("self-mark-row");
    document.getElementById("reveal-btn").classList.toggle("hidden", revealed);
    box.classList.toggle("hidden", !revealed);
    selfRow.classList.toggle("hidden", !revealed);
    if(revealed){
      document.getElementById("model-answer-text").textContent = q.modelAnswer;
      document.getElementById("self-mark-max").textContent = `/ ${q.marks}`;
      const input = document.getElementById("self-mark-input");
      input.max = q.marks;
      input.value = state.selfMarks[q.id] !== undefined ? state.selfMarks[q.id] : "";
    }
  }

  // nav buttons
  document.getElementById("prev-btn").disabled = idx === 0;
  const isLast = idx === total - 1;
  document.getElementById("next-btn").classList.toggle("hidden", isLast);
  document.getElementById("submit-btn").classList.toggle("hidden", !isLast);

  const showCheckBtn = state.mode === "practice" && (q.type === "mcq" || q.type === "mcq_multi") && !state.checked[q.id];
  document.getElementById("check-btn").classList.toggle("hidden", !showCheckBtn);

  renderQNav();
}

function renderOptions(q){
  const container = document.getElementById("options-container");
  container.innerHTML = "";
  const revealed = state.mode === "practice" && state.checked[q.id];
  const userAns = state.answers[q.id];
  const isMulti = q.type === "mcq_multi";
  const chosenSet = new Set(isMulti ? (userAns || []) : (userAns ? [userAns] : []));
  const correctSet = new Set(isMulti ? q.answer : [q.answer]);

  Object.keys(q.options).forEach(letter=>{
    const div = document.createElement("div");
    div.className = "option";
    const isChosen = chosenSet.has(letter);
    if(isChosen) div.classList.add("chosen");
    if(revealed){
      if(correctSet.has(letter)) div.classList.add("correct");
      else if(isChosen && !correctSet.has(letter)) div.classList.add("incorrect");
    }
    div.innerHTML = `<div class="bubble">${letter}</div><div class="opt-text">${q.options[letter]}</div>`;
    if(!revealed){
      div.onclick = () => selectOption(q, letter, isMulti);
    }
    container.appendChild(div);
  });
}

function selectOption(q, letter, isMulti){
  if(isMulti){
    let arr = state.answers[q.id] || [];
    if(arr.includes(letter)){
      arr = arr.filter(x=>x!==letter);
    } else {
      if(arr.length >= q.answer.length) arr = arr.slice(1); // drop oldest to make room
      arr = arr.concat(letter);
    }
    state.answers[q.id] = arr;
  } else {
    state.answers[q.id] = letter;
  }
  saveState();
  renderOptions(q);
}

function isAnswerCorrect(q){
  const userAns = state.answers[q.id];
  if(q.type === "mcq_multi"){
    if(!userAns || userAns.length !== q.answer.length) return false;
    const a = [...userAns].sort().join(",");
    const b = [...q.answer].sort().join(",");
    return a === b;
  }
  return userAns === q.answer;
}

function checkAnswer(){
  const q = currentQ();
  if(!state.answers[q.id]){
    alert("Please select an answer first.");
    return;
  }
  state.checked[q.id] = true;
  saveState();
  renderOptions(q);
  showFeedback(q, false);
  document.getElementById("check-btn").classList.add("hidden");
}

function showFeedback(q, silent){
  const correct = isAnswerCorrect(q);
  const box = document.getElementById("feedback-container");
  box.innerHTML = `
    <div class="feedback-box ${correct ? "pass":"fail"}">
      <div class="fb-verdict">${correct ? "✓ Correct!" : "✗ Not quite."}</div>
      <div>${q.explanation}</div>
    </div>
  `;
}

function revealModelAnswer(){
  const q = currentQ();
  state.revealed[q.id] = true;
  saveState();
  renderQuestion();
}
function onSelfMarkChange(){
  const q = currentQ();
  const input = document.getElementById("self-mark-input");
  let val = parseFloat(input.value);
  if(isNaN(val)) val = 0;
  val = Math.max(0, Math.min(q.marks, val));
  state.selfMarks[q.id] = val;
  saveState();
  renderQNav();
}

function goPrev(){
  if(state.currentIndex > 0){
    state.currentIndex--;
    saveState();
    renderQuestion();
  }
}
function goNext(){
  if(state.currentIndex < state.order.length - 1){
    state.currentIndex++;
    saveState();
    renderQuestion();
  }
}
function jumpTo(idx){
  state.currentIndex = idx;
  saveState();
  renderQuestion();
}
function saveAndExit(){
  saveState();
  goHome();
}

function renderQNav(){
  const container = document.getElementById("qnav");
  container.innerHTML = "";
  state.order.forEach((qId, i)=>{
    const q = qById(qId);
    const btn = document.createElement("button");
    btn.textContent = i+1;
    const answered = q.type === "essay" ? (state.selfMarks[qId] !== undefined) : !!state.answers[qId];
    if(answered) btn.classList.add("answered");
    if(i === state.currentIndex) btn.classList.add("current");
    btn.onclick = () => jumpTo(i);
    container.appendChild(btn);
  });
}

// ============================================================
// SUBMIT / RESULTS
// ============================================================
function scoreForQuestion(q){
  if(q.type === "essay"){
    return state.selfMarks[q.id] || 0;
  }
  return isAnswerCorrect(q) ? q.marks : 0;
}

function submitExam(){
  state.finished = true;
  saveState();
  renderResults();
  showScreen("results");
}

let reviewFilter = "all";
function setReviewFilter(f){ reviewFilter = f; renderReviewList(); }

function renderResults(){
  let totalScore = 0, totalPossible = 0;
  const bySection = {};
  let hasEssay = false;

  state.order.forEach(qId=>{
    const q = qById(qId);
    const score = scoreForQuestion(q);
    totalScore += score;
    totalPossible += q.marks;
    if(q.type === "essay") hasEssay = true;

    const key = q.paper + " " + q.part;
    if(!bySection[key]) bySection[key] = {score:0, possible:0};
    bySection[key].score += score;
    bySection[key].possible += q.marks;
  });

  document.getElementById("score-total").textContent = `${totalScore} / ${totalPossible}`;
  const pct = totalPossible ? Math.round((totalScore/totalPossible)*100) : 0;
  document.getElementById("score-pct").textContent = `${pct}% scored`;
  document.getElementById("essay-selfmark-note").classList.toggle("hidden", !hasEssay);

  const bdContainer = document.getElementById("breakdown-container");
  bdContainer.innerHTML = "";
  Object.keys(bySection).forEach(key=>{
    const b = bySection[key];
    const div = document.createElement("div");
    div.className = "bd-card";
    div.innerHTML = `<div class="bd-title">${key}</div><div class="bd-score">${b.score} / ${b.possible}</div>`;
    bdContainer.appendChild(div);
  });

  renderReviewList();
}

function renderReviewList(){
  const container = document.getElementById("review-container");
  container.innerHTML = "";

  state.order.forEach((qId, i)=>{
    const q = qById(qId);
    const score = scoreForQuestion(q);
    const correct = q.type !== "essay" && isAnswerCorrect(q);

    if(reviewFilter === "wrong" && (q.type === "essay" || correct)) return;
    if(reviewFilter === "essay" && q.type !== "essay") return;

    const item = document.createElement("div");
    item.className = "review-item";
    const badgeClass = q.type === "essay" ? "essay" : (correct ? "pass":"fail");
    const badgeText = q.type === "essay" ? `${score}/${q.marks}` : (correct ? "Correct" : "Wrong");

    const head = document.createElement("div");
    head.className = "review-head";
    head.innerHTML = `
      <div class="rh-left">
        <span class="rh-tag">${q.paper} ${q.part} Q${q.num}</span>
        <span class="rh-text">${q.text}</span>
      </div>
      <span class="rh-badge ${badgeClass}">${badgeText}</span>
    `;
    const body = document.createElement("div");
    body.className = "review-body";

    if(q.type === "essay"){
      body.innerHTML = `
        <div class="rb-row"><span class="rb-label">Full question</span>${q.text}</div>
        <div class="rb-row"><span class="rb-label">Your answer</span>${(state.answers[q.id]||"(no answer typed)").replace(/</g,"&lt;")}</div>
        <div class="rb-row"><span class="rb-label">Model answer</span><div class="model-answer" style="margin-top:4px;">${q.modelAnswer}</div></div>
        <div class="rb-row self-mark-row">
          <label>Marks I got:</label>
          <input type="number" min="0" max="${q.marks}" step="0.5" value="${state.selfMarks[q.id] !== undefined ? state.selfMarks[q.id] : ""}"
            onchange="updateReviewSelfMark('${q.id}', this.value)">
          <span style="font-family:var(--mono); font-size:13px; color:var(--muted);">/ ${q.marks}</span>
        </div>
      `;
    } else {
      const isMulti = q.type === "mcq_multi";
      const userAns = state.answers[q.id];
      const userAnsText = isMulti ? (userAns||[]).join(", ") : (userAns || "(no answer)");
      const correctText = isMulti ? q.answer.join(", ") : q.answer;
      body.innerHTML = `
        <div class="rb-row"><span class="rb-label">Full question</span>${q.text}</div>
        <div class="rb-row"><span class="rb-label">Your answer</span>${userAnsText} — ${userAns ? (isMulti? (userAns||[]).map(l=>q.options[l]).join("; ") : q.options[userAns]) : ""}</div>
        <div class="rb-row"><span class="rb-label">Correct answer</span>${correctText} — ${isMulti ? q.answer.map(l=>q.options[l]).join("; ") : q.options[q.answer]}</div>
        <div class="rb-row"><span class="rb-label">Why</span>${q.explanation}</div>
      `;
    }

    head.onclick = () => body.classList.toggle("open");
    item.appendChild(head);
    item.appendChild(body);
    container.appendChild(item);
  });

  if(container.innerHTML === ""){
    container.innerHTML = `<p style="color:var(--muted); font-size:14px;">No questions match this filter.</p>`;
  }
}

function updateReviewSelfMark(qId, value){
  const q = qById(qId);
  let val = parseFloat(value);
  if(isNaN(val)) val = 0;
  val = Math.max(0, Math.min(q.marks, val));
  state.selfMarks[qId] = val;
  saveState();
  renderResults();
}

function retakeWrong(){
  const wrongIds = state.order.filter(qId=>{
    const q = qById(qId);
    if(q.type === "essay") return (state.selfMarks[qId] || 0) < q.marks;
    return !isAnswerCorrect(q);
  });
  if(wrongIds.length === 0){
    alert("No wrong answers to retake — great job!");
    return;
  }
  const newSt = {
    sections: state.sections,
    mode: state.mode,
    order: wrongIds,
    currentIndex: 0,
    answers: {}, selfMarks: {}, revealed: {}, checked: {},
    finished: false,
    startedAt: Date.now()
  };
  state = newSt;
  saveState();
  showScreen("quiz");
  renderQuestion();
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", ()=>{
  renderSectionChecks();
  renderResumeBox();
  selectMode("practice");
});
