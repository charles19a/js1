class car{
    constructor(brand,model,year){
        this.brand=brand
        this.model=model
        this.year=year

    }

     display() {
        console.log(`this is ${this.brand}`)
        console.log(`model is ${this.model}`)
        console.log(`year is ${this.year}`)
        
    }
    old(){
        let n=this.year - 2025;
        if (Number(n)  > 10){
            return true
        }
        else{
            return false
        }
    }

}
const ca = new car("audi","a6",1986);
ca.display()
ca.old()