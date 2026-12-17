
const questions = [
  {
    question: "Waar kwam Socrates vandaan?",
    answers: ["Rome", "Athene", "Sparta"],
    correct: 1
  },
  {
    question: "Wie was een leerling van Socrates?",
    answers: ["Plato", "Aristoteles", "Pythagoras"],
    correct: 0
  },
  {
    question: "Wat kenmerkt de Socratische methode?",
    answers: ["Vragen stellen", "Uit het hoofd leren", "Niet discussiëren"],
    correct: 0
  },
  {
    question: "In welk jaar stierf Socrates?",
    answers: ["399 v.Chr.", "469 v.Chr.", "100 v.Chr."],
    correct: 0
  },
  {
    question: "Wat onderzocht Socrates?",
    answers: ["Alleen wiskunde", "Goed en rechtvaardig leven", "Alleen handel"],
    correct: 1
  }
];

const questionElement = document.getElementById("question");

if (questionElement) {
  let current = 0;
  let score = 0;
  let answered = false;

  const answersElement = document.getElementById("answers");
  const feedback = document.getElementById("feedback");
  const next = document.getElementById("next");
  const result = document.getElementById("result");

  function showQuestion() {
    answered = false;
    const item = questions[current];
    questionElement.textContent = item.question;
    answersElement.innerHTML = "";
    feedback.textContent = "";
    next.disabled = true;

    item.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.textContent = answer;

      button.addEventListener("click", () => {
        if (answered) return;
        answered = true;

        if (index === item.correct) {
          score++;
          feedback.textContent = "Goed antwoord!";
        } else {
          feedback.textContent = "Helaas, het juiste antwoord is: " +
            item.answers[item.correct];
        }

        [...answersElement.children].forEach(b => b.disabled = true);
        next.disabled = false;
      });

      answersElement.appendChild(button);
    });
  }

  next.addEventListener("click", () => {
    current++;

    if (current < questions.length) {
      showQuestion();
    } else {
      questionElement.textContent = "Quiz afgerond!";
      answersElement.innerHTML = "";
      feedback.textContent = "";
      next.hidden = true;
      result.textContent = `Je hebt ${score} van de ${questions.length} punten gehaald!`;
    }
  });

  showQuestion();
}
