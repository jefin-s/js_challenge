 (function(){
    console.log("hai");
    
 })();




 (()=>{
    console.log("This is Arroqw function fro iife")
 })();


 let result=(function (){
       return "My name is jefin "
 })();

 console.log(result)


 let sum=((a,b)=>{
    return a+b

 })(5,10)
 console.log(sum);


 ((a,b)=>{
    console.log(a+b);
    
 })(10,20)
 