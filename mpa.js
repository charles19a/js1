let n=[2,5,6,54,78,48,45,46]
let fil=n.filter(even)
console.log(fil)

function even(n){
    return n%2==0
}

// filter funstion is used in some specify value like take these specific number only
// map function simply map the value 

let ne=["bmw","benz","audi"]
 let cr=ne.map(nee)
 console.log(cr)

 function nee(na){
    return na.toUpperCase()
 }