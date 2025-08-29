class Person{
    constructor(firstname,lastname,age){
        this.firstname=firstname
        this.lastname=lastname
        this.age=age
    }
    set firstname(newname){
        if(typeof newname === "string" && newname.length > 0){
            this._newname = newname
        }
    }

    get firstname(){
        return this._newname
    }
}
const n= new Person("charles")
console.log(n.firstname)
