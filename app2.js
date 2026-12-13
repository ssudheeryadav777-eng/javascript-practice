console.log("the total marks in a subject is 100") ;

let marks = 97 ;

console.log(`if a student gets the marks ${marks} then the perfomance will be below `);



if ((marks>=90) && (marks<=100)) {
     console.log(" Result  : Excellent ");
     console.log("Grade : A+");

}

else if ((marks>=80) && (marks<90)) {
    console.log(" Result  : Best ");
    console.log("Grade : A");
    
}

else if ((marks>=70) && (marks<80)) {
    console.log(" Result  : Better");
    console.log("Grade : B");
    
}

else if ((marks>=60) && (marks<70)) {
    console.log(" Result  : Good");
    console.log("Grade : c ");
    
}


else if ((marks>=50) && (marks<60)) {
    console.log(" Result  : Average");
    console.log("Grade : D ");
    
}

else if ((marks>=33) && (marks<50)) {
    console.log(" Result  : Poor");
    console.log("Grade : D ");
    
}

else {
    console.log("Result : Fail ");
    console.log("Work hard");

}
