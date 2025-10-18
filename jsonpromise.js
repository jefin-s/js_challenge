//onnil koooduthal api athone genderic akkanam
        const genericdataapi= async(url)=>{
               
        try {
            const response= await fetch(url)

       
        const data=  await response.json()
        return [data,null];
        
            
        } catch (error) {
            return [null,error] ;   
            
            
        } 
        }




const fetchapi = async ()=>{

        

           const [data,error] =await  genericdataapi('https://jsonplaceholder.typicode.com/todos/1')
            

       if (data) {
        console.log(data);
        return;
       }
        
        console.log(error);
        
        
      }

      fetchapi()