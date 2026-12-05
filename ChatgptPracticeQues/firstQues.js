/*You need to create 3 functions:

1️⃣ boilWater

Simulate boiling (using setTimeout)

After done → call next function

2️⃣ addTeaLeaves

Runs only after water is boiled

Then call next function

3️⃣ serveTea

Final step (just print message)*/

function biolWater(){
  setTimeout(function(){
    console.log("Water is boiled");
  },2000);
}
function addTeaLeaves(){
  setTimeout(function(){
    console.log("Tea leaves added");
  }
  ,1000);
}
function serveTea(){
  setTimeout(function(){
    console.log("Tea is served");
  }
  ,500);
}