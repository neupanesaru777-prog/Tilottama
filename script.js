// Small interactions: year, scroll, toggle theme
document.addEventListener('DOMContentLoaded', ()=>{
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const learn = document.getElementById('learnBtn');
  if(learn){
    learn.addEventListener('click', ()=>{
      const info = document.getElementById('info');
      if(info) info.scrollIntoView({behavior:'smooth',block:'start'});
    });
  }

  const toggle = document.getElementById('toggleTheme');
  if(toggle){
    toggle.addEventListener('click', ()=>{
      document.body.classList.toggle('dark');
    });
  }

  // Make gallery images open in a new tab when clicked
  document.querySelectorAll('.gallery img').forEach(img=>{
    img.style.cursor = 'pointer';
    img.addEventListener('click', ()=> window.open(img.src, '_blank'));
  });
});
