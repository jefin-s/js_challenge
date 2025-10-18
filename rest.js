function sumofarray(...args){
 let sum=0;
 for( let arg of args){
    sum+=arg

 }
 console.log(sum);
 
}

sumofarray(1,2,3,4,5)



function greet(first,...ok){
   console.log(first)
   console.log(ok)
}

console.log(greet("Jefin", "Neha", "Afin"))


const kkk=[1,2,3,4]
const[f,s,m,k]=kkk
console.log(f)
console.log(s);
console.log(m);
console.log(k);


const ob=["jefin","Afin","Neha"]
 

const [fm,...ok]=ob

console.log(fm);
console.log(ok);

const ooo=[1,2,2,2,3,33]
const[a,b,c,d,e,]=ooo
console.log(a);
console.log(b);


const personData={
   name:"jefin sathyekkal",
   age:21,
   phone:995721011,
   qualification:"Msc cs"
}

const{name:p,...data}=personData
console.log(p)
console.log(data)








