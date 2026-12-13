// Primary vinyl sleeve followed by three alternate editions.
const images = [
  {
    src: 'assets/porcelain.webp',
    back: 'assets/porcelain-back.webp',
    alt: 'A porcelain clockwork rabbit climbs out of a red and cobalt milk carton beneath an iridescent moth.',
    backAlt: 'The matching reverse sleeve, with the porcelain rabbit seen from behind and the unreleased track titles obscured.',
    label: 'MILK!'
  },
  {
    src: 'assets/bunny.webp',
    back: 'assets/bunny-back.webp',
    alt: 'A chrome mechanical rabbit leaps above an explosion of white liquid in darkness.',
    backAlt: 'The reverse sleeve of THE ENGINE, a dark flash-photographed scene with milk, a moth and a brass wind-up key.',
    label: 'THE ENGINE'
  },
  {
    src: 'assets/collision.webp',
    back: 'assets/collision-back.webp',
    alt: 'A cut-and-paste milk packaging collage with a chrome rabbit and vivid graphic fragments.',
    backAlt: 'The reverse sleeve of THE COLLISION, a chaotic photocopied product packaging collage.',
    label: 'THE COLLISION'
  },
  {
    src: 'assets/plush.webp',
    back: 'assets/plush-back.webp',
    alt: 'A white mechanical plush rabbit floats amid a chaotic blue and red collage.',
    backAlt: 'The reverse sleeve of THE SPECIMEN, a cobalt blue toy laboratory collage with the plush clockwork bunny.',
    label: 'THE SPECIMEN'
  }
];
let current = 0;
let backVisible = false;
let timer;
const art = document.querySelector('#artwork');
const backArt = document.querySelector('#back-artwork');
const sleeve = document.querySelector('#sleeve');
const frontFace = document.querySelector('#front-face');
const backFace = document.querySelector('#back-face');
const status = document.querySelector('#status');
const turn = document.querySelector('#switch');
const motion = document.querySelector('#motion');
const label = document.querySelector('.art-label');
let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Preload each pair so the reverse face is ready when the viewer flips it.
const preloaded = images.flatMap(({src, back}) => [src, back]).map(src => {
  const image = new Image();
  image.src = src;
  return image;
});

function setMotion() {
  document.body.classList.toggle('no-motion', reduced);
  motion.textContent = reduced ? 'MOTION OFF' : 'MOTION ON';
  motion.setAttribute('aria-pressed', String(reduced));
}
function setFace(back) {
  backVisible = back;
  sleeve.classList.toggle('is-back', back);
  frontFace.setAttribute('aria-hidden', String(back));
  backFace.setAttribute('aria-hidden', String(!back));
  turn.setAttribute('aria-pressed', String(back));
  turn.setAttribute('aria-label', back ? 'Turn vinyl sleeve back to front' : 'Turn vinyl sleeve over');
  turn.firstChild.textContent = back ? 'TURN BACK ' : 'TURN OVER ';
  label.textContent = 'FIG. 0' + (current + 1);
  label.append(document.createElement('br'), images[current].label + (back ? ' / BACK' : ' / FRONT'));
  status.textContent = 'variant 0' + (current + 1) + ' / ' + (back ? 'reverse' : 'front');
}
function show(index) {
  current = index;
  art.src = images[index].src;
  art.alt = images[index].alt;
  backArt.src = images[index].back;
  backArt.alt = images[index].backAlt;
  document.body.classList.toggle('flipped', index === 3);
  setFace(false);
}
turn.addEventListener('click', () => {
  clearTimeout(timer);
  document.body.classList.remove('shaking');
  setFace(!backVisible);
});
document.querySelector('#shake').addEventListener('click', () => {
  show((current + 1) % images.length);
  document.body.classList.remove('shaking');
  void document.body.offsetWidth;
  document.body.classList.add('shaking');
  status.textContent = 'contents rearranged';
  clearTimeout(timer);
  timer = setTimeout(() => {
    document.body.classList.remove('shaking');
    status.textContent = 'variant 0' + (current + 1) + ' / front';
  }, 800);
});
motion.addEventListener('click', () => { reduced = !reduced; setMotion(); });
setMotion();
