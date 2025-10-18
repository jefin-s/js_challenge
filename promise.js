// const promise = new Promise((resolve,reject)=>{
//     // setTimeout(() => {
//     //     resolve("success")
//     // }, 30000);
//     reject("failed")
    
    
// });
// // promise.then((response)=>{
// //     console.log(response);
    
// // })


// promise.catch((error)=>{
//     console.log(error);
    
// })

function getdatafromAPI1(num){

    return promise =new Promise((resolve,reject)=>{
        setTimeout(() => {
           resolve(num)
        
        }, 1000);

    })
   
}
function getdatafromAPI2(num){

    return  promise =new Promise((resolve,reject)=>{
        setTimeout(() => {
           resolve(num)
        
        }, 1000);

    })
   
}


getdatafromAPI1(5).then((response)=>{
    return getdatafromAPI2(response+5).then((response)=>{
        console.log(response);
        
    })
    
})