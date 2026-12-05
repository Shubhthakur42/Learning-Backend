/*
g reduce is hof available for arrays
g reduce also takes a function f as an argument,
g what reduce does is it one by one goes to every element of array say the curr ele is arr[i] and reduce will pass this element to the function f and accumulate the result of further function call with this particular result
*/

const arr=[1,2,3,4,5,6];
function sum(prevResult,currVal){
  console.log(prevResult,currVal);
  return prevResult+currVal;
}
  
const res=arr.reduce(sum);
console.log(res);
// suppose question is In flipcart we do add to cart and it sums all the prices of product do like that
let cart=[{price:1000000, name:"Iphone"},{price:500, name:"backcover"},{price:300, name:"tempered glass"}];

function addPrices(prevRes,currVal){
  let newPrice=prevRes.price+currVal.price;
  return {price : newPrice};
}

const totalPrice=cart.reduce(addPrices);
console.log(totalPrice.price);