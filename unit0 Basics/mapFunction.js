/*
r When to use maps?
 g  In any situation when we have to do an operation on every element od the array and store the result of each operation then map is good option  
*/
const newarr=[9,8,7,6,5];

function print(element,idx){
  return `Element at index ${idx} is ${element}`;
}
 let resultarr= newarr.map(print);
//  Here map is looping over every element and then passing element and index in the function part
 console.log(resultarr);

 // r CUSTOM MAPPER
 function customMapper(arr,func){
  let res=[];
  for(let i=0;i<arr.length;i++){
    res.push(func(arr[i],i));
  }
  return res;
 }

 const value=customMapper(newarr,print);
 console.log(value);
