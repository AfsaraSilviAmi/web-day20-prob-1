/* Write a function to find the longest word in a given string.
 */
function longWord(str){
    arr = str.split(" ");
    let result = arr[0];
    for(let i=0;i<arr.length;i++){
        if(arr[i].length>result.length){
            result = arr[i];
        }
    }
return result;
}

let string = "Is Programmer a bigger word than Programming";
console.log(longWord(string));