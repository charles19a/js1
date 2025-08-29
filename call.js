
// call back funstion is used pass one functon argument to another 

function sum(callback,x,y){
    result=x+y;
    callback(result);

}
sum(display,55,98)



function display(result){
    console.log(result);
}



function dname(cl,first){
    res=first
    cl(res)
}

dname(display5,"charles")

function display5(res){
    console.log(res)

}
