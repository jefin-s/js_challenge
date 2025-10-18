let arr=[1,1,1,2,3,2]

let result=arr.reduce((newArray,value)=>{
    if (!newArray.includes(value)) {
        newArray.push(value)
    }
    return newArray

},[])

console.log(result);
