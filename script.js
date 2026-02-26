// NAV TOGGLE
const navLinks=document.getElementById('navLinks');
document.querySelector('.logo').addEventListener('click',()=>{navLinks.classList.toggle('show');});

// TESTIMONIAL SLIDER
const slider=document.querySelector('.testimonial-slider');
let isDown=false,startX,scrollLeft;
if(slider){
slider.addEventListener('mousedown',(e)=>{isDown=true; startX=e.pageX - slider.offsetLeft; scrollLeft=slider.scrollLeft;});
slider.addEventListener('mouseleave',()=>{isDown=false;});
slider.addEventListener('mouseup',()=>{isDown=false;});
slider.addEventListener('mousemove',(e)=>{if(!isDown) return; e.preventDefault(); const x=e.pageX - startX; const walk=(x-startX)*3; slider.scrollLeft=scrollLeft - walk;});
}

// EMAIL SENDER (contact.html)
const contactForm=document.getElementById('contactForm');
if(contactForm){
contactForm.addEventListener('submit',function(e){
  e.preventDefault();
  emailjs.sendForm('service_74kgjqh','template_y2vttxg',this)
    .then(()=>{document.getElementById('successMsg').innerText='Message sent successfully!'; this.reset();})
    .catch(()=>{document.getElementById('successMsg').innerText='Failed to send message, try again later.';});
});
}