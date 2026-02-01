/* Write a function to convert temperature from Celsius to Fahrenheit. */

function celToFahren(celsius){
    let fah = (celsius*9/5) + 32;
    console.log(celsius,"celsius is", fah, "fahrenheit");
}

let fah = celToFahren(9);
