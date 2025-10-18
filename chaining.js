let numberAray=[40,50,60,70,80,90,100,10,20,30,]

const newarrayElements=numberAray.filter((value)=>value%2==0).sort((a,b)=>a-b).map((value)=>value*10)
console.log(newarrayElements)   