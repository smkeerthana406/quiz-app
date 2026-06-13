const quiz = [
  {
    q: "HTML full form?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks Text"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    q: "CSS use for?",
    options: ["Design", "Logic", "Database"],
    answer: "Design"
  },
  {
    q: "JavaScript use for?",
    options: ["Styling", "Logic", "Painting"],
    answer: "Logic"
  },
  {
    q: "Which tag used for image?",
    options: ["<img>", "<image>", "<pic>"],
    answer: "<img>"
  },
  {
    q: "Which symbol used for class in CSS?",
    options: [".", "#", "*"],
    answer: "."
  },
  {
    q: "Which is programming language?",
    options: ["HTML", "CSS", "JavaScript"],
    answer: "JavaScript"
  },
  {
    q: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Applied Program Internet",
      "App Plugin Interface"
    ],
    answer: "Application Programming Interface"
  },
  {
    q: "Which company created JavaScript?",
    options: ["Netscape", "Google", "Microsoft"],
    answer: "Netscape"
  }
];

let current = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerText = quiz[current].q;

  let html = "";

  quiz[current].options.forEach(opt => {
    html += `<button class="option-btn" onclick="checkAnswer(this, '${opt}')">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = html;
}

function checkAnswer(btn, selected) {
  let buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(b => b.disabled = true);

  if (selected === quiz[current].answer) {
    btn.style.background = "#2ecc71";
    btn.style.color = "white";
    score++;
  } else {
    btn.style.background = "#e74c3c";
    btn.style.color = "white";

    buttons.forEach(b => {
      if (b.innerText === quiz[current].answer) {
        b.style.background = "#2ecc71";
        b.style.color = "white";
      }
    });
  }
}

function nextQuestion() {
  current++;

  if (current < quiz.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz-box").innerHTML =
      "<h3>🎉 Quiz Finished!</h3>";

    document.getElementById("score").innerText =
      "Your Score: " + score + "/" + quiz.length;
  }
}

loadQuestion();
