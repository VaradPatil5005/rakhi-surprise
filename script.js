const PASSWORD = 'varad';
const keyboard = document.getElementById('keyboard');
const dots = document.getElementById('passwordDots');
const passwordMessage = document.getElementById('passwordMessage');
const welcomeModal = document.getElementById('welcomeModal');
const lockScreen = document.getElementById('lockScreen');
const siteContent = document.getElementById('siteContent');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicText = document.getElementById('musicText');
const musicIcon = document.getElementById('musicIcon');
let entered = '';
let unlocked = false;

const KEYBOARD_ROWS = [
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L'],
  ['Z','X','C','V','B','N','M']
];

KEYBOARD_ROWS.forEach(row => {
  const rowEl = document.createElement('div');
  rowEl.className = 'keyboard-row';
  row.forEach(letter => {
    const key = document.createElement('button');
    key.type = 'button'; key.className = 'key'; key.textContent = letter;
    key.addEventListener('click', () => addLetter(letter));
    rowEl.appendChild(key);
  });
  keyboard.appendChild(rowEl);
});

function drawDots() {
  dots.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const dot = document.createElement('span');
    if (i < entered.length) dot.classList.add('filled');
    dots.appendChild(dot);
  }
}
function addLetter(letter) {
  if (unlocked || entered.length >= PASSWORD.length) return;
  entered += letter.toLowerCase(); drawDots(); passwordMessage.textContent = '';
  if (entered.length === PASSWORD.length) setTimeout(checkPassword, 220);
}
function checkPassword() {
  if (entered === PASSWORD) {
    unlocked = true; passwordMessage.textContent = 'Correct! Your surprise is opening… 💖';
    setTimeout(() => welcomeModal.showModal(), 460);
  } else {
    passwordMessage.textContent = 'Arre sister, brother ka naam bhi bhool gaye? 😄 Try again!';
    entered = ''; drawDots();
  }
}
document.getElementById('clearPassword').addEventListener('click', () => { if (!unlocked) { entered = ''; drawDots(); passwordMessage.textContent = ''; } });
drawDots();

document.getElementById('enterSurprise').addEventListener('click', () => {
  welcomeModal.close(); lockScreen.classList.add('is-hidden'); siteContent.classList.remove('is-hidden');
  siteContent.scrollIntoView({behavior:'instant'}); createPetals(24); tryPlayMusic();
});

document.getElementById('startJourney').addEventListener('click', () => document.getElementById('memories').scrollIntoView({behavior:'smooth'}));
document.getElementById('replay').addEventListener('click', () => document.getElementById('home').scrollIntoView({behavior:'smooth'}));

function tryPlayMusic() {
  if (!bgMusic.querySelector('source')) return;
  bgMusic.play().then(() => setMusicState(true)).catch(() => setMusicState(false));
}
function setMusicState(playing) { musicToggle.classList.toggle('playing', playing); musicToggle.setAttribute('aria-pressed', String(playing)); musicText.textContent = playing ? 'Playing' : 'Music'; musicIcon.textContent = playing ? '♫' : '♪'; }
musicToggle.addEventListener('click', () => {
  if (!bgMusic.querySelector('source')) { alert('Add your permitted music file as assets/music.mp3 first. The button is ready for it!'); return; }
  if (bgMusic.paused) bgMusic.play().then(() => setMusicState(true)); else { bgMusic.pause(); setMusicState(false); }
});

const rasmalai = document.getElementById('rasmalai'); const rasmalaiStatus = document.getElementById('rasmalaiStatus'); let bites = 0;
const biteMessages = ['1 bite taken. Very tasty choice! 😋','2 bites taken. Bhai says: save some for me!','3 bites taken. Rasmalai danger level: high!','4 bites taken. Officially approved by the best sisters! 💛','Rasmalai finished! But sister-brother love is unlimited. 💖'];
rasmalai.addEventListener('click', () => { bites++; rasmalai.classList.remove('tapped'); void rasmalai.offsetWidth; rasmalai.classList.add('tapped'); rasmalaiStatus.textContent = biteMessages[Math.min(bites - 1, biteMessages.length - 1)]; createBurst(rasmalai); });

document.getElementById('wishButton').addEventListener('click', (event) => { const wishes = ['Wish noted! Your brother will try his absolute best. ✨','Approved—unless it involves finishing all of Varad’s snacks. 😄','May your wishes be as beautiful as your smile. 💖','Your Rakhi wish has been sent directly to the “best brother” department.']; document.getElementById('wishResult').textContent = wishes[Math.floor(Math.random() * wishes.length)]; createBurst(event.currentTarget); });

document.querySelectorAll('.joke-card').forEach(card => card.addEventListener('click', () => card.classList.toggle('open')));

const modal = document.getElementById('photoModal'); const preview = document.getElementById('photoPreview'); const photoLabel = document.getElementById('photoLabel');
document.querySelectorAll('.photo-card').forEach(card => card.addEventListener('click', () => {
  const alreadyRevealed = card.classList.contains('revealed');
  if (!alreadyRevealed) {
    card.classList.add('revealed', 'pop');
    createBurst(card);
    setTimeout(() => card.classList.remove('pop'), 500);
  }
  const src = card.dataset.photo; preview.src = src; preview.alt = card.dataset.label; photoLabel.textContent = card.dataset.label; modal.showModal();
}));
document.getElementById('closePhoto').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });

function createPetals(count) { const layer = document.querySelector('.petal-layer'); for (let i=0;i<count;i++) { const petal = document.createElement('i'); petal.className='petal'; petal.style.left = Math.random()*100+'vw'; petal.style.setProperty('--drift', (Math.random()*180-90)+'px'); petal.style.animationDuration = (5+Math.random()*6)+'s'; petal.style.animationDelay = (Math.random()*2)+'s'; layer.appendChild(petal); setTimeout(() => petal.remove(), 13000); } }
function createBurst(anchor) { const rect = anchor.getBoundingClientRect(); for(let i=0;i<10;i++){ const p=document.createElement('i'); p.className='petal'; p.style.position='fixed'; p.style.zIndex='30'; p.style.left=(rect.left+rect.width/2)+'px'; p.style.top=(rect.top+rect.height/2)+'px'; p.style.setProperty('--drift',(Math.random()*260-130)+'px'); p.style.animationDuration=(.65+Math.random()*.55)+'s'; document.body.appendChild(p); setTimeout(()=>p.remove(),1600); } }
