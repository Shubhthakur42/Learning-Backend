function fetchData() {
    return new Promise(function(resolve, reject) {
        console.log("Promise started");

        setTimeout(function() {
            console.log("Async work finished");
            resolve("Dummy Data");   // not calling resolve
            // reject("Error");        // not calling reject
        }, 3000);
    });
}

console.log("Start");

let p = fetchData();

p.then(function(value) {
    console.log("Value is:", value);
}).catch(function(err){
    console.log("Error:", err);
});

console.log("End");