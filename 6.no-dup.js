function noDup(arr){
    let uniq=[];
     for(let nam of arr){
       if(uniq.includes(nam)===false){
        uniq.push(nam);
        
       }
     }
     return uniq;
}

let name2 = ["Ami", "Ami", "Silvi", "Adachi", "Aki", "Aki", "Haru"];
let unique = noDup(name2);
console.log(unique);