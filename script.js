const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    answer: 1
  },
  {
    question: "Which language is used for web development?",
    options: ["Python", "C++", "JavaScript", "Java"],
    answer: 2
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Tool Markup Language",
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "None"
    ],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.innerText = q.question;

  optionsEl.forEach((btn, index) => {
    btn.innerText = q.options[index];
    btn.classList.remove("correct", "wrong");
    btn.disabled = false;
  });
}

optionsEl.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    const correct = questions[currentQuestion].answer;

    if (index === correct) {
      btn.classList.add("correct");
      score++;
    } else {
      btn.classList.add("wrong");
      optionsEl[correct].classList.add("correct");
    }

    optionsEl.forEach(b => b.disabled = true);
  });
});

nextBtn.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionEl.innerText = "Quiz Finished!";
    document.querySelector(".options").style.display = "none";
    nextBtn.style.display = "none";
    scoreEl.innerText = "Your Score: " + score + "/" + questions.length;
  }
});

// Initialize
loadQuestion();