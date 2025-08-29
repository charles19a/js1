const tirunelveli=document.getElementById('tir');
const chennai=document.getElementById('che');
const coimbatore=document.getElementById('cbe');
const btn=document.getElementById('bt');
const cha=document.getElementById('check');
const chec=document.getElementById('val');
const res=document.getElementById('val1')
btn.onclick=function(){
    if(tirunelveli.checked){
        chec.textContent='you selected tirunelveli';

    }
     else if(chennai.checked){
        chec.textContent='you selected chennai';

    }
     else if (coimbatore.checked){
        chec.textContent='you selected coimbatore';

    }
    else{
        chec.textContent='choose correct option';
    }

    if(cha.checked){
        res.textContent='verified';

    }
    else{
        res.textContent='not verified';
    }
}
