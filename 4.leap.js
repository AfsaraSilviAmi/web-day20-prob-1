function leapYear(year){
    if((year%100!==0)&&(year%4==0)){
        console.log(year,"is a leap year") ;
    }
    else if(year%400==0){
        console.log(year,"year is a leap year");
    }
    else{
        console.log(year, "year is NOT a leap year");
    }
}

let year = leapYear(2024);