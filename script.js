let currentUser = null;
let acertos = 0;

const questions = [
  { q: "Quem foi a pessoa que ajudou a decodificar o DNA?", a: ["Rosalind Franklin","Marie Curie","Ada Lovelace","James Watson","Francis Crick"], c: 0 },
  { q: "Em que ano o casamento homoafetivo foi regulamentado no Brasil?", a: ["2008","2011","2013","2017"], c: 2 },
  { q: "Em 2014, foi lançado o projeto 'Jovens Pesquisadoras – Ciência também é coisa de mulher!'. Qual era o objetivo desse projeto?", a: ["Fazer as jovens irem para a área das ciências","Divulgar alguma ideia elaborada por jovens na área de pesquisa","Divulgar o trabalho de jovens cientistas brasileiras, bolsistas de Produtividade em Pesquisa com menos de 40 anos"], c: 2 },
  { q: "Para que foi criado o projeto 'Escola sem Homofobia'?", a: ["Para combater o preconceito e discriminação contra pessoas LGBTQIA+ nas escolas","Para doutrinar os alunos das escolas em relação ao homossexualismo","Para ser matéria curricular nas escolas"], c: 0 },
  { q: "Diante do auge da epidemia da AIDS, qual foi a atitude da prefeitura?", a: ["Acolher e educar","Perseguir e prender","Incentivar a ida ao médico e fazer o devido tratamento"], c: 2 },
  { q: "Qual era um dos maiores desafios enfrentados por mulheres cientistas no Brasil?", a: ["Falta de interesse pessoal nas pesquisas","Desigualdade de oportunidades e falta de visibilidade no meio científico","Excesso de bolsas de pesquisa disponíveis"], c: 1 },
  { q: "Qual é a importância das paradas do orgulho LGBTQIA+ na sociedade?", a: ["Celebrar festas e entretenimento exclusivamente","Conscientizar sobre direitos, combater discriminação e visibilizar diversidade","Promover divisões entre grupos sociais"], c: 1 },
  { q: "Por que políticas de inclusão para pessoas com deficiência são essenciais?", a: ["Para cumprir formalidades legais sem efeito real","Para garantir igualdade de oportunidades, combater barreiras sociais e promover autonomia","Para separar grupos em escolas e locais de trabalho"], c: 1 }
];

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showHowToPlay() { showScreen('howto-screen'); }
function backToLogin() { showScreen('login-screen'); }
function backToMenu() { showScreen('menu-screen'); }

function showAcertos() {
  document.getElementById('acertos-count').textContent =
    `${currentUser}, você acertou ${acertos} perguntas! 🎉`;
  showScreen('acertos-screen');
}

function login() {
  const name = document.getElementById('username').value.trim();
  if (!name) return alert("Digite seu nome!");
  currentUser = name;
  acertos = 0;
  document.getElementById('playerName').textContent = currentUser;
  showScreen('menu-screen');
}

function logout() {
  currentUser = null;
  acertos = 0;
  showScreen('login-screen');
}

function drawQuestion() {
  const q = questions[Math.floor(Math.random() * questions.length)];
  const area = document.getElementById('question-area');
  const answersDiv = document.getElementById('answers');
  area.textContent = q.q;
  answersDiv.innerHTML = '';

  q.a.forEach((ans, i) => {
    const btn = document.createElement('button');
    btn.textContent = ans;
    btn.onclick = () => {
      if (i === q.c) {
        acertos++;
        alert("Acertou! 🌟");
      } else {
        alert("Errou! 😢");
      }
      drawQuestion();
    };
    answersDiv.appendChild(btn);
  });
}

function startGame() {
  showScreen('game-screen');
  drawQuestion();
}
