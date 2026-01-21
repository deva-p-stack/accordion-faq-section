import './style.css'


document.addEventListener("DOMContentLoaded", () => {
    
  const buttons = document.querySelectorAll(".addbtn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");        
      const text = card.querySelector(".text-content"); 

      text.classList.toggle("hidden");
    });
  });
});





