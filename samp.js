/*document.getElementById('s').textContent = "hello";*/
console.log('java script');
console.log('This is my first js code');

/// this is variable exercise

let age = 18;
let cgpa=7.5;

console.log(`the age of the man is ${age}`);
console.log(`my overall cgpa is ${cgpa}`);

let online=false;
if (online===true){
    console.log(`yeah he is online ${online}`);
}
else{
    console.log(`not in online`)
}
console.log(typeof(online));

// this is a code to change html text using the element of the html tag 

let fname='charles';
let hobby='i love to play football';
document.getElementById('p1').textContent=`my name is charles ${fname}`;
document.getElementById('p2').textContent=`My hobby is ${hobby}`;



// this is operator Exercise
let stu=40;

stud=stu+2;
s=stu-2;
s=stu*2;
s=stu/2;
s=stu%2;
s=stu**2;

console.log(`this is arithmetic operator exercise${stud}`)



// math funtion what are the properties and methhod in the java script

let x=4;
let y=2;
let n=31;
  

let s=Math.floor(x);    // this is the one which round the value if we give 0.4  it will round 0
let k=Math.ceil(x);    // this is the one which round the value if we give 0.7  it will round 1
let p=Math.round(x);    // this is the one which round the value if we give 5.5  it will round 5
let j=Math.pow(x,y)     // it will power the value 4 and 2 it will be 4*4=16
let d=Math.sin(x)     // it will give the value of sin cos and tan and sec like wise we can use the tirgnometry concept
let a=Math.max(x,y,z)  // it will give the maximum value of the give value like x,y,z 4,2,31 it max=31
let ad=Math.min(x,y,z)  // it will give the minimum value of the give value like x,y,z 4,2,31 it min=2
