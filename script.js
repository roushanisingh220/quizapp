// Simple Quiz App JavaScript
const questions = [
  {
    q: "HTML ka full form kya hai?",
    options: ["HyperText Markup Language","HighText Machine Language","Hyperlinks and Text Markup","Home Tool Markup Language"],
    answer: 0
  },
  {
    q: "CSS ka kaam kya karta hai?",
    options: ["Structure dena","Styling aur layout dena","Database manage karna","Server run karna"],
    answer: 1
  },
  {
    q: "JavaScript me console.log kya karta hai?",
    options: ["Page ko reload karta hai","Console me message print karta hai","Browser ko close karta hai","File save karta hai"],
    answer: 1
  },
  {
    q: "HTTP ka full form kya hai?",
    options: ["HyperText Transfer Protocol","High Transfer Text Protocol","HyperText Transmission Program","Home Transfer Text Protocol"],
    answer: 0
  },
  {
    q: "DOM ka full form kya hai?",
    options: ["Document Object Model","Data Object Model","Desktop Object Model","Document Oriented Model"],
    answer: 0
  },
  {
    q:"Bihar ki rajdhani kaha hai",
    options:["delhi","Patna","Pune","Ranchi"],
    answer:  2
  }
];

let current = 0;
let score = 0;
const total = questions.length;

const qEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const qNumberEl = document.getElementById('q-number');
const progressBar = document.getElementById('progress-bar');
const nextBtn = document.getElementById('nextBtn');
const cutBtn = document.getElementById('cutBtn');
const restartBtn = document.getElementById('restartBtn');
const resultBox = document.getElementById('result');
const scoreText = document.getElementById('scoreText');

function startQuiz(){
  current = 0;
  score = 0;
  resultBox.style.display = 'none';
  restartBtn.style.display = 'none';
  nextBtn.style.display = 'inline-block';
  renderQuestion();
}

function renderQuestion(){
  const item = questions[current];
  qEl.textContent = item.q;
  qNumberEl.textContent = `Question ${current+1} / ${total}`;
  progressBar.style.width = `${((current)/total)*100}%`;

  // clear old options
  optionsEl.innerHTML = '';
  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.dataset.index = idx;
    btn.addEventListener('click', handleAnswer);
    optionsEl.appendChild(btn);
  });

  // disable next until answer
  nextBtn.disabled = true;
}

function handleAnswer(e){
  const selected = +e.currentTarget.dataset.index;
  const item = questions[current];
  // disable all options
  document.querySelectorAll('.option-btn').forEach(b => b.classList.add('disabled'));

  // mark correct/wrong
  if(selected === item.answer){
    e.currentTarget.classList.add('correct');
    score++;
  } else {
    e.currentTarget.classList.add('wrong');
    // highlight correct
    const correctBtn = Array.from(document.querySelectorAll('.option-btn'))
                           .find(b => +b.dataset.index === item.answer);
    if(correctBtn) correctBtn.classList.add('correct');
  }

  nextBtn.disabled = false;
}

nextBtn.addEventListener('click', ()=>{
  current++;
  if(current < total){
    renderQuestion();
  } else {
    showResult();
  }
});

function showResult(){
  progressBar.style.width = '100%';
  qNumberEl.textContent = `Completed`;
  qEl.textContent = `Quiz complete!`;
  optionsEl.innerHTML = '';
  nextBtn.style.display = 'none';
  restartBtn.style.display = 'inline-block';
  resultBox.style.display = 'block';
  scoreText.textContent = `Your score: ${score} / ${total} (${Math.round((score/total)*100)}%)`;
}

restartBtn.addEventListener('click', startQuiz);

// CUT button: clears answers and resets quiz to start (user asked: "sabko clear kar de")
cutBtn.addEventListener('click', ()=>{
  // gentle confirmation UI: quick animation + reset
  cutBtn.animate([{transform:'rotate(0deg)'},{transform:'rotate(-12deg)'},{transform:'rotate(0deg)'}],{duration:220});
  startQuiz();
});

// start initially
startQuiz();
