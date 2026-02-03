
let result = document.querySelector(".resultBox");


let decrease = document.querySelector(".decrease");
let reset = document.querySelector(".reset");
let increase = document.querySelector(".increase");

let value = 0;
decrease.addEventListener("click", function(){
    value = value-1;
    result.textContent = value

})

increase.addEventListener("click", function(){
    value = value+1;
    result.textContent = value

})

reset.addEventListener("click", function(){
    value = 0;
    result.textContent = value;

})