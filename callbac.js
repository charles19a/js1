/*function calcu(a,b,meth){
    return meth(a,b)
}

const add= (a,b)=>console.log(a+b)
const sub= (a,b)=>console.log(a-b)
const mul= (a,b)=>console.log(a*b)

calcu(10,20,add)*/

function greet(name,call){
    const mes=call(name)
    console.log(mes)

}

const sayhello = (name)=>console.log(`hello good afternoon ${name}`)

greet("charles",sayhello)