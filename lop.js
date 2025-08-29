/*btnn.onclick=
function num(){
    let n=Number(document.getElementById("of").value)
    let res=""
    for (let i=0;i<n;i++){
        res+=i+ "<br>"
        
    }
    document.getElementById("pr").innerHTML=res
}

*/
let student={
    name:"charles",
    eductaion:"Bca",
    age:20
}
for(let k in student){
    console.log (student[k.name])
}


//for of 