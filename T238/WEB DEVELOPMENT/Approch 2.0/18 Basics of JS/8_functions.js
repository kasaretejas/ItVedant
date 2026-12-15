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

console.log("----- function variations --------");

//1. simple function
function sum(a,b)
{
    console.log(a+b);
}
sum(10,2)

//2. function with return : if we want to use result of function , outside of function
function add(a,b)
{
   let result = a+b //since result is blocked scope we cant access/use outside
   return result //sends value/result to function call (line 49,50,51)
}
add(30,6)
console.log(add(90,4));
let output = add(87,1)
console.log(output);
console.log(output);

//3. assignning function to variable
let total=function (x,y)
            {
                let result = x+y
                return result
            }

total(67,2)

//4. arraow function
let addition= (x,y) =>
            {
                let result = x+y
                return result
            }

addition(67,2)
console.log(addition(67,2));

// real use of arrow function (create function that print hello)
let sayHello = (name) => 
    {   
        console.log(`hello ${name}`); 
    }
sayHello("sumit")


