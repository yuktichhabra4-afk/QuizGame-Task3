let currentQuestion=0;
let score=0;
let timer;
let timeLeft=15;
let filteredQuiz = [];
let questions = [];

const quizBox =
document.getElementById("quiz-box");

const resultBox =
document.getElementById("result-box");

const questionEl =
document.getElementById("question");

const optionsEl =
document.getElementById("options");

const nextBtn =
document.getElementById("nextBtn");

const timeEl =
document.getElementById("time");

const timeBox =
document.getElementById("timerBox");

const homeBtn =
document.getElementById("homeBtn");

const restartBtn =
document.getElementById("restartBtn");

function initializeQuestions() {
  const selectedCategory = localStorage.getItem("selectedCategory");
  const selectedDifficulty = localStorage.getItem("selectedDifficulty");

  questions = questionBank.filter(q =>
    (selectedCategory === "all" || q.category === selectedCategory) &&
    (selectedDifficulty === "all" || q.difficulty === selectedDifficulty)
  );
}

function generateQuiz() {
  const shuffled =
    shuffleArray([...questions]);

  filteredQuiz =
    shuffled.slice(0, 10);

  currentQuestion = 0;
}

function loadQuestion(){
clearInterval(timer);
startTimer();

const q=filteredQuiz[currentQuestion];

questionEl.innerText=q.question;

optionsEl.innerHTML="";

const shuffledOptions = shuffleArray([...q.options]);

shuffledOptions.forEach(option=>{

const btn=document.createElement("button");

btn.innerText=option;

btn.classList.add("option-btn");

btn.onclick=()=>selectAnswer(option);

optionsEl.appendChild(btn);

});
}

function selectAnswer(answer){
const correctAnswer = filteredQuiz[currentQuestion].answer;

if(answer === correctAnswer){
score++;
}

Array.from(optionsEl.children).forEach(btn => {
btn.disabled = true;

if(btn.innerText === correctAnswer){
btn.classList.add("correct");
}
if(btn.innerText === answer && answer !== correctAnswer){
btn.classList.add("incorrect");
}
});
}

function startTimer(){

clearInterval(timer);

timeLeft=15;

timeEl.innerText=timeLeft;

updateTimerColor();

timer=setInterval(()=>{

timeLeft--;

timeEl.innerText=timeLeft;

updateTimerColor();

if(timeLeft<=0){

clearInterval(timer);

currentQuestion++;

if(currentQuestion<filteredQuiz.length){
loadQuestion();
}
else{
showResult();
}

}

},1000);

}

function updateTimerColor(){

if(timeLeft>10){

timeBox.style.background="green";

}
else if(timeLeft>5){

timeBox.style.background="orange";

}
else{

timeBox.style.background="red";

}

}

function showResult(){

clearInterval(timer);

quizBox.classList.add("hidden");

resultBox.classList.remove("hidden");

document.getElementById("scoreText")
.innerText =
`Your Score: ${score}/${filteredQuiz.length}`;

saveScore(score);
}

function restartQuiz(){

location.href = "Index.html";

}

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion<filteredQuiz.length){
loadQuestion();
}
else{
showResult();
}

});

homeBtn.addEventListener("click", () => {
  clearInterval(timer);
  window.location.href = "Index.html";
});

restartBtn.addEventListener("click", () => {
  location.reload();
});

initializeQuestions();
generateQuiz();
loadQuestion();
