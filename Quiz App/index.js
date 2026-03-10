let score = 0;
let currentQuestionIndex = 0;

const nextBtn = document.querySelector(".next-button");
const btnArea = document.getElementById("answer-buttons");

const questions = [
  {
    question: "Ποιά είναι η πρωτεύουσα της Ιταλίας;",
    answers: ["Ρώμη", "Βαρκελώνη", "Μιλάνο"],
    correct: "Ρώμη",
  },
  {
    question: "Σε ποιά Ήπειρο βρίσκεται η Κροατία;",
    answers: ["Ασία", "Αφρική", "Ευρώπη"],
    correct: "Ευρώπη",
  },

  {
    question: "Σε ποιά πολή βρίσκεται ο Λευκός Πύργος;",
    answers: ["Θεσσαλονίκη", "Αθήνα", "Τρίπολη"],
    correct: "Θεσσαλονίκη",
  },
  {
    question: "Ποιο είναι το μεγαλύτερο θηλαστικό στον κόσμο;",
    answers: ["Ελέφαντας", "Γαλάζια Φάλαινα", "Καρχαρίας"],
    correct: "Γαλάζια Φάλαινα",
  },
  {
    question: "Ποιος ζωγράφισε τη 'Mona Lisa';",
    answers: ["Βαν Γκογκ", "Πικάσο", "Λεονάρντο ντα Βίντσι"],
    correct: "Λεονάρντο ντα Βίντσι",
  },
  {
    question: "Ποιος είναι ο χημικός τύπος του νερού;",
    answers: ["CO2", "H2O", "O2"],
    correct: "H2O",
  },
  {
    question: "Ποιος πλανήτης είναι γνωστός ως ο 'Κόκκινος Πλανήτης';",
    answers: ["Αφροδίτη", "Δίας", "Άρης"],
    correct: "Άρης",
  },
  {
    question: "Πόσες ηπείρους έχει η Γη;",
    answers: ["5", "6", "7"],
    correct: "7",
  },
  {
    question:
      "Ποια χώρα φιλοξένησε τους πρώτους σύγχρονους Ολυμπιακούς Αγώνες το 1896;",
    answers: ["Γαλλία", "Ελλάδα", "ΗΠΑ"],
    correct: "Ελλάδα",
  },
  {
    question: "Ποιο είναι το ψηλότερο βουνό στον κόσμο;",
    answers: ["Έβερεστ", "Κιλιμάντζαρο", "Όλυμπος"],
    correct: "Έβερεστ",
  },
  {
    question: "Ποιο όργανο του ανθρώπινου σώματος παράγει την ινσουλίνη;",
    answers: ["Συκώτι", "Πάγκρεας", "Στομάχι"],
    correct: "Πάγκρεας",
  },
];

const question = document.getElementById("question");

function showQuestion() {
  question.textContent = questions[currentQuestionIndex].question;

  questions[currentQuestionIndex].answers.forEach((answers) => {
    const btn = document.createElement("button");
    btn.textContent = answers;
    btn.addEventListener("click", () => {
      if (btn.textContent === questions[currentQuestionIndex].correct) {
        btn.style.backgroundColor = "green";
        score++;
      } else {
        btn.style.backgroundColor = "red";
      }
      const allButtons = btnArea.querySelectorAll("button");

      allButtons.forEach((b) => (b.disabled = true));
      nextBtn.hidden = false;
    });
    btnArea.appendChild(btn);
  });
}

nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    btnArea.innerHTML = "";
    nextBtn.hidden = true;
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      question.textContent =
        "Το Quiz τελείωσε! Το σκορ σου είναι: " +
        score +
        "/" +
        questions.length;
      btnArea.innerHTML = "";
      nextBtn.textContent = "Παίξε Ξανά";
    }
  } else {
    startQuiz();
  }
});

function startQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  nextBtn.textContent = "Επόμενο"; // Επαναφορά κειμένου αν το αλλάξαμε
  nextBtn.hidden = true;
  btnArea.innerHTML = "";
  showQuestion();
}

// Αντί για showQuestion(); καλούμε την εκκίνηση
startQuiz();
