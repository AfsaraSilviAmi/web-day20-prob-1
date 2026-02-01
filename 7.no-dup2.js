/* You are given an array of numbers. Count how many times the a number is repeated in the array.

sample-input: numbers = [5,6,11,12,98, 5]

find: 5

output: 2 */

function noNumDup(num, arr){
    count = 0;
    for(let numbers of arr){
        if(numbers == num){
            count++;
        }
       
    }
     return count;
}

let num =5;
let arr = [5,6,11,12,98,5];
console.log(noNumDup(num,arr));