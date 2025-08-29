// filter method to find even number in array using arrow function

let num1=[2,5,58,4,6,7,3,8,9]
let even=num1.filter( (num1)=> num1%2 === 0)
console.log(even)

// map method to find the square of each number

let num=[2,5,58,4,6,7,3,8,9]
let sq=num.map( (num)=> num*2 )
console.log(sq)

let numm=[1,2,3,4]
 let val=numm.reduce( (accumulator,element)=> accumulator* element ,1)
 console.log(val)

 let na=["Bob", "Alice", "Jonathan", "Eve", "Amanda"]
 let j=na.filter( (na)=> na.length >4 )
 let k=j
 let up=j.map( (k)=> k.toUpperCase() )
 console.log(up)

 let car= ["car", "bike", "bus", "train"]
 let wor=car.reduce((accumulator,element)=>accumulator+=element.length,1);
 console.log(wor)

 let pr = [400, 800, 1500, 700]
let ds= pr.map( (pr)=> pr+100 )
console.log(ds)