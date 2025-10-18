// in race promise adhyam nthano kanikunath ath resolev eyualum reject ayalum adh kanikkum
let promise1=new Promise((resolve,reject)=>{
    reject(["reject","Javascript",'Java'])
})

let promise2=new Promise((resolve,reject)=>{
    resolve(["react",'angular'])
    // resolve(["react",'angular'])

})

const allpromise=Promise.race([promise1,promise2])

allpromise.then((res)=>{
    console.log(res);
    //flat is use  concatinate two arrays into a single array
    //orupad array pass chyynundenkil flat(infinity)kodthal ath ellam oru array ayi kanikkum
    
}).catch((res)=>{
    console.log(res);
    
})
