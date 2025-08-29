function vote(name){
    let tot=0
    return{
        votes:function(){
            tot+=1
            console.log(tot)
        },
        getvote:function(){
            console.log(tot,name)
        }
    }

}

let m=vote("sam")
m.votes()
m.votes()
m.getvote()