const increase=document.getElementById('increase');
const decrease=document.getElementById('decrease');
const rest=document.getElementById('reset');
const counts=document.getElementById('counts')
let count=0;

increase.onclick=function(){
    count++
    counts.textContent=count
}

decrease.onclick=function(){
    count--
    counts.textContent=count
}   

rest.onclick=function()
{
    count=0
    counts.textContent=count
}





