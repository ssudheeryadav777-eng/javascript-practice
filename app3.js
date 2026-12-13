// first program 

// let num  = 15; 

// if((num%3===0)&&(num+1==16)) {
//     console.log("safe");
// }

// else {
//     console.log("unsafe")
// }

// second program 
// to find a string is good or not 

let str = "annand" ;

if((str[0]=='a') && str.length>3) {
    console.log("this is a good string")
} 

else {
    console.log("this is not a good string");
}
// third program 
// truthy and falsy 

if(8) {
    console.log("it has true value");
}

if(" ") {
    console.log("it has false value")
}
// fourth program 
//  switch statement 

let color = "green" ;

switch (color) {
    case  "red" : 
    console.log("stop");
    break ; 
    case "yellow" : 
    console.log("wait");
     break ;
    case "green" : 
    console.log("go");
     break ;
    default : 
    console.log("boken light");
     break ;
}