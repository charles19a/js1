user=" a charles";


v=user.charAt(5);
l=user.lastIndexOf("a")

le=user.length;
console.log(v)
console.log(l)

//this is a length function in js//
let j="javascript";
let len=j.length
console.log("length of string ",len)

// this is a trim function in js//

let t="      .this is a js programming";
let tr=t.trim()
console.log("the string is trimmed:",tr)

// we cam also use string function to change a character to uppercase and lowercase ad we can also repeat//
// first we can change the character into uppercase://
s="welcome to the code"
u=s.toUpperCase()  // this  use thetoLowerCase 
console.log("change the text into uppercse:",u)

// second we can repeat the string multiple
r="welcome "
re=r.repeat(3)
console.log(re)


// we can also use method the specific charcter 
// also use endwith method

let ch="hi charles"
let res=ch.startsWith('')
if(res){
    console.log("yes")
}
else{
    console.log('no')
}
//   also use include method to check the value have include value//
 i=ch.includes(" ")
 console.log(i)

 // we can also replace the values//

 
 cl=ch.replaceAll(" ","-")
 console.log(cl)

 //we can also slice the string//

 fis=ch.slice(0,3)
 seco=ch.slice(4)
 console.log("first",fis)
 console.log("second:",seco)