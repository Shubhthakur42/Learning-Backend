// In node we export http module
const http=require('http');

const PORT=3000;


// CreateServer function: Using the createServer function we can actually create a basic http server using http module . This function returns a server object and takes a callback as an argument.
// This function created a server object but didn't start the server
const server=http.createServer(function listener(request,response){
/**
 * request->we will be able to take details of incoming http request->object
 * response-> we will be able to configure what response we need to send for an incoming http request->object
 */

    // this callback is a kind of listener function that is going to collect every http request that we will make to our server. 

    // TODO
    const data = {
    name: "Shubham",
    age: 21
};

// response.write() → Add data to the response.
// response.end() → Finish the response (optionally with a final piece of data).
// res.send() → Express convenience method that writes the response, sets appropriate headers, and ends it in one call.

// res.end(data);   // ❌
    if(request.url=='/') response.end(JSON.stringify(data));
// This won't work because res.end() expects a string, Buffer, or Uint8Array. A plain JavaScript object isn't a valid response body.


    if(request.url=='/home'){
        // if we send a request on /home then this block will execute
        console.log(request.url);
        console.log(request.method);
        console.log(request.header);
        response.write("First Response");
        response.write("Second Reesponse")
        response.end("Completed");
    }
    console.log("Request received");
});

server.listen(PORT, function exec(){
    // once we successfully put up the server on given port , this callback will be executed;
    console.log(`Server is running on PORT: ${PORT}`);
})