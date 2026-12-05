function createPromise(){
  return new Promise(function exec(resolve,reject){
    console.log("Resolving the promise");
    resolve("Done");
  });
}
setTimeout(function process(){
  console.log("Timer completed");
},0);
let p=createPromise();
console.log("After promise created",p);
p.then(function fulfillHandler(value){
  console.log("Inside fulfill Handler with Value", value);
},function rejectHandler(){});
console.log("ENding");
/**
 * MicroTask Queue:
 * 1. When a promise is resolved or rejected, the corresponding handlers are not executed immediately. Instead, they are placed in a microtask queue. 
 * when the current call stack is empty, the event loop prioritizes the microtask queue over callback queue   
 * 
 */