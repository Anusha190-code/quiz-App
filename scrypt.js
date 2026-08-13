const questions = [

{
question:"Which language is used for web development?",
options:[
"Python",
"JavaScript",
"C",
"Java"
],
answer:"JavaScript"
},


{
question:"Which data structure follows FIFO?",
options:[
"Stack",
"Queue",
"Tree",
"Graph"
],
answer:"Queue"
},


{
question:"Which company developed Java?",
options:[
"Microsoft",
"Google",
"Sun Microsystems",
"Apple"
],
answer:"Sun Microsystems"
},


{
question:"HTML stands for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Transfer Language",
"Home Tool Markup Language"
],
answer:"Hyper Text Markup Language"
}


];


let currentQuestion=0;
let score=0;
let time=30;
let timer;


const question=document.getElementById("question");
const options=document.getElementById("options");
const next=document.getElementById("next-btn");



function loadQuestion(){

clearInterval(timer);

time=30;

startTimer();


let q=questions[currentQuestion];


document.getElementById("question-number")
.innerHTML=
`Question ${currentQuestion+1}/${questions.length}`;


question.innerHTML=q.question;


options.innerHTML="";


q.options.forEach(option=>{


let button=document.createElement("button");

button.innerHTML=option;


button.onclick=()=>{

if(option==q.answer){

score++;

button.style.background="green";

}

else{

button.style.background="red";

}


document.querySelectorAll("#options button")
.forEach(btn=>btn.disabled=true);


};


options.appendChild(button);


});


updateProgress();

}



function startTimer(){


timer=setInterval(()=>{


time--;

document.getElementById("timer")
.innerHTML=
"Time: "+time;


if(time==0){

clearInterval(timer);
next.click();

}


},1000);


}




function updateProgress(){

let value=
((currentQuestion)/questions.length)*100;


document.getElementById("progress-bar")
.style.width=value+"%";


}



next.onclick=()=>{


currentQuestion++;


if(currentQuestion < questions.length){

loadQuestion();

}

else{

showResult();

}


};



function showResult(){


document.getElementById("quiz-box")
.classList.add("hide");


document.getElementById("result")
.classList.remove("hide");


document.getElementById("score")
.innerHTML=
`Your Score: ${score}/${questions.length}`;


}



function restartQuiz(){

currentQuestion=0;
score=0;


document.getElementById("result")
.classList.add("hide");


document.getElementById("quiz-box")
.classList.remove("hide");


loadQuestion();


}



loadQuestion();

