const yellowbutton =document.querySelector(".yellow");
const Redbutton =document.querySelector(".Red");
const bluebutton =document.querySelector(".blue");
const greybutton =document.querySelector(".grey");
const blackbutton =document.querySelector(".black");
const purplebutton =document.querySelector(".purple");
const reloadbutton =document.querySelector(".reload");

reloadbutton.addEventListener("click",()=>{
    window.location.reload();
})

yellowbutton.addEventListener("click",()=>{
    document.body.style.backgroundColor="yellow";
})
Redbutton.addEventListener("click",()=>{
    document.body.style.backgroundColor=" rgb(154, 12, 12)";
})
bluebutton.addEventListener("click",()=>{
    document.body.style.backgroundColor="rgb(8, 8, 107)";
})
greybutton.addEventListener("click",()=>{
    document.body.style.backgroundColor="darkgray";
})
blackbutton.addEventListener("click",()=>{
    document.body.style.backgroundColor="black";
})
purplebutton.addEventListener("click",()=>{
    document.body.style.backgroundColor="purple";
})

