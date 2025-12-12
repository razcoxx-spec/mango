// stage sequence:
// 0 = initial (whole visible)
// 1 = peel visible (peels off)
// 2 = halves (two halves separate)
// 3 = quarters (4 pieces)
// 4 = seed shown
// 5 = quote shown (final)
let stage = 0;
const svg = document.getElementById('mangoSVG');
const whole = document.getElementById('whole');
const peel = document.getElementById('peel');
const halves = document.getElementById('halves');
const leftHalf = document.getElementById('leftHalf');
const rightHalf = document.getElementById('rightHalf');
const quarters = document.getElementById('quarters');
const q1 = document.getElementById('q1');
const q2 = document.getElementById('q2');
const q3 = document.getElementById('q3');
const q4 = document.getElementById('q4');
const seed = document.getElementById('seed');
const quote = document.getElementById('quote');
const restartBtn = document.getElementById('restart');

function goNext() {
  stage++;
  if (stage === 1) {
    // peel appears and slides right; whole fades a bit
    peel.classList.add('peel-on');
    whole.classList.add('whole-hidden');
    // keep whole visible underneath until next step
    setTimeout(()=>{}, 500);
  } else if (stage === 2) {
    // hide peel, show halves separated
    peel.classList.remove('peel-on');
    halves.classList.add('halves-on');
    leftHalf.classList.add('half-left-open');
    rightHalf.classList.add('half-right-open');
    whole.style.opacity = 0;
  } else if (stage === 3) {
    // hide halves, show quarters
    halves.classList.remove('halves-on');
    quarters.classList.add('quarters-on');
    q1.classList.add('q1-open');
    q2.classList.add('q2-open');
    q3.classList.add('q3-open');
    q4.classList.add('q4-open');
  } else if (stage === 4) {
    // show seed
    seed.classList.add('seed-on');
    // tiny pop animation
    seed.animate([{ transform:'translateY(10px) scale(0.95)'},{ transform:'translateY(-6px) scale(1.03)'}, { transform:'translateY(0) scale(1)'}], { duration:520, easing:'ease-out' });
  } else if (stage === 5) {
    // show quote
    quote.classList.add('show');
  } else {
    // beyond final — do nothing or restart
    stage = 5;
  }
}

// click / tap anywhere on the scene to advance (also keyboard support)
svg.addEventListener('click', goNext);
svg.addEventListener('touchstart', (e)=>{ e.preventDefault(); goNext(); }, {passive:false});
window.addEventListener('keydown', (e)=>{ if(e.key===' '|| e.key === 'Enter') goNext(); });

restartBtn.addEventListener('click', reset);

function reset(){
  stage = 0;
  peel.className = '';
  whole.className = '';
  halves.className = '';
  leftHalf.className = '';
  rightHalf.className = '';
  quarters.className = '';
  q1.className = '';
  q2.className = '';
  q3.className = '';
  q4.className = '';
  seed.className = '';
  quote.className = 'quote';
}
