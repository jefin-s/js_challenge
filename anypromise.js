//using promise.any it return  a single value athinu shesham ethra promise resolve ayalum it takes only a single value
// reject ayalum resolev ayaht print cheyth kanikkum
//ennal ella promise um reject ayle mathrame rejedted enn kanikkukayollu

let promise1=new Promise((resolve,reject)=>{
    // resolve(["Javascript",'Java'])
    reject("hi")
})

let promise2=new Promise((resolve,reject)=>{
    // reject(["react",'angular'])
    resolve(["react",'angular'])

})

const allpromise=Promise.any([promise1,promise2])

allpromise.then((res)=>{
    console.log(res);
    //flat is use  concatinate two arrays into a single array
    //orupad array pass chyynundenkil flat(infinity)kodthal ath ellam oru array ayi kanikkum
    
}).catch((res)=>{
    console.log(res);
    
})
