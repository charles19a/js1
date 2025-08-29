btn.onclick=function dayy(){

let day = Number(document.getElementById("in1").value)
switch (day){
    case 1:
        document.getElementById("pa").innerHTML="Monday"
        break;
    case 2:
       document.getElementById("pa").innerHTML="Tuesday"
        break;
    case 3:
        document.getElementById("pa").innerHTML="Wednesday"
        break;
    case 4:
        document.getElementById("pa").innerHTML="Thrusday"
        break;
    case 5:
        document.getElementById("pa").innerHTML="Friday"
        break;

    case 6:
        document.getElementById("pa").innerHTML="Saturday"
        break;
    case 7:
        document.getElementById("pa").innerHTML="sunday"
        break;
    default:
        document.getElementById("pa").innerHTML="Invalid day"
    
}
}

/*

let fruit= mango

switch(fruits){
case mango:
case orange:
case banana:
    console.log("ftuits")
case potato:
    console.log()

}

*/