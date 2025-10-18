async function genericdataapi(url) {
    
    try{
const res=await fetch(url)
const data=await res.json()
return[data,null]

    }
    catch(error){
        return[null,error]
    }
    
}

async function fetchapi() {
    const [data,error]=await genericdataapi('https://jsonplaceholder.typicode.com/todos/1')
    if (data) {
        console.log(data)
        return;
    }
    else{
        console.log(error);
        
    }
    
}
fetchapi()


async function fetchapi1() {
    const [data,error]=await genericdataapi('https://jsonplaceholder.typicode.com/todos/1')
    if (data) {
        console.log(data)
        return;
    }
    else{
        console.log(error);
        
    }
    
}
fetchapi1()