//Check Types: If Type(x) is different from Type(y), return false;
console.log(12==="12");
// if type is undefined / null return true;
console.log(undefined===undefined);
console.log(null===null);
// If Type is String: Return true if x and y have exactly the should same length and  same characters at same indices; otherwise, return false;
console.log("abcd"==="abcd");
console.log("abce"==="abcd"); 
// if typeof(x) is boolean if x and y both are true or both false then return true otherwise false
console.log(true===true);
console.log(true===false);
// if x and y are the same object value(same memory object), return true otherwise return false
let obj1={x:10};
let obj2={x:10};
let obj3=obj1;
console.log(obj1===obj2); // bcs obj1 and obj2 have same key value pair but different memory object so false;
console.log(obj1===obj3); //same memory object