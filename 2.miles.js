function milesToKm(miles){
    
    let result = miles*1.60934;
    console.log(miles,"miles is",result,"kilometer");
}

let km = milesToKm(5);

function kmToMiles(km){
    
    let result = km*0.621371;
    console.log(km,"kilometers is",result,"miles");
}

let miles = kmToMiles(8);
