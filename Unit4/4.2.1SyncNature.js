function timeConsumingByLoop(){
  console.log("Loops start");
  for(let i=0;i<1000000000;i++){ 
    // some task
  }
  console.log("Loops end");
}
  
function timeConsumingByRuntimeFeature(){
  console.log("Starting Timer");
  setTimeout(function exec(){
    console.log("Completed the timer");
  },5000);
}
console.log("hi");
timeConsumingByLoop();
timeConsumingByRuntimeFeature();
timeConsumingByLoop();
console.log("Bye");
/**
 * Javascript is Synchronous and single threaded Language.  
 * Runtime features: These are features provided by the JavaScript runtime environment (like browsers or Node.js) that allow us to perform asynchronous operations. Examples include setTimeout, setInterval, Promises, and AJAX calls. When we use these features, they don't block the main thread. Instead, they schedule their callbacks to be executed later, allowing the main thread to continue executing other code.
 * what happens here is that the first timeConsumingByLoop() will execute and block the main thread until it finishes. During this time, the setTimeout function will be scheduled to execute after 5 seconds, but it won't execute until the first loop finishes. After the first loop finishes, the second timeConsumingByLoop() will execute and block the main thread again until it finishes. Only after both loops have finished will the setTimeout callback execute, printing "Completed the timer". This demonstrates that JavaScript is single-threaded and that long-running tasks can block the execution of other code, including timers and asynchronous callbacks.
 * 
 * Call stack: This is a data structure that keeps track of the function calls in a program. When a function is called, it is added to the top of the call stack. When the function finishes executing, it is removed from the call stack. If a function calls another function, the new function is added to the top of the call stack, and this process continues until all functions have finished executing.
 * 
 * Event Queue: All the callbacks from runtime features (like setTimeout, setInterval, Promises, etc.) are stored in an event queue. When the call stack is empty and all global code has been executed, the event loop checks the event queue for any callbacks that are ready to be executed. If there are any callbacks in the event queue, it will take the first one and push it onto the call stack for execution. This process continues until the event queue is empty or there are no more callbacks to execute.
 * 
 * Event Loop: This is infinite loop that continuously checks the call stack and the event queue. If the call stack is empty and there are callbacks in the event queue, it will take the first callback from the event queue and push it onto the call stack for execution. This allows JavaScript to handle asynchronous operations without blocking the main thread.
 * 
 * Runtime callbacks stores in event queue and it will run one by one when every function from call stack is executed and global code is also executed which is checked by event loop. So, in this case, the setTimeout callback will only execute after both loops have finished and the global code has been executed. This is because the event loop will only check the event queue for callbacks to execute after the call stack is empty and all global code has been executed.
 */