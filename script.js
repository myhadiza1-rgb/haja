// Scroll effects
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (nav) nav.classList.toggle("scrolled", scrollY > 60);
});

// Reveal animations on scroll
const obs = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) x.target.classList.add('visible') }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(r => obs.observe(r));