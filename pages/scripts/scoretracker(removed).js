var CorrCount = 0;
var QCount = 0;

/*
function scoreTracker() {
  document.getElementById("score").innerHTML = CorrCount + "/" + QCount;
  console.log(CorrCount);
  console.log(QCount);
  console.log("function is called");
}
*/

function scoreTracker() {
  document.getElementById("count").innerHTML = "(" + QCount + "/30)";
}
function enableButton() {
  console.log("called");
  var confirm = document.getElementById("confirm");
  var next = document.getElementById("next");

  confirm.disabled = true;
  next.disabled = false;
}

function disableButton() {
  var confirm = document.getElementById("confirm");
  var next = document.getElementById("next");

  confirm.disabled = false;
  next.disabled = true;
}
