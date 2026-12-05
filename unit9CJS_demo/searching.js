let Linearsearch=function searching(arr,x){
  for(let i=0;i<arr.length;i++){
    if(arr[i]==x) return i;
  }
  return undefined;
}

let binarysearch=function searching(arr,x){
  let i=0;
  let j=arr.length-1;
  while(i<=j){
    let mid=(i+j)/2;
    // console.log("Binary search");
    if(arr[mid]==x) return mid;
    else if(arr[mid]>x) high=mid-1;
    else low=mid+1;
  }
  return undefined;
}


module.exports={
  Linearsearch,binarysearch
}