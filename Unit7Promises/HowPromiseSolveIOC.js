function download(url,cb){
  console.log("DownLoad Starting from",url);
  setTimeout(function exec(){
    console.log("Completed downloading after 2 sec");
    const content="ABCDEF";
    cb(content);
    //So your callback in in another hand you dont know when it is called how many times it is call ,whether it is called ornot ND THIS IS SOLVED BY PROMISES
  },2000);
}

download("www.xyz.com",function processdownloadedContent(data){
  console.log("Processing the downloaded data",data);
});

// BY PROMISES Now callback is in your control you will decide whteher to call or not a callback , or how many times to call a callback 
function download(url) {
    console.log("started downloading content form ", url);

    return new Promise(function exec(res, rej) {
        setTimeout(function p() {
            console.log("Completed downloading data in 5s");
            const content = "ABCDEF";
            res(content);
            res("content")// if third party resolve many times then also it will take only first resolve and ignore the rest of the resolve and reject
        }, 5000);
    });
}

download("www.xyz.com")
.then(function fulfillHandler(value){
    console.log("Content downloaded is", value);
    // If you want to call your callback more times then also u can by using .then method
});