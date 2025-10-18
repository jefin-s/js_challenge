const person={
    name:"jefin",
    age:21,
    address:'Sathyekkal house'
}
console.log(person);
// console.log(person.address);


const personn1=` {
"id":0,

"name":"jefin sathyekkal",
"age":21,
"qualification":"msc"
}`;

// json is string so json is converted into object uisng json.parse
const parsed_json=JSON.parse(personn1)
console.log(parsed_json.name);

const stringy=JSON.stringify(person)
console.log(stringy);


// ee oru json file js file ezhuthumbolanu aa back ticks nte need json fileil ezhthumbol avashyam illa
