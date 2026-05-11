function showSection(id){
  document.querySelectorAll('section').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ЧАТ
function openChat(){document.getElementById('chatModal').style.display='flex';}
function closeChat(){document.getElementById('chatModal').style.display='none';}

function getBotReply(text){
  if(text.includes("лес")) return "Леса дают кислород 🌳";
  if(text.includes("океан")) return "Океан производит воздух 🌊";
  if(text.includes("город")) return "Город можно сделать экологичным 🏙️";
  return "Береги природу 🌍";
}

function sendMessage(){
  const input=document.getElementById('userInput');
  const box=document.getElementById('chatBox');

  const text=input.value;
  if(!text) return;

  box.innerHTML+=`<div class="chat-msg user">${text}</div>`;

  setTimeout(()=>{
    box.innerHTML+=`<div class="chat-msg bot">${getBotReply(text)}</div>`;
  },500);

  input.value='';
}

// КВИЗ ДЛЯ МОДУЛЕЙ
const quizzes={
  forest:[
    {q:"Как создаётся кислород?",a:["Дыхание","Фотосинтез"],c:1},
    {q:"Сколько леса исчезает?",a:["5 полей","27 полей"],c:1}
  ],
  ocean:[
    {q:"Кто даёт кислород?",a:["Планктон","Камни"],c:0}
  ],
  city:[
    {q:"Что экономит энергию?",a:["LED","Лампы"],c:0}
  ]
};

let currentQuiz=[];
let index=0,score=0;

function startQuiz(type){
  currentQuiz=quizzes[type];
  index=0;
  score=0;
  showSection('quiz');
  loadQuestion();
}

function loadQuestion(){
  const q=currentQuiz[index];
  const c=document.getElementById('quiz-container');

  c.innerHTML=`<h3>${q.q}</h3><div id='answers'></div>`;

  q.a.forEach((a,i)=>{
    const b=document.createElement('button');
    b.textContent=a;
    b.onclick=()=>selectAnswer(i,b);
    document.getElementById('answers').appendChild(b);
  });
}

function selectAnswer(i,btn){
  const q=currentQuiz[index];
  const buttons=document.querySelectorAll('#answers button');

  buttons.forEach(b=>b.disabled=true);

  if(i===q.c){btn.classList.add('correct');score++;}
  else{btn.classList.add('wrong');buttons[q.c].classList.add('correct');}
}

function nextQuestion(){
  index++;
  if(index<currentQuiz.length) loadQuestion();
  else document.getElementById('result').textContent=`Результат: ${score}`;
}