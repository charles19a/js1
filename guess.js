
let attempt=0;
const btn=document.getElementById('bt')

btn.onclick=function(){
    const rand=Math.floor(Math.random()*10);
    const user = parseInt(document.getElementById('num').value); 
    attempt++

   
    if (user===rand){
        document.getElementById('val').textContent="win";
        score++
        
    }
    else{
        document.getElementById('val').textContent="loss";
        score--

    }
   
}