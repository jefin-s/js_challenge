const globalplayer=[{
    id:0,
    name:"jefin",
    address:"sathyekkal",
    age:17
},
{
    id:0,
    name:"Afin",
    address:"sathyekkal",
    age:17
},
{
    id:0,
    name:"NEHA",
    address:"sathyekkal",
    age:21
}

];

const newArray=globalplayer.filter((values)=>values.age ===17)
console.log(newArray);
