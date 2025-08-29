// settimeout (delay,callback)
//cleartimeout = can cancel it before trigger
//The setTimeout() method calls a function after a number of milliseconds.

//1 second = 1000 milliseconds.

/*
The setTimeout() is executed only once.

If you need repeated executions, use setInterval() instead.

Use the clearTimeout() method to prevent the function from starting.

To clear a timeout, use the id returned from setTimeout():

myTimeout = setTimeout(function, milliseconds);
Then you can to stop the execution by calling clearTimeout():

clearTimeout(myTimeout);
See Also:
The clearTimeout() Method

The setInterval() Method

The clearInterval() Method
*/
let timeid;

function settimer(){
    timeid=setTimeout(()=>window.alert("hello"),3000)
    console.log("Started")
}

function cleartme(){
     clearTimeout(timeid)
     console.log("clear")
}