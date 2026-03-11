const quizData = {
  gk: [
    { question: "Capital of India?", answers: ["Mumbai","Delhi","Chennai","Kolkata"], correct: 1 },
    { question: "Largest planet?", answers: ["Earth","Mars","Jupiter","Saturn"], correct: 2 },
    { question: "National animal of India?", answers: ["Lion","Elephant","Tiger","Leopard"], correct: 2 },
    { question: "How many continents?", answers: ["5","6","7","8"], correct: 2 },
    { question: "Fastest land animal?", answers: ["Tiger","Cheetah","Lion","Horse"], correct: 1 },
    { question: "Smallest ocean?", answers: ["Atlantic","Indian","Pacific","Arctic"], correct: 3 },
    { question: "Currency of Japan?", answers: ["Won","Yen","Dollar","Peso"], correct: 1 },
    { question: "Who discovered gravity?", answers: ["Newton","Einstein","Galileo","Tesla"], correct: 0 },
    { question: "Largest desert?", answers: ["Sahara","Gobi","Thar","Kalahari"], correct: 0 },
    { question: "Which gas do plants use?", answers: ["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"], correct: 2 }
  ],

  tech: [
    { question: "Which language runs in browser?", answers: ["Java","Python","JavaScript","C++"], correct: 2 },
    { question: "HTML stands for?", answers: ["Hyper Text Markup Language","High Text Machine Language","Hyperlinks Text Mark","None"], correct: 0 },
    { question: "CSS is used for?", answers: ["Styling","Programming","Database","Networking"], correct: 0 },
    { question: "Binary uses base?", answers: ["2","8","10","16"], correct: 0 },
    { question: "CPU stands for?", answers: ["Central Process Unit","Central Processing Unit","Computer Personal Unit","None"], correct: 1 },
    { question: "RAM is?", answers: ["Permanent","Temporary","External","Optical"], correct: 1 },
    { question: "First computer virus?", answers: ["ILOVEYOU","Brain","WannaCry","Trojan"], correct: 1 },
    { question: "Shortcut copy?", answers: ["Ctrl+C","Ctrl+V","Ctrl+X","Ctrl+Z"], correct: 0 },
    { question: "Android is based on?", answers: ["Linux","Windows","iOS","Unix"], correct: 0 },
    { question: "1 KB = ?", answers: ["100 Bytes","512 Bytes","1024 Bytes","2048 Bytes"], correct: 2 }
  ],

  movies: [
    { question: "Who played Iron Man?", answers: ["Chris Evans","Robert Downey Jr.","Chris Hemsworth","Tom Holland"], correct: 1 },
    { question: "Which movie has Elsa?", answers: ["Frozen","Moana","Tangled","Brave"], correct: 0 },
    { question: "Director of Avatar?", answers: ["James Cameron","Nolan","Spielberg","Russo"], correct: 0 },
    { question: "Harry Potter's school?", answers: ["Hogwarts","Beauxbatons","Durmstrang","Ilvermorny"], correct: 0 },
    { question: "Fast & Furious hero?", answers: ["Vin Diesel","The Rock","Paul Walker","Jason Statham"], correct: 0 },
    { question: "Marvel villain with stones?", answers: ["Loki","Thanos","Ultron","Red Skull"], correct: 1 },
    { question: "Titanic release year?", answers: ["1995","1997","1999","2001"], correct: 1 },
    { question: "Spider-Man actor (MCU)?", answers: ["Tobey","Andrew","Tom Holland","Garfield"], correct: 2 },
    { question: "Batman city?", answers: ["Metropolis","Gotham","Star City","Central City"], correct: 1 },
    { question: "Disney lion movie?", answers: ["Jungle Book","Lion King","Madagascar","Ice Age"], correct: 1 }
  ]
};

let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

function startQuiz() {
  const selectedGenre = document.getElementById("genreSelect").value;

  questions = [...quizData[selectedGenre]];
  questions.sort(() => Math.random() - 0.5);

  currentQuestion = 0;
  score = 0;

  document.getElementById("startScreen").style.display = "none";
  document.getElementById("quizScreen").style.display = "block";

  showQuestion();
}

function showQuestion() {
  answered = false;

  const q = questions[currentQuestion];
  questionEl.innerText = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.innerText = answer;
    btn.className = "answer-btn";
    btn.onclick = () => selectAnswer(index, btn);
    answersEl.appendChild(btn);
  });
}

function selectAnswer(index, btn) {
  if (answered) return;

  answered = true;
  const correctIndex = questions[currentQuestion].correct;

  if (index === correctIndex) {
    score++;
    btn.style.background = "lightgreen";
  } else {
    btn.style.background = "salmon";
  }

  const buttons = answersEl.children;
  buttons[correctIndex].style.background = "lightgreen";
}

nextBtn.onclick = () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionEl.innerText = `Your score: ${score}/${questions.length}`;
    answersEl.innerHTML = "";
    nextBtn.style.display = "none";
  }
};