/*let a=window.prompt('enter the value');
let n = Number(a);
n+=1;
console.log(n);

const pi=3.14159;
let radius=window.prompt(`enter the raidus`);
radius=Number(radius)
circumfrence= 2*pi*radius;
console.log(circumfrence);
*/

document.getElementById('bt1').onclick=function(){
    const pi=3.14159;
    let radius = document.getElementById('va1').value;
    radius=Number(radius)
    let circumfrence=2*pi*radius;
    document.getElementById('d').textContent=circumfrence
}