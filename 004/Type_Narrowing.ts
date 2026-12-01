 
//Type Narrowing means converting a broad type into a more specific type after checking its value.

//Type Narrowing is the process of reducing a variable's possible types to a specific type using conditions or checks.

//Type Narrowing = Making the type more specific.

//  Type Narrowing
 function getChai(kind: string | number){
    if (typeof kind === "string"){
        return `Making ${kind} chai...`;
    }

    return `Chai order for ${kind}`
 }

console.log(getChai("Ginger"));
console.log(getChai(2));


// Type Narrowing
 function servechai(msg?: string){
    if(msg)
{
    return `serving ${msg}`;
} 
return `serving default masala chai`;
}

console.log(servechai());


//Type Narrowing
function orderChai(size: "medium"| "small" | "Large"| number){
    if(size === "small"){
         return `small cutting chai.....`
    }
       
    if(size === "medium"){
        return `One medium chai plz.....`
}

    if(size === "Large"){
        return `One Large chai plz.....`
}

return `chai order for ${size}`

}

console.log(orderChai(2));



