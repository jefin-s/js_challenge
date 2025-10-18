let promise1=new Promise((resolve,reject)=>{
    resolve(["Javascript",'Java'])
    // reject("ko")
})

let promise2=new Promise((resolve,reject)=>{
    reject(["react",'angular'])
    // resolve(["react",'angular'])

})

const allpromise=Promise.all([promise1,promise2])

allpromise.then((res)=>{
    console.log(res.flat());
    //flat is use  concatinate two arrays into a single array
    //orupad array pass chyynundenkil flat(infinity)kodthal ath ellam oru array ayi kanikkum
    
}).catch((res)=>{
    console.log(res);
    
})

//ivide oru api call reject ayal ath reject ayi kanikkum bakki resolev ayalum patikayilla reject thanne work cheryyukayollu
//ini ivide 4 aopi callil 3 ennam resolveum 1 reject um ayal ath reject thanne print avum
// promise.all ellathum resolv eyale work avukayaollu