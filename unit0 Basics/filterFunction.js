/* Filter function
g Filter is also a Higher Order function
g Filter also loops over the array element
g There is one special think about filter that is the argument function f which we have to pass inside filter should always return boolean or output will coverted to a boolean  

g filter loops over every element , passes that element in the argument function and then if the output of this function call is true then it is stored in a new array otherwise doesnt add this element to the array
*/

function oddOrEven(x){
  return (x % 2 ==0); // return boolean 
}
let arr=[1,2,3,4,5,6,7,8,9];

const fil=arr.filter(oddOrEven);  
console.log(fil);