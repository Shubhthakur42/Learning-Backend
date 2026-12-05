// First Question:
console.log("Hello world");
setTimeout(function exec(){
  console.log("Timer done");
},0);
console.log("Bye");
/**
 * Output will be:
 * Hello WOrld
 * Bye
 * Timer done
 */
console.log("Second Question");
for(let i=0;i<3;i++){
  setTimeout(function exex(){
    console.log("Timer DOne");
  },10);
}
for(let i=0;i<100000000;i++){
  // some task
}
console.log("End");