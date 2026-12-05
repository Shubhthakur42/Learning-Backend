function getRandomInt(max){
  return Math.floor(Math.random()*max);
}
function createPromiseWithTimeout(){
    return new Promise(function executor(resolve,reject){
      console.log("Entering the executor callback in the promise constructor");
      setTimeout(function (){
        let num=getRandomInt(10);
        if(num%2==0){
          resolve(num);
        }
        else{
          reject(num);
        }
      },3000);
      console.log("Exiting the executor callback");
    });
}
console.log("Starting....");//1
console.log("We are waiting for the promises to complete");//2
let p=createPromiseWithTimeout();// function is called   
console.log("Currently my promise object is like...",p);
console.log("Going to register 1st set of Handlers");
p
.then(function fulfillHandler1(value){
  console.log("Inside fulfill Handler1 with Value", value);
}
,function rejectionHandler1(value){
  console.log("Inside Rejection Handler1 with Value", value);
}
);
console.log("Going to register 2nd set of Handlers");
p
.then(function fulfillHandler2(value){
  console.log("Inside fulfill Handler2 with Value", value);
}
,function rejectionHandler2(value){
  console.log("Inside Rejection Handler2 with Value", value);
}
);
/**
 * explain: 
 * 1. When we create a promise using the Promise constructor, the executor callback is executed immediately.
 * 2. The executor callback is a function that takes two parameters: resolve and reject. These are functions that we can call to either fulfill or reject the promise.
 * setTimeout is used to simulate an asynchronous operation. After 3 seconds, it generates a random number between 0 and 9. If the number is even, it calls resolve with the number; if it's odd, it calls reject with the number.
 * 3. The .then() method is used to attach handlers for the fulfilled and rejected states of the promise. The first function passed to .then() is the fulfillment handler, which will be called if the promise is fulfilled. The second function is the rejection handler, which will be called if the promise is rejected.
 * 4.The starting state os the promise is pending and value is Undefined when the promise is created. After 3 seconds, the promise will either be fulfilled with an even number or rejected with an odd number, and the corresponding handler will be executed.and value will be updated to the number that was generated.
 */