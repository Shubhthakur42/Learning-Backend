function download(url){
  return new Promise(function exec(resolve,reject){
    console.log("Downloading started frpm url: ",url);
    setTimeout(function down(){
      const content="ASDFGHJK";
      console.log("Finished downloading from url: ",url);
      resolve(content);
    },3000);
  })
}

function writeFile(content){
  return new Promise(function exex(resolve,reject){
    console.log("Started writing a file with",content);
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
async function steps(){
  console.log("Starting steps");
  const downloadedData=await download("www.xyz.com");
  console.log("Data downloaded is",downloadedData);
  const filewritten=await writeFile(downloadedData);
  console.log("File written is",filewritten);
  const uploadResponse=await uploadFile(filewritten,"www.drive.google.com");
  console.log("Upload Response is",uploadResponse);
  return uploadResponse;
}

steps().then((value)=>{console.log("We have completed steps with ",value)});
console.log("Outside");
for(let i=0;i<1000000000;i++){

}
setTimeout(function f(){ console.log("Timer done ")},4000);
console.log("For loop done");
