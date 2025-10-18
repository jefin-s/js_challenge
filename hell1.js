function sum1(a,b,callback){
   let result=a+b
   callback(result)

}
function muliply(a,b,callback){
    let p=a*b
    callback(p)

}

sum1(10,20,(result)=>{
    muliply(10,40,(product)=>{
        console.log(product-result)

    })
    

})