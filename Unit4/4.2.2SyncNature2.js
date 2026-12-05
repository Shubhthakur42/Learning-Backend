function timeConsumingByLoop(){
  console.log("Loops start");
  for(let i=0;i<1000000000;i++){ 
    // some task
  }
  console.log("Loops end");
}

function timeConsumingByRuntimeFeature0(){
  console.log("Starting Timer0");
  setTimeout(function exec(){
    console.log("Completed the timer0");
    for(let i=0;i<1000000000;i++){ 
    // some task
    }
  },5000);// 5second timer
}
function timeConsumingByRuntimeFeature1(){
  console.log("Starting Timer1");
  setTimeout(function exec(){
    console.log("Completed the timer1");
    for(let i=0;i<1000000000;i++){ 
    // some task
    }
  },0);// 0 ms timer
}
function timeConsumingByRuntimeFeature2(){
  console.log("Starting Timer2");
  setTimeout(function exec(){
    console.log("Completed the timer2");
    for(let i=0;i<1000000000;i++){ 
    // some task
    }
  },200);// 200 ms timer
}
console.log("hi"); 
timeConsumingByLoop();
timeConsumingByRuntimeFeature0();
timeConsumingByRuntimeFeature1();
timeConsumingByRuntimeFeature2();
timeConsumingByLoop();
console.log("Bye");
/**
 * Code Explanation:
 * In this code, we have three functions that simulate time-consuming tasks: `timeConsumingByLoop`, `timeConsumingByRuntimeFeature0`, `timeConsumingByRuntimeFeature1`, and `timeConsumingByRuntimeFeature2`. The first function uses a loop to simulate a time-consuming task, while the other three functions use `setTimeout` to schedule their execution after a certain amount of time (5 seconds, 0 milliseconds, and 200 milliseconds, respectively).

 * When we run this code, the following happens:
  * 1. The message "hi" is printed to the console.
  * 2. The `timeConsumingByLoop` function is called, which blocks the main thread until it finishes executing. During this time, the `setTimeout` functions are scheduled to execute after their respective time intervals, but they won't execute until the first loop finishes.
  * 3. After the first loop finishes, the `timeConsumingByRuntimeFeature0` function is called, which schedules its callback to execute after 5 seconds. However, since the main thread is still busy with the second loop, the callback won't execute until the second loop finishes.
  * 4. The `timeConsumingByRuntimeFeature1` function is called, which schedules its callback to execute after 0 milliseconds. However, since the main thread is still busy with the second loop, the callback won't execute until the second loop finishes.
  * 5. The `timeConsumingByRuntimeFeature2` function is called, which schedules its callback to execute after 200 milliseconds. However, since the main thread is still busy with the second loop, the callback won't execute until the second loop finishes.
  * 6. The second call to `timeConsumingByLoop` is executed, which blocks the main thread again until it finishes.
  * 7. Finally, the message "Bye" is printed to the console.
  * This demonstrates that JavaScript is single-threaded and that long-running tasks can block the execution of other code, including timers and asynchronous callbacks. The callbacks from the `setTimeout` functions will only execute after both loops have finished and the global code has been executed, which is checked by the event loop.
  * Now all setTimeout callbacks stored in event queue and it will run one by one  
  * 
  * therfore js is non-blocking because of runtime features but it is synchronous because of call stack and event loop.
 */