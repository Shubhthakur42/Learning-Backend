// Tasks::      (Dont use promises only use callbacks)
// Write a function to download data from url
// Write a function to save that downloaded data in a file and return the filename
// Write a function to upload the file written in prev step to a new url

function download(url,cb){
  console.log("Started downloading from url: ",url);
  setTimeout(function down(){
    const content="ASDFGHJK";
    console.log("Finished downloading from url: ",url);
    cb(content);
  },3000);
}

function writeFile(data,cb){
  console.log("Started writing a file with",data);
  setTimeout(function write(){
    console.log("Writing is file is completed");
    const filename="file.txt";
    cb(filename);
  },4000);
}

function uploadFile(url,filename,cb){
  console.log("Started uploading file: ",filename," to url: ",url);
  setTimeout(function up(){
    console.log("Finished uploading file: ",filename," to url: ",url);
    const response="SUCCESS";
    cb(response);
  },2000);
}

download("www.xyz.com",function processDownload(content){
  console.log("Downloaded the content",content);
  writeFile(content,function processWriteFile(filename){
    console.log("content is successfully written inside the file: ",filename);
    uploadFile("www.upload.com",filename,function processUploadFile(response){
      console.log("Your current status of uploading :",response);
    })
  })
})
// Here we can clearly see the IOC in action, we are passing the callback function to the async function and that async function is calling the callback function once it is done with its work. This is the reason why we are able to maintain the sequence of execution in an asynchronous environment. 
// And also we can see the callback hell in action, we have nested callbacks which is making our code look very ugly and hard to maintain. This is one of the reasons why promises were introduced in JavaScript, to avoid callback hell and to make our code look cleaner and more maintainable.
