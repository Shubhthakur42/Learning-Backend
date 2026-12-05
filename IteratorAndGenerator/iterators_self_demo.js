function fetchNextElement(array){
  let idx=0;
  function next(){
    if(idx==array.length){
      return {value:undefined,done: true};
    }
    const nextElement=array[idx];
    idx+=1;
    return {value:nextElement,done:false};
  }
  return {next};
}

const automaticFetcher=fetchNextElement([99,11,13,12,157,854,37,8]);
console.log(automaticFetcher.next()); 
console.log(automaticFetcher.next());
console.log(automaticFetcher.next());
console.log(automaticFetcher.next());
console.log(automaticFetcher.next());
console.log(automaticFetcher.next());
console.log(automaticFetcher.next());
console.log(automaticFetcher.next());
console.log(automaticFetcher.next());
// aotomaticFetcher.next is a function that is returned by fetchNextElement and it has access to the idx variable and the array variable through closure. Each time we call automaticFetcher.next(), it will return the next element in the array until it reaches the end of the array, at which point it will return undefined.