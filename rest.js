function rest(...numbe){
    return numbe
    
}
let a=rest(45,6,34,55,78);
console.log(`your new array is -->  ${a}`)

// in the rest parameter method number of argument are passed using ... in the function parameter
// the spread operator used to split the value

function fname(name,age){
    console.log(`hello ${name} and you age is ${age}`)
}
fname("dinakaran",20)