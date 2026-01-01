let current = 0;
let score = 0;

// Video link for wrong answers
const videoLink = "https://youtu.be/bYBil33k27I";

const questions = [
  {
    q: "What triggers the production of breast milk in a breastfeeding mother?",
    options: ["The baby's crying", "A hormone called prolactin", "A hormone called adrenaline", "Increased sleep during the day"],
    correct: "A hormone called prolactin",
    explanation: "Prolactin signals the mammary glands to make breast milk."
  },
  {
    q: "Which hormone is mainly responsible for milk let-down (the release of milk)?",
    options: ["Oxytocin", "Insulin", "Thyroxine", "Melatonin"],
    correct: "Oxytocin",
    explanation: "Oxytocin causes muscle contractions that push milk through the ducts to the nipple."
  },
  {
    q: "Exclusive breastfeeding is recommended for how long according to WHO guidelines?",
    options: ["2 weeks", "3 months", "6 months", "12 months"],
    correct: "6 months",
    explanation: "WHO and UNICEF recommend exclusive breastfeeding for the first 6 months of life."
  },
  {
    q: "What indicates a good latch when a baby feeds?",
    options: ["Only the nipple is in the baby's mouth", "Larger portion of the areola in baby's mouth", "The baby is noisy and pulling away", "No movement from the baby"],
    correct: "Larger portion of the areola in baby's mouth",
    explanation: "A deep latch — with more areola — helps efficient milk transfer and reduces discomfort."
  },
  {
    q: "Besides milk production, what else does oxytocin help with?",
    options: ["Increasing appetite", "Strengthening the mother-baby emotional bond", "Improving eyesight", "Enhancing baby's sleep quality"],
    correct: "Strengthening the mother-baby emotional bond",
    explanation: "Oxytocin encourages emotional attachment between mother and baby."
  },
  {
    q: "When does breast milk production usually increase the most after birth?",
    options: ["Immediately after delivery", "Within 24 hours", "Around day 2-3", "After 2 weeks"],
    correct: "Around day 2-3",
    explanation: "Mature milk 'comes in' around day 2-3 as prolactin levels rise and the baby feeds frequently."
  },
  {
    q: "What mainly stimulates the release of prolactin during breastfeeding?",
    options: ["Watching the baby", "Baby's suckling at the breast", "Holding the baby", "Drinking more water"],
    correct: "Baby's suckling at the breast",
    explanation: "Suckling sends signals to the brain to release prolactin, which produces milk."
  },
  {
    q: "Oxytocin causes which of the following?",
    options: ["Milk to be produced", "Milk to be stored", "Milk to be released (let-down)", "Milk to change color"],
    correct: "Milk to be released (let-down)",
    explanation: "Oxytocin makes the tiny muscles around milk glands contract — pushing milk out."
  },
  {
    q: "Which statement best describes breast milk production?",
    options: ["Milk production is fixed and doesn't change", "Milk production decreases with more feeding", "Milk production increases with frequent feeding", "Milk production only depends on the mother's diet"],
    correct: "Milk production increases with frequent feeding",
    explanation: "More suckling → more prolactin → more milk. This is the demand-supply rule."
  },
  {
    q: "Which hormone supports bonding during breastfeeding?",
    options: ["Cortisol", "Oxytocin", "Progesterone", "Estrogen"],
    correct: "Oxytocin",
    explanation: "Oxytocin supports emotional bonding and relaxation."
  }
];

function updateProgress() {
  const progress = (current / questions.length) * 100;
  document.getElementById("progress-bar").style.width = progress + "%";
}

function loadQuestion() {
  updateProgress();
  document.getElementById("msg").innerText = "";
  document.getElementById("next").style.display = "none";
  document.getElementById("videoBtn").style.display = "none";

  const q = questions[current];
  document.getElementById("question").innerText = `Question ${current + 1}: ${q.q}`;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(btn, opt);
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(btn, answer) {
  const q = questions[current];
  const allBtns = document.querySelectorAll("#answers button");
  allBtns.forEach(b => b.disabled = true);

  if (answer === q.correct) {
    btn.className = "correct";
    document.getElementById("msg").innerText = "Correct";
    score += 1;
    document.getElementById("next").style.display = "block";
  } else {
    btn.className = "wrong";
    document.getElementById("msg").innerText = q.explanation;
    document.getElementById("videoBtn").style.display = "block";
    document.getElementById("next").style.display = "block";
  }
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".box").innerHTML = `
      <h2>Exam Completed</h2>
      <p>Your Score: ${score} out of ${questions.length}</p>
    `;
  }
}

function openVideo() {
  window.open(videoLink, "_blank");
}

// Load the first question
loadQuestion();
