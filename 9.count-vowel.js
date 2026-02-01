/* Write a function to count the number of vowels in a string. */

function countVowel(str){
      let count = 0;
      let vowel =['a','e','i','o','u'];
      let letters = str.toLowerCase().split("");
      for(let letter of letters){
        if(vowel.includes(letter)){
            count++;
        }
      }
      return count;
}

let string ="Counting the vowel in a string";
console.log(countVowel(string));