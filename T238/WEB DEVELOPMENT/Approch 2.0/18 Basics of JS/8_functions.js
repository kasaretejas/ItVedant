//check notes

//create function to add two numbers
function addTwoNum()
{
    let n1=12;
    let n2=5;
    console.log(n1+n2);
}

addTwoNum()

console.log("hello".toUpperCase()); //toUpperCase() is built in function in js

//in above addTwoNum() function whenever we execute, everytime we will get
//same output becase the values are static. to make values dynamic (if we change input, output will be chnaged!), we have to use parametrs and arguments

function multiply(n1, n2)  //n1 and n2 are  parametrs
{
    console.log(n1*n2);
    
}

multiply(7,9) //7 and 9 are arguments
multiply(4,8) //4 and 8 are arguments

//parameters : 
    // values required for the function
    // while declaring a function

//arguments : 
    // values passed to the function
    // while calling a function