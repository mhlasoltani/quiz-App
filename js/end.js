const score = JSON.parse(localStorage.getItem("score"));
const scoreEle = document.querySelector("p");
const input = document.querySelector("input");
const saveButton = document.querySelector("button");
const highScores = JSON.parse(localStorage.getItem("highScores")) || [];
scoreEle.innerText = score;

const saveHandler = () => {
  const userName = input.value.trim();
  if (!userName || !score) {
    alert("Invalid username or score");
  } else {
    const finalScore = { name: userName, score };
    highScores.push(finalScore);
    highScores.sort((a, b) => b.score - a.score);
    highScores.splice(10);
    localStorage.setItem("highScores", JSON.stringify(highScores));
    localStorage.removeItem("score");
    window.location.assign("/");
  }
};

saveButton.addEventListener("click", saveHandler);
