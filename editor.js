const questionList = document.getElementById("questionList");

// ===== RENDER QUESTIONS =====
function renderQuestions() {
  questionList.innerHTML = "";

  questions.forEach((q, index) => {
    const div = document.createElement("div");
    div.className = "question-item";

    div.innerHTML = `
      <p><strong>Q${index + 1}:</strong> ${q.question}</p>
      <p>A: ${q.choices.A}</p>
      <p>B: ${q.choices.B}</p>
      <p>C: ${q.choices.C}</p>
      <p>D: ${q.choices.D}</p>
      <p><strong>Correct:</strong> ${q.correct}</p>
      <button onclick="editQuestion(${index})">✏️ Edit</button>
      <hr/>
    `;

    questionList.appendChild(div);
  });
}

// ===== ADD QUESTION =====
function addQuestion() {
  const question = prompt("Enter question text:");
  if (!question) return;

  const A = prompt("Choice A:");
  const B = prompt("Choice B:");
  const C = prompt("Choice C:");
  const D = prompt("Choice D:");
  const correct = prompt("Correct answer (A/B/C/D):");

  questions.push({
    question,
    choices: { A, B, C, D },
    correct
  });

  renderQuestions();
}

// ===== EDIT QUESTION =====
function editQuestion(index) {
  let q = questions[index];

  q.question = prompt("Edit question:", q.question);
  q.choices.A = prompt("Edit A:", q.choices.A);
  q.choices.B = prompt("Edit B:", q.choices.B);
  q.choices.C = prompt("Edit C:", q.choices.C);
  q.choices.D = prompt("Edit D:", q.choices.D);
  q.correct = prompt("Correct answer (A/B/C/D):", q.correct);

  renderQuestions();
}

// ===== INITIAL RENDER =====
renderQuestions();
