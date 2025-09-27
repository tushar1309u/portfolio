// Navbar toggle
document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  navToggle.addEventListener('click', ()=> {
    navMenu.style.display = (navMenu.style.display === 'flex') ? 'none' : 'flex';
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
      // close menu on mobile
      if(window.innerWidth < 900) navMenu.style.display = 'none';
    });
  });

  // Scroll reveal
  const srElems = document.querySelectorAll('.about, .project-card, .hero-text, .contact');
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {threshold: 0.15});
  srElems.forEach(el=>{
    el.style.opacity = 0;
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'all .7s cubic-bezier(.2,.9,.2,1)';
    observer.observe(el);
  });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
});
