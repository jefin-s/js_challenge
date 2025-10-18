 let number=121

 function sum(n){
    let o=n.toString().split("")
     let sum=0
     for( let k of o)
        {
            sum+=Number(k)
        }   

return sum
 
 }

 console.log(sum(number))


 //String method chaining


 let name= "    jefin satyekkal  "
  let ok=name.trim().toUpperCase().split(" ")
 console.log(ok);
 

 //Array method chaining


 const numbers=[4,6,8,1,2,2,3]

//  let result=numbers.filter((value)=>value%2==0).sort((a,b)=>b-a).map((value)=>value*10).reduce((sum,value)=>sum+=value,0)
//  console.log( result)



let l= numbers.map((ok)=>ok*20).sort((a,b)=>a-b)
console.log(l);



// Map and filter differnces

  const n=[5,5,5,2,6,25832,]

  let maps=n.filter((value)=>{
    if (value%2==0) {
        return value
        
    }
  }
  )
  console.log(maps)



  const $=[1,2,3,4,8]

  let okc=$.find((value,index)=>index===Math.floor($.length-1)/2)
  console.log(okc);
  



  const bpsn=[{id:0,name:"jefin",age:22},{id:0,name:"Afin",age:12},{id:0,name:"Neha Basheer",age:19}]
  console.log(bpsn);
  
  let newbpsn=bpsn.sort((a,b)=>a.age-b.age)

  console.log(newbpsn);
  