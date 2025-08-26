const questions=[
    {
        question: "What is the capital of France?",
        answers: [ {Text: "Berlin", correct: false},
             {Text: "Madrid", correct: false}, 
             {Text: "Paris", correct: true},
              {Text: "Rome", correct: false} ]
    },
    {
        question: "What is the largest planet in our solar system?",
        answers: [ {Text: "Earth", correct: false},
             {Text: "Jupiter", correct: true}, 
             {Text: "Saturn", correct: false},
              {Text: "Mars", correct: false} ]
    },
    {
        question: "What is the chemical symbol for water?",
        answers: [ {Text: "H2O", correct: true},
             {Text: "CO2", correct: false}, 
             {Text: "O2", correct: false},
              {Text: "NaCl", correct: false} ]
    },
    {
        question: "Who wrote 'To Kill a Mockingbird'?",
        answers: [ {Text: "Harper Lee", correct: true},
             {Text: "Mark Twain", correct: false}, 
             {Text: "Ernest Hemingway", correct: false},
              {Text: "F. Scott Fitzgerald", correct: false} ]
    },
    {
        question: "What is the powerhouse of the cell?",
        answers: [ {Text: "Nucleus", correct: false},
             {Text: "Mitochondria", correct: true}, 
             {Text: "Ribosome", correct: false},
              {Text: "Endoplasmic Reticulum", correct: false} ]
    },
    {
        question: "What is the main language spoken in Brazil?",
        answers: [ {Text: "Spanish", correct: false},   
                {Text: "Portuguese", correct: true}, 
                {Text: "English", correct: false},
                {Text: "French", correct: false} ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButtons = document.getElementById("next-button");
let currentQuestionIndex = 0;
let score = 0;
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButtons.innerHTML="Next";
    showQuestion();
}
function showQuestion(question) {
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex+1;
    questionElement.innerHTML=questionNo + "." + currentQuestion.question;
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.Text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}
function resetState() {
    nextButtons.style.display="none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } 
        button.disabled = true;
    });
    nextButtons.style.display = "block";
}
function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}`;
    nextButtons.innerHTML = "Restart Quiz";
    nextButtons.style.display = "block";
}
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}
nextButtons.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length ) {
        handleNextButton();
    }
    else{
        startQuiz();
        alert("Quiz completed! Your score is: " + score + "/" + questions.length);
    }
});
startQuiz();