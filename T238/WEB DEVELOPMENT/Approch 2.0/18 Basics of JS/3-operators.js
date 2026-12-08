//why operators  :
        //to perform operation on data
//operators are symbols which used to perform operation on data

//operators in JS
    //1. arithmatic -----> +,-,*,/,%
    //2. assigmnent -----> =, +=, -=, *=, ...
    //3. comparision ----> >,<, >=, <=, ==, !=, ===
    //4. logical --------> &&, ||, !
    //5. unary ----------> ++, --
    //5. ternary --------> ?:

//1. arithmatic -----> +,-,*,/,%
console.log("---- arithmatic ----");
console.log(12+4);
console.log(12-4);
console.log(12/4); //3
console.log(12/5); //2.4
console.log(12*4);
console.log(12%4); //0 : what is reminder(Baki) after dividing 12 by 4
console.log(12%5); //2 : what is reminder(Baki) after dividing 12 by 5

console.log("hi"+"bye");
console.log("hi"*3); //NaN


//2. assigmnent -----> =, +=, -=, *=, ...
console.log("---- assigmnent ----");
let a = 20;
console.log(a); //20
a = a+5
console.log(a); //25
a+=2 //a=a+2
console.log(a); //27
a-=10
console.log(a); //17


//3. comparision ----> >,<, >=, <=, ==, !=, ===
console.log("---- comparision ----");
console.log(12>5);
console.log(12<5);
console.log(5>5);
console.log(5>=5);
console.log(5<5);
console.log(5<=5);
console.log(12!=5);
console.log(5==5);

console.log("App">"apple"); //3>5 ---> f
console.log("App">"apple"); //char by char comparision of ascii code . A>a (65>97)
console.log("Apple">"app"); //5>3 ---> t
//above comparision is based on ASCII value
//ASCII value of A is 65 and a is 97

//understanding ===
console.log(5.0 == 5); //t
console.log("5" == 5); //t
// == operator compares value/content irrspective of its data type
console.log(5.0 === 5); //t ---> both, content and data types are same
console.log("5" === 5); //f ---> content is same but data type is different
// == operator compares  both, value/content and its data type


//4. logical --------> &&, ||, !
console.log("---- logical ----");
console.log(12>5 && 12>7); //true && true
//logical always work on boolean. therfore we write conditions that gives result as true OR false
// && ---> gives result as true if all conditions are true
// || ---> gives result as true if at least one consdition must be true
// ! ----> reverse the result

console.log(12>5 && 12>7 && 12>67); //f
console.log(12<5 || 12<7 || 12<67); //t
console.log(! (12>5)); //f ! true
console.log(! (2>5)); //t  ! false


//5. unary ----------> ++, --
console.log("---- unary ----");
// ++ ----> increment operator ---> x++ : post increament, ++x : pre increment
// -- ---->decreament operator ---> x-- : post decreament, --x : pre decreament

//x++/x-- : display x first then do inc/dec in next usage
//++x/--x : first then do inc/dec then display x 
let b = 4;
console.log(b++ + ++b); //4 + 6

let x = 3
console.log(--x + x++ - x++ + x--); //2 + 2 - 3 + 4


//5. ternary --------> ?:
// condition ? logic if condition is true : logic if condition is false
console.log("---- ternary ----");
console.log(12>5 ? "YES" : "NO" );





























































