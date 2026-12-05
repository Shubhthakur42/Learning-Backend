let count=0;
let y= setInterval(function exec(){
  count++;
  console.log(count);
  if(count>15){
    clearInterval(y);
  }
},2000);



// Here:
// setInterval() returns an interval ID.
// That ID is stored in variable y.
// clearInterval(y) tells JavaScript:
// "Stop executing the interval whose ID is y."
/** * setInterval is a runtime feature that allows us to execute a function repeatedly at specified intervals. In this code, we are using setInterval to increment the count variable and log it to the console every 2 seconds. The setInterval function returns an interval ID, which we can use to clear the interval later using clearInterval.
 * 
 * In this code, the setInterval function will execute the callback function every 2 seconds, incrementing the count variable and logging it to the console. When the count variable exceeds 15, we call clearInterval with the interval ID (y) to stop the interval from executing further. This means that the count will be logged to the console every 2 seconds until it exceeds 15, at which point the interval will be cleared and no more logs will be printed.
 */