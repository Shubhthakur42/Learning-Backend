// Tasks::      (use promises only )
// Write a function to download data from url
// Write a function to save that downloaded data in a file and return the filename
// Write a function to upload the file written in prev step to a new url
function download(url){
  console.log("Downloading started frpm url: ",url);
  return new Promise(function exec(resolve,reject){
    setTimeout(function down(){
      const content="ASDFGHJK";
      console.log("Finished downloading from url: ",url);
      resolve(content);
    },3000);
  })
}

function writeFile(content){
  console.log("Started writing a file with",content);
  return new Promise(function exex(resolve,reject){
    setTimeout(function write(){
      const filename="file.txt";
      console.log("Finished writing the file: ",filename);
      resolve(filename);
    },2000);
  })
}

function uploadFile(url,filename){
  console.log("Started uploading file: ",filename," to url: ",url);
  return new Promise(function exec(resolve,reject){
    setTimeout(function up(){
      console.log("Finished uploading file: ",filename," to url: ",url);
      const response="SUCCESS";
      resolve(response);
    },2000);
  })
}

download("www.xyz.com")
// Whatever you pass inside resolve(value) → goes to next .then(value)
.then(function processDownload(content){
  console.log("Downloaded the content",content);
  return writeFile(content);
})
.then(function processWriteFile(filename){
  console.log("content is successfully written inside the file: ",filename);
  return uploadFile("www.upload.com",filename);
})
.then(function processUploadFile(response){
  console.log("Your current status of uploading :",response);
})