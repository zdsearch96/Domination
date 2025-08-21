const firstAnswerButton = document.getElementById("firstAnswer");
const secondAnswerButton = document.getElementById("secondAnswer");
const thirdAnswerButton = document.getElementById("thirdAnswer");
const fourthAnswerButton = document.getElementById("fourthAnswer");
const checkAnswerButton = document.getElementById("checkButton");
const header = document.getElementById("question");
checkAnswerButton.innerText= "Next"
const answerButtons = [firstAnswerButton, secondAnswerButton, thirdAnswerButton, fourthAnswerButton]


const questionSet = [
    {
        question: "What is a loop used for in JavaScript?", 
        answers: [
            {text: "To repeat code.", correct: true}, 
            {text: "To declare a variable.", correct: false}, 
            {text: "To display an output.", correct: false}, 
            {text: "To write a function.", correct: false}, 
        ]
    },
        {
        question: "What is an array used for in JavaScript?", 
        answers: [
            {text: "To create a constant.", correct: false}, 
            {text: "To store a collection of variables.", correct: true}, 
            {text: "To display a box.", correct: false}, 
            {text: "To manipulate data.", correct: false}, 
        ]
    },
    {
        question: "What does addeventlistener do in JavaScript?", 
        answers: [
            {text: "Makes a button.", correct: false}, 
            {text: "To create a new div.", correct: false}, 
            {text: "To make the button unclickable.", correct: false}, 
            {text: "To attach an event handler to an element.", correct: true}, 
        ]
    },
]


let score = 0;
let currentIndex = 0; 


function displayQuestion() {
    const current = questionSet[currentIndex]
    header.textContent= current.question;
    firstAnswerButton.innerText= current.answers[0].text;
    secondAnswerButton.innerText= current.answers[1].text;
    thirdAnswerButton.innerText= current.answers[2].text;
    fourthAnswerButton.innerText= current.answers[3].text;
    answerButtons.forEach(button => button.disabled = false);
    answerButtons.forEach(button => button.style.backgroundColor = "");
    checkAnswerButton.disabled = true;
}


function handleAnswerClick(selectedIndex) {
    console.log(selectedIndex);
    const current = questionSet[currentIndex]
    const correctIndex = current.answers.findIndex(answer=>answer.correct)
    checkAnswerButton.disabled = false;
    answerButtons.forEach(button => button.disabled = true);
    answerButtons.forEach((button, index) => {
  if (index === correctIndex) {
    button.style.backgroundColor = "green";
  } else {
    button.style.backgroundColor = "red";
  }
});
    if (selectedIndex == correctIndex) {
        score++;
    }
    currentIndex++;
}


function nextQuestion() {
        const current = questionSet[currentIndex]
    if (currentIndex === 0) { ///reset the quiz if it's the first question
        score = 0;
    }

    if (currentIndex === questionSet.length) { ///if the quiz is finished, run resetQuiz
        resetQuiz();
    } else {

    checkAnswerButton.innerText= "Next"
    header.textContent= current.question;
    firstAnswerButton.innerText= current.answers[0].text;
    secondAnswerButton.innerText= current.answers[1].text;
    thirdAnswerButton.innerText= current.answers[2].text;
    fourthAnswerButton.innerText= current.answers[3].text;
    answerButtons.forEach(button => button.style.backgroundColor = "");
    answerButtons.forEach(button => button.disabled = false);
    checkAnswerButton.disabled = true;
}
}

function resetQuiz() {
    header.textContent = `Your Score: ${score}/${questionSet.length}`;
    answerButtons.forEach(button => button.innerText = "");
    checkAnswerButton.innerText= "Reset Quiz"
    currentIndex = 0;
}

firstAnswerButton.addEventListener("click", () => handleAnswerClick(0));
secondAnswerButton.addEventListener("click", () => handleAnswerClick(1));
thirdAnswerButton.addEventListener("click", () => handleAnswerClick(2));
fourthAnswerButton.addEventListener("click", () => handleAnswerClick(3));
checkAnswerButton.addEventListener("click", nextQuestion);
displayQuestion()