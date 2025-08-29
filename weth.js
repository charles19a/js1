const tempe=document.getElementById("temp").value;
const farenheit = document.getElementById('tofarenheit');
const celcius = document.getElementById('tocelcius');
const btn=document.getElementById('btt');
let temp;
const res=document.getElementById("re");
btn.onclick=function(e){
    e.preventDefault()
    const va=Number(document.getElementById("temp").value);
    if (farenheit.checked){
        const c=(va*9/5)+32;
        res.textContent =`farenheit ${c}`;

    }
    else if(celcius.checked){
        const f=(va-32)*5/9
        res.textContent=`celcius ${f}`;
    }
    else{
        res.textContent="invalid";
    }
}
