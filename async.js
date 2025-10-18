// promises ezhuthunnath simple akki ezhuthan vendi ullatanu aynscawiat called syntatic sugar
// async /await oru funcxtionail mathramanu work cheyynth dirsct ayi work cheyyilla     

// const { log } = require("async");

let promise1=new Promise((resolve,reject)=>{
     resolve(["Javascript",'Java'])
    // reject(["api failed"])
})


 const fetchdata= async()=>{

    try {
        const response= await promise1
        console.log(response);
        
    } catch (error) {
        console.log(error);
        
        
    }
   
    
   }
//    if (response) {
//     console.log(response);
//    }

   


fetchdata();


// ini IIFE function nau call cheyyntahnekil
//iife function name kofkkam but ath ottathavan mathrame vilikkan pattukayollu pinne pinnem vilikanpatilla
// ( async () =>{
//     const response= await promise1
//     console.log(response);
// })
// ();

 // () ee bracket indicate cheyynath functin call anu