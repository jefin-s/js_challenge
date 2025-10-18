console.log("start");
function getdatafromAPI(callback){
    setTimeout(() => {
            callback("jefin");
            console.log("end");
        
    }, 3000);
}

let name=(name)=>{
    console.log(name)
}
getdatafromAPI(name)




// function fetchData(callback) {
//   console.log("Fetching data...");

//   setTimeout(() => {
//     console.log("Data fetched!");
//     callback(); // runs after data is fetched
//   }, 2000);
// }

// function processData() {
//   console.log("Now processing the data...");
// }

// fetchData(processData);


