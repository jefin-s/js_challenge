const words=["hello","world"];

const newArray=words.flatMap((values)=>values.split(" "))
console.log(newArray);


const numebers=[2,4,6,8,10]

const op=numebers.flatMap((n)=>[n,n*2])
console.log(op)