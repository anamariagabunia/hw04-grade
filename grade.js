// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}
const status = score >= 51 ? "passed" : "not passed";
let message;
switch (grade) {
  case "A":
    message = "Top shelf.";
    break;
  case "B":
    message = "Close enough.";
    break;
  case "C":
    message = "Still in the game.";
    break;
  case "D":
    message = "Thin ice.";
    break;
  case "E":
    message = "51 club.";
    break;
  case "F":
    message = "Plot twist needed.";
    break;
  default:
    message = "Off the map.";
    break;
}
console.log(`Score: ${score}, Grade: ${grade}, Status: ${status}, Message: ${message}`);
