let num1;
let num2;
document.getElementById('bta').onclick = function() {
    num1 = Number(document.getElementById('in1').value);
    num2 = Number(document.getElementById('in2').value);
    let s = num1 * num2;
    document.getElementById('s1').textContent = s;
    console.log(s);
}


//let fname;
document.getElementById('mybt').onclick=function(){
    fname=document.getElementById('myin').value;
    document.getElementById('h1').textContent=fname;
}