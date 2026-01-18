// NAV toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if(menuToggle){
  menuToggle.addEventListener('click', ()=> {
    if(navLinks.style.display === 'block') navLinks.style.display = 'none';
    else navLinks.style.display = 'block';
  });
}

// HERO carousel (4 images) - fade
(function heroCarousel(){
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  if(!slides.length) return;
  let idx = 0;
  slides.forEach(s => s.classList.remove('active'));
  slides[0].classList.add('active');
  setInterval(()=> {
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }, 4500); // 4.5s per slide
})();

// ACTIVITIES carousel with prev/next and auto
(function activitiesCarousel(){
  const slides = Array.from(document.querySelectorAll('.activity-slide'));
  const prev = document.getElementById('actPrev');
  const next = document.getElementById('actNext');
  if(!slides.length) return;
  let i = 0;
  slides.forEach(s=>s.classList.remove('active'));
  slides[0].classList.add('active');

  function show(n){
    slides.forEach(s=>s.classList.remove('active'));
    slides[n].classList.add('active');
  }
  let auto = setInterval(()=> {
    i = (i+1)%slides.length;
    show(i);
  }, 4200);

  if(prev) prev.addEventListener('click', ()=>{ clearInterval(auto); i=(i-1+slides.length)%slides.length; show(i); });
  if(next) next.addEventListener('click', ()=>{ clearInterval(auto); i=(i+1)%slides.length; show(i); });
})();

// TESTIMONIALS simple rotate
(function testimonialsRotate(){
  const tests = Array.from(document.querySelectorAll('.test'));
  if(!tests.length) return;
  let t = 0;
  tests.forEach(x=>x.classList.remove('active'));
  tests[0].classList.add('active');
  setInterval(()=> {
    tests[t].classList.remove('active');
    t = (t+1)%tests.length;
    tests[t].classList.add('active');
  }, 5000);
})();

