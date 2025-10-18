const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "+",
  "{",
  "}",
  "[",
  "]",
  ":",
  ";",
  "<",
  ">",
  "?",
  "/",
  "|",
];
let password_1 = document.getElementById("password_1");
let password_2 = document.getElementById("password_2");
let isGenerated = false;

function generatePassword() {
  password_1.textContent = "";
  password_2.textContent = "";
  for (let i = 0; i < 15; i++) {
    password_1.textContent += characters[randomNumber()];
    password_2.textContent += characters[randomNumber()];
  }
  isGenerated = true;
}

function randomNumber() {
  return Math.floor(Math.random() * characters.length);
}
function copyContent(element) {
  if (isGenerated) {
    let text = element.textContent;
    navigator.clipboard.writeText(text);
    alert("text copied!!");
  }
}
