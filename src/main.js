import './style.css'


let addbtn = document.querySelector('.addbtn');
let textp = document.querySelector('.text-content')

let addbtn2 = document.querySelector('.addbtn2');
let textp2 = document.querySelector('.text-content2')

let addbtn3 = document.querySelector('.addbtn3');
let textp3 = document.querySelector('.text-content3');


addbtn.addEventListener("click",function(){
textp.classList.toggle("hidden");
})
  

addbtn2.addEventListener("click",function(){
textp2.classList.toggle("hidden");
})

addbtn3.addEventListener("click",function(){
textp3.classList.toggle("hidden");
})

























