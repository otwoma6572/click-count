import './style.css'
let counter = 0;
const add = document.getElementById("add");
const minus = document.getElementById("minus");
const reset = document.getElementById("reset");
const dispay = document.getElementById("display");
add.addEventListener("click", function(){
  counter = counter+1;
  display.textContent=counter;
});

minus.addEventListener("click", function(){
  counter = counter - 1;
  display.textContent= counter;
})

reset.addEventListener("click", function(){
  counter = 0;
  dispay.textContent=counter;
})