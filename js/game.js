import formatData from "./helper.js";

const scoreText = document.getElementById("score");
const questionText = document.getElementById("question-text");
const answerList = document.querySelectorAll(".answer-text");
const loader = document.getElementById("loader");
const container = document.getElementById("container");
const nextButton = document.getElementById("next-button");
const finishButton = document.getElementById("finish-button");
const questionNum = document.getElementById("question-number");
const level = localStorage.getItem("level") || "medium";
const errorText = document.querySelector("h4");

let formattedData = null;
let questionIndex = 0;
let score = 0;
let correctAnswer = null;
const CURRECT_BONUS = 10;
let isAccepted = true;

const URL = `https://opentdb.com/api.php?amount=10&difficulty=${level}&type=multiple`;
const fetchData = async () => {
  try {
    const response = await fetch(URL);
    const json = await response.json();
    formattedData = formatData(json.results);
    start();
  } catch (err) {
    loader.style.display = "none";
    errorText.style.display = "block";
  }
};

const start = () => {
  showQuestion();
  loader.style.display = "none";
  container.style.display = "block";
};

const showQuestion = () => {
  questionNum.innerText = questionIndex + 1;
  const { question, answers, correctAnswerIndex } =
    formattedData[questionIndex];
  correctAnswer = correctAnswerIndex;
  console.log(correctAnswer);
  questionText.innerText = question;
  answerList.forEach((button, index) => {
    button.innerText = answers[index];
  });
};

const checkAnswer = (event, index) => {
  if (!isAccepted) return;
  isAccepted = false;
  const isCorrect = index === correctAnswer ? true : false;
  if (isCorrect) {
    event.target.classList.add("correct");
    score += CURRECT_BONUS;
    scoreText.innerText = score;
  } else {
    event.target.classList.add("incorrect");
    answerList[correctAnswer].classList.add("correct");
  }
};

const nextHandler = () => {
  questionIndex++;
  if (questionIndex < formattedData.length) {
    isAccepted = true;
    removeclass();
    showQuestion();
  } else {
    finishHandler();
  }
};

const removeclass = () => {
  answerList.forEach((button) => (button.className = "answer-text"));
};

const finishHandler = () => {
  localStorage.setItem("score", JSON.stringify(score));
  window.location.assign("./end.html");
};

nextButton.addEventListener("click", nextHandler);
finishButton.addEventListener("click", finishHandler);
window.addEventListener("load", fetchData);
answerList.forEach((button, index) => {
  button.addEventListener("click", (event) => checkAnswer(event, index));
});
