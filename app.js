let currentExam = null;
let currentMode = "practice";
let timerInterval = null;
let secondsLeft = 45 * 60;
let submitted = false;

const homeView = document.getElementById("home-view");
const quizView = document.getElementById("quiz-view");
const examGrid = document.getElementById("exam-grid");
const questionsContainer = document.getElementById("questions-container");
const currentExamTitle = document.getElementById("current-exam-title");
const currentModeBadge = document.getElementById("current-mode-badge");
const timerBox = document.getElementById("timer-box");
const timerDisplay = document.getElementById("timer-display");
const resultBanner = document.getElementById("result-banner");

function renderHome() {
  examGrid.innerHTML = "";
  EXAMS.forEach((exam) => {
    const card = document.createElement("div");
    card.className = "exam-card";
    card.innerHTML = `
      <div>
        <h3>${exam.title}</h3>
        <p>${exam.subtitle}</p>
      </div>
      <button class="btn btn-primary" data-id="${exam.id}">Bắt đầu làm bài</button>
    `;
    card.querySelector("button").addEventListener("click", () => startExam(exam.id));
    examGrid.appendChild(card);
  });
}

function startExam(examId) {
  currentExam = EXAMS.find((e) => e.id === examId);
  currentMode = document.querySelector('input[name="mode"]:checked').value;
  submitted = false;

  homeView.classList.add("hidden");
  quizView.classList.remove("hidden");
  resultBanner.classList.add("hidden");

  currentExamTitle.textContent = currentExam.title;
  currentModeBadge.textContent = currentMode === "exam" ? "Thi thử 45 phút" : "Tự luyện";

  if (timerInterval) clearInterval(timerInterval);
  if (currentMode === "exam") {
    secondsLeft = 45 * 60;
    timerBox.classList.remove("hidden");
    updateTimerText();
    timerInterval = setInterval(() => {
      secondsLeft--;
      updateTimerText();
      if (secondsLeft <= 0) { clearInterval(timerInterval); submitExam(); }
    }, 1000);
  } else {
    timerBox.classList.add("hidden");
  }

  renderQuestions();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateTimerText() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  timerDisplay.textContent = `${m}:${s}`;
}

function figHtml(q) {
  if (!q.figure) return "";
  return `<div class="figure-box">${q.figure}${q.caption ? `<div class="figure-caption">${q.caption}</div>` : ""}</div>`;
}

function renderQuestions() {
  questionsContainer.innerHTML = "";

  if (currentExam.part1?.length) {
    const h = document.createElement("div");
    h.className = "part-header";
    h.textContent = `A. PHẦN I (3,0 điểm). Câu trắc nghiệm nhiều phương án lựa chọn (${currentExam.part1.length} câu)`;
    questionsContainer.appendChild(h);

    currentExam.part1.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "question-card";
      card.innerHTML = `
        <div class="question-title">Câu ${idx + 1}. ${q.q}</div>
        ${figHtml(q)}
        <div class="options-list">
          ${q.options.map((opt, oi) => `
            <label class="opt-label" data-p1="${idx}-${oi}">
              <input type="radio" name="p1-${idx}" value="${oi}" />
              <span><strong>${String.fromCharCode(65 + oi)}.</strong> ${opt}</span>
            </label>`).join("")}
        </div>
        <div class="explain-box hidden" id="exp-p1-${idx}"></div>
      `;
      questionsContainer.appendChild(card);
    });
  }

  if (currentExam.part2?.length) {
    const h = document.createElement("div");
    h.className = "part-header";
    h.textContent = `A. PHẦN II (2,0 điểm). Câu trắc nghiệm Đúng – Sai (${currentExam.part2.length} câu)`;
    questionsContainer.appendChild(h);

    currentExam.part2.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "question-card";
      card.innerHTML = `
        <div class="question-title">Câu ${idx + 1}. ${q.q}</div>
        ${figHtml(q)}
        <div>
          ${q.items.map((it, ii) => `
            <div class="tf-row" id="tf-row-${idx}-${ii}">
              <div class="tf-text"><strong>${String.fromCharCode(97 + ii)})</strong> ${it.text}</div>
              <div class="tf-choices">
                <label><input type="radio" name="p2-${idx}-${ii}" value="true" /> Đúng</label>
                <label><input type="radio" name="p2-${idx}-${ii}" value="false" /> Sai</label>
              </div>
            </div>`).join("")}
        </div>
        <div class="explain-box hidden" id="exp-p2-${idx}"></div>
      `;
      questionsContainer.appendChild(card);
    });
  }

  if (currentExam.part3?.length) {
    const h = document.createElement("div");
    h.className = "part-header";
    h.textContent = `A. PHẦN III (2,0 điểm). Câu trắc nghiệm trả lời ngắn (${currentExam.part3.length} câu)`;
    questionsContainer.appendChild(h);

    currentExam.part3.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "question-card";
      card.innerHTML = `
        <div class="question-title">Câu ${idx + 1}. ${q.q}</div>
        ${figHtml(q)}
        <input type="text" class="short-input" id="p3-input-${idx}" placeholder="Nhập đáp án..." />
        <div class="explain-box hidden" id="exp-p3-${idx}"></div>
      `;
      questionsContainer.appendChild(card);
    });
  }

  if (currentExam.part4?.length) {
    const h = document.createElement("div");
    h.className = "part-header";
    h.textContent = `B. PHẦN TỰ LUẬN (3,0 điểm - Tự đối chiếu đáp án)`;
    questionsContainer.appendChild(h);

    currentExam.part4.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "question-card";
      card.innerHTML = `
        <div class="question-title">Câu ${idx + 1}. ${q.q}</div>
        ${figHtml(q)}
        <button type="button" class="btn essay-toggle" data-idx="${idx}">Xem đáp án / Hướng dẫn giải</button>
        <div class="explain-box hidden" id="exp-p4-${idx}">${q.solution}</div>
      `;
      card.querySelector(".essay-toggle").addEventListener("click", (e) => {
        const box = document.getElementById(`exp-p4-${idx}`);
        box.classList.toggle("hidden");
        e.target.textContent = box.classList.contains("hidden") ? "Xem đáp án / Hướng dẫn giải" : "Ẩn đáp án";
      });
      questionsContainer.appendChild(card);
    });
  }
}

