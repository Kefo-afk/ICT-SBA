//random question from questions.js
var randomQuestion;

var CorrCount = 0; //#correct questions
var QCount = 1; //#questions gone through
var checked = false;

function newQuestion() {
  var randomIndex = Math.floor(Math.random() * questions.length);
  randomQuestion = questions[randomIndex];

  //send to html
  var Q = document.getElementById("Q");
  var O1 = document.getElementById("O1");
  var O2 = document.getElementById("O2");
  var O3 = document.getElementById("O3");
  var O4 = document.getElementById("O4");
  if (Q != null) {
    Q.innerHTML = randomQuestion.question;
    O1.innerHTML = randomQuestion.options[0];
    O2.innerHTML = randomQuestion.options[1];
    O3.innerHTML = randomQuestion.options[2];
    O4.innerHTML = randomQuestion.options[3];
  }

  //clear previous question
  result.innerHTML = "";
  correctans.innerHTML = "";
  checked = false;
  document.getElementById("next").disabled = true;
  document.getElementById("confirm").disabled = false;
  document.getElementById("count").innerHTML = "(" + QCount + "/10)";
}

document.addEventListener("DOMContentLoaded", function () {
  newQuestion();
});

//form validation
function validateForm(event) {
  event.preventDefault();
  // Get the selected radio button
  if (!checked) {
    checked = true;
    QCount++;
    var selectedValue = document.querySelector(
      'input[name="answer"]:checked'
    ).value;
    var result = document.getElementById("result");

    if (selectedValue == randomQuestion.answer) {
      result.innerHTML = "Correct!";
      CorrCount++;
    } else {
      result.innerHTML = "Incorrect!";
      correctans.innerHTML = "Ans: " + String.fromCharCode(65 + randomQuestion.answer) + " &nbsp ";
    }

    var nextButton = document.getElementById("next");
    var confirmButton = document.getElementById("confirm");
    confirmButton.disabled = true;

    if (QCount < 10) nextButton.disabled = false;
    if (QCount == 10) {
      document.getElementById("score").innerHTML =
        "Final score: " + CorrCount + "/10";
      nextButton.disabled = true;
    }
  }
  // Return true to allow the form to be submitted
  return true;
}
