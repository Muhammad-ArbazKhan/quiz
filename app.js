// SIGNUP
function signup() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = { name, email, password };
  localStorage.setItem("user", JSON.stringify(user));

  Swal.fire("Success", "Signup Successful", "success")
    .then(() => window.location = "login.html");
}

// LOGIN
function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    Swal.fire("Success", "Login Successful", "success")
      .then(() => window.location = "dashboard.html");
  } else {
    Swal.fire("Error", "Invalid Credentials", "error");
  }
}

// START QUIZ
function startQuiz(type) {
  localStorage.setItem("quizType", type);
  window.location = "quiz.html";
}

// QUIZ DATA
let questions = [
  { q: "HTML stands for?", options: ["Hyper Text Markup Language", "Home Tool"], answer: 0 },
  { q: "CSS used for?", options: ["Styling", "Database"], answer: 0 },
  { q: "JS used for?", options: ["Logic", "Cooking"], answer: 0 }
];

let index = 0;
let score = 0;

// LOAD QUESTION
if (document.getElementById("question")) {
  loadQuestion();
}

function loadQuestion() {
  let q = questions[index];
  document.getElementById("question").innerText = q.q;

  let optHTML = "";
  q.options.forEach((opt, i) => {
    optHTML += `<button onclick="checkAnswer(${i})">${opt}</button><br>`;
  });

  document.getElementById("options").innerHTML = optHTML;
}

function checkAnswer(i) {
  if (i === questions[index].answer) {
    score++;
  }
}

function nextQuestion() {
  index++;
  if (index < questions.length) {
    loadQuestion();
  } else {
    Swal.fire("Result", `Score: ${score}/${questions.length}`, "success");
  }
}