
function evenAvg(arr){
    let arr2 =[];
 for (let num of arr){
      if(num%2==0){
        arr2.push(num);
        
      }
      
 }
 sum =0;
 for(num2 of arr2){
    sum = sum + num2;
    avg = sum/ arr2.length;
 }
 return avg;
}

let numbers = [4,5,8,12,13,9,2];
console.log(evenAvg(numbers));