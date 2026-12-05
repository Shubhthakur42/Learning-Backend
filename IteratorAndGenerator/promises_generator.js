function download(url){
  return new Promise(function exec(resolve,reject){
    console.log("Downloading started from url: ",url);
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
function doAfterReceiving(value){
  let future=iter.next(value);
  console.log("Future is",future);
  if(future.done) return;
  future.value.then(doAfterReceiving);
}

function* steps(){
  const downloadedData=yield download("www.xyz.com");
  console.log("Data downloaded is",downloadedData);
  const filewritten=yield writeFile(downloadedData);
  console.log("File written is",filewritten);
  const uploadResponse=yield uploadFile(filewritten,"www.drive.google.com");
  console.log("Upload Response is",uploadResponse);
  return uploadResponse;
}

const iter=steps();
const future=iter.next();
  console.log("This prints before exec function in downloading");
future.value.then(doAfterReceiving);
