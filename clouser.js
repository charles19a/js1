/*function outer(name){
    let fname=name
    function inner(){
        console.log(`hello ${fname} welcome to the page`)
    }
    inner()
}
outer("charles")

function greet(name){
    return function(){
        console.log(`hello ${name} welcom to the page`);
    }
}

let asha=greet("asha")
asha()
let john=greet("john")
john()


function increa(){
    let count=0;
    function incre(){
        count+=1
    }
    function decre(){
        count=0;
    }
}

let ind =increa()
ind.incre()
*/

function inc(){
    let count=0
    return  {
       incre: function(){
        count+=1
        document.getElementById("par").innerHTML=count
       }, 
      drea:function(){
        count-=1
        document.getElementById("par").innerHTML=count
    }
}
    
}

let nn = inc()
bbn.onclick=nn.incre
 
bbt.onclick=nn.drea
