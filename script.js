import { Easyparagraphs, mediumParagraphs, hardParagraphs } from './pragraphs.js'
let paragraphHolder = document.querySelector("#paragraph")
let overLay = document.querySelector(".overlay");
let mistakes1 = document.querySelector("#mistakes");
let accuracy1 = document.querySelector("#accuracy")
let wpm1 = document.querySelector("#wpm")
let input = document.querySelector("#input");
let time = document.querySelector("#time");
let result = document.querySelector(".result");
let showResultbtn = document.querySelector("#showResultBtn")
let typingContent = document.querySelector(".typingContent")
let restartbtn = document.querySelector("#restart");
let startBtn = document.querySelector("#startBtn");
let startOverlay = document.querySelector("#startOverlay");
let container = document.querySelector(".container")
let endTestBtn = document.querySelector("#endTest")
paragraphHolder.innerHTML = "";
let paragraphs;
let levelSelected;
let timeSelected;
let paragraph;
let lines = [];
let typedText = "";
let currentLine = 0;
let themeBtn = document.querySelector("#themeBtn");
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}
themeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){

        themeBtn.textContent="☀️";
        localStorage.setItem("theme", "dark");

    }else{

        themeBtn.textContent="🌙";
        localStorage.setItem("theme", "light");

    }
     })
function renderLines() {

    paragraphHolder.innerHTML = "";

    for (let i = currentLine; i < currentLine + 3 && i < lines.length; i++) {

        const line = document.createElement("div");
        line.className = "line";

        line.innerHTML = lines[i]
            .split("")
            .map(char => `<span>${char}</span>`)
            .join("");

        paragraphHolder.appendChild(line);
    }

}
function setParagraph() {
    if (levelSelected === "easy") {
        paragraphs = Easyparagraphs;
    }
    else if (levelSelected === "medium") {
        paragraphs = mediumParagraphs;
    }
    else {
        paragraphs = hardParagraphs;
    }
    paragraph = paragraphs[Math.floor(Math.random() * (paragraphs.length))];
    lines = paragraph
        .split(". ")
        .map(sentence => sentence.endsWith(".") ? sentence : sentence + ".");

    

}

let started = false;


let startTimer = () => {
    let i = timeSelected;
    let timer = setInterval(() => {
        i--;
        time.textContent = i;

        if (i === 0) {
            clearInterval(timer);
            calculate();

            overLay.classList.add("active")

        }
        endTestBtn.addEventListener("click", (e) => {
            console.log(e)
            clearInterval(timer);
            calculate();

            overLay.classList.add("active")
        })
    }, 1000);
}
showResultbtn.addEventListener("click", () => {
    result.style.display = "grid";
    typingContent.style.display = "none"
    overLay.classList.remove("active")
})
restartbtn.addEventListener("click", () => {
    window.location.reload();
})
input.addEventListener("input", () => {
    if (!started) {
        started = true;
        startTimer();
    }
    const letters = document.querySelectorAll("#paragraph span");
    const typed = input.value.split("");
   
    letters.forEach((span, index) => {

        span.classList.remove("correct", "wrong", "active");

        if (typed[index] == null) {

            // Not typed yet

        } else if (typed[index] === span.innerText) {

            span.classList.add("correct");

        } else {

            span.classList.add("wrong");

        }

    });
    if (typed.length === lines[currentLine].length) {

        currentLine++;
        typedText += input.value + " ";
        input.value = "";

        renderLines();

    }
    if (typed.length < letters.length) {
        letters[typed.length].classList.add("active");
    }

})

function calculate() {
    let mistakes = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] !== paragraph[i]) {
            mistakes++;
        }
    }
    mistakes1.textContent = mistakes;
   const accuracy =
    typedText.length === 0
    ? 100
    : Math.round(((typedText.length - mistakes) / typedText.length) * 100);

    accuracy1.textContent = accuracy;

    let words = typedText.length / 5;

    let secondsUsed = Number(timeSelected) - Number(time.textContent);

    let wpm = Math.round((words / secondsUsed) * 60);
    wpm1.textContent = wpm;
}

startBtn.addEventListener("click", () => {
    const time = document.querySelector("#timeSelect").value;

    const level = document.querySelector("#difficulty").value;
    timeSelected = time;
    levelSelected = level;
    startOverlay.style.display = "none";

    setParagraph();
    renderLines();
    container.style.display = "initial";
})