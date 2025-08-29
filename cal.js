
const add=document.getElementById('ad');
const subr=document.getElementById('sub');
const mul=document.getElementById('m');
const div=document.getElementById('d');
const btt=document.getElementById('btn');
let resl=document.getElementById('res');


btt.onclick=function(){
const in1=Number(document.getElementById('n1').value);
const in2=Number(document.getElementById('n2').value);


if(add.checked){
    resl.textContent=in1+in2;
}
}