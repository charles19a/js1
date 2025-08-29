 function account(){
    let bal=0;
    return{
        deposit:function(amount){
            bal+=amount
            console.log( `your balance is ${bal}`)

        },
       
        withdraw: function(amount){
            if (amount > bal){
                console.log("you balance is too low ")
            }
            else{
            bal-=amount
            console.log(`you have remaning ${bal}`)
            }
        },

        checkbal:function(){
            console.log(`you balance ${bal}`)
        }
    }
 }

let a= account()

a.checkbal()
a.deposit(2541)
a.withdraw(100)