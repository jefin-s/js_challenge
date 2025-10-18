const globalplayer=[{
    id:0,
    name:"jefin",
    address:"sathyekkal",
    age:21
},
{
    id:0,
    name:"Afin",
    address:"sathyekkal",
    age:21
},
{
    id:0,
    name:"NEHA",
    address:"sathyekkal",
    age:21
}

];

const newArray=globalplayer.map((values)=>values.name)
console.log(newArray);
//map crates a new array  


const namedetails=[
    { id: 1, name: "Jefin" },
  { id: 2, name: "Neha" },
  { id: 3, name: "Afin" }
]

 const names=namedetails.map((value)=>value.name)
 console.log(names)


 const numbers=[1,2,2,2,2]
 function square(value,index,array){
    console.log(value*2)


 }
 let ok= numbers.map(square)
 console.log(ok);
 
