        console.log("start");
        function getdatafromAPI1(callback){
            setTimeout(() => {
                    callback(5);
                
            }, 1000);
        }

        function getdatafromAPI2(callback){
            setTimeout(() => {
                    callback(5);
                
            }, 1000);
        }

    function getdatafromAPI3(callback){
        setTimeout(() => {
                callback(5);
            
        }, 1000);
    }
    getdatafromAPI1((value)=>{
        getdatafromAPI2((val2)=>{
            // console.log(val2+value)
            getdatafromAPI3((val3)=>{
                console.log(val2+val3+value);
                
            })
        })
    })

    console.log("end");