function normalizeAnswer(val) {
  return String(val || "").trim().toLowerCase().replace(",", ".").replace(/\s+/g, "");
}

function submitExam() {
  if (submitted) return;
  submitted = true;
  if (timerInterval) clearInterval(timerInterval);

  let p1Correct = 0;
  currentExam.part1.forEach((q, idx) => {
    const selected = document.querySelector(`input[name="p1-${idx}"]:checked`);
    const selVal = selected ? Number(selected.value) : -1;
    q.options.forEach((_, oi) => {
      const lbl = document.querySelector(`[data-p1="${idx}-${oi}"]`);
      if (oi === q.answer) lbl.classList.add("correct");
      else if (oi === selVal) lbl.classList.add("wrong");
    });
    if (selVal === q.answer) p1Correct++;
    const exp = document.getElementById(`exp-p1-${idx}`);
    exp.innerHTML = `<strong>Đáp án đúng: ${String.fromCharCode(65 + q.answer)}.</strong> ${q.explain || ""}`;
    exp.classList.remove("hidden");
  });
  const p1Score = p1Correct * 0.25;

  let p2Score = 0;
  currentExam.part2.forEach((q, idx) => {
    let rightCount = 0;
    const summary = [];
    q.items.forEach((it, ii) => {
      const selected = document.querySelector(`input[name="p2-${idx}-${ii}"]:checked`);
      const row = document.getElementById(`tf-row-${idx}-${ii}`);
      const isRight = selected && (selected.value === "true") === it.answer;
      if (isRight) { rightCount++; row.classList.add("correct"); }
      else { row.classList.add("wrong"); }
      summary.push(`${String.fromCharCode(97 + ii)}) ${it.answer ? "Đúng" : "Sai"}`);
    });
    p2Score += rightCount === 4 ? 1.0 : rightCount === 3 ? 0.5 : rightCount === 2 ? 0.25 : rightCount === 1 ? 0.1 : 0;
    const exp = document.getElementById(`exp-p2-${idx}`);
    exp.innerHTML = `<strong>Đáp án:</strong> ${summary.join(" • ")}${q.explain ? "<br/>" + q.explain : ""}`;
    exp.classList.remove("hidden");
  });

  let p3Correct = 0;
  currentExam.part3.forEach((q, idx) => {
    const input = document.getElementById(`p3-input-${idx}`);
    const userVal = normalizeAnswer(input.value);
    const accepted = q.answers.map(normalizeAnswer);
    const isRight = accepted.includes(userVal);
    input.classList.add(isRight ? "correct" : "wrong");
    if (isRight) p3Correct++;
    const exp = document.getElementById(`exp-p3-${idx}`);
    exp.innerHTML = `<strong>Đáp án đúng: ${q.answers[0]}</strong>${q.explain ? " — " + q.explain : ""}`;
    exp.classList.remove("hidden");
  });
  const p3Score = p3Correct * 0.5;

  const total = p1Score + p2Score + p3Score;
  document.getElementById("score-p1").textContent = `${p1Score.toFixed(2)} / 3,0`;
  document.getElementById("score-p2").textContent = `${p2Score.toFixed(2)} / 2,0`;
  document.getElementById("score-p3").textContent = `${p3Score.toFixed(2)} / 2,0`;
  document.getElementById("score-total").textContent = `${total.toFixed(2)} / 7,0`;

  resultBanner.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("btn-back").addEventListener("click", () => {
  if (timerInterval) clearInterval(timerInterval);
  quizView.classList.add("hidden");
  homeView.classList.remove("hidden");
});
document.getElementById("btn-home").addEventListener("click", () => {
  quizView.classList.add("hidden");
  homeView.classList.remove("hidden");
});
document.getElementById("btn-retry").addEventListener("click", () => startExam(currentExam.id));
document.getElementById("btn-submit-top").addEventListener("click", submitExam);
document.getElementById("btn-submit-bottom").addEventListener("click", submitExam);

renderHome();
