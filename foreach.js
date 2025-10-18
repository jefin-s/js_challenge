const globalplayer=[{
    id:0,
    name:"jefin",
    address:"sathyekkal",
    age:21
},
{
    id:0,
    name:"jefin",
    address:"sathyekkal",
    age:21
},
{
    id:0,
    name:"jefin",
    address:"sathyekkal",
    age:21
}

];

// this is normak javascript method 
// for (let i = 0; i < globalplayer.length; i++) {
//       console.log(globalplayer[i]);
            
    
// }
globalplayer.forEach((value,index,array)=>console.log(value.name));
    


const names=["jefin","Afin"]

names.forEach((ok,index)=>console.log(ok,index))


const numbers=[1,2,3]
const ok=[]
numbers.forEach((num)=>{
  ok.push(num*2)
}
)
console.log(ok);
