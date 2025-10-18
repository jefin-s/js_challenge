let mcom=["Vivek","shabeeb","sreeraj"]
let msc=["jefin","aghil","Sreevidhya"]


const pg=[...mcom,...msc]
console.log(pg);

for(pgstudenst of pg){
    console.log(pgstudenst);
    
}


// spred opearot use cheyth eppoxhum nammla athinte oru copy anu pass chyyntha

const globalplayer={
    id:0,
    name:"jefin",
    address:"sathyekkal",
    age:21
}


const player1={...globalplayer}//copy of the  global player is assigned to player1
// another eay of making copy using the object  methood
player1.name="Afin sathyekkal"
console.log(player1);
console.log(globalplayer);

   function  sum(...arr){
    let sum=0
    arr.forEach((value)=>{
        sum=sum+value
    })
   return sum
    

   }

  let result= sum(1,2,3,4)
  console.log(result)