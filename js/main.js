// Basic UI behaviors: newsletter handler

document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('newsletter-form');
  if(form){
    form.addEventListener('submit', e=>{ e.preventDefault(); alert('Thanks for subscribing!'); form.reset(); });
  }
});