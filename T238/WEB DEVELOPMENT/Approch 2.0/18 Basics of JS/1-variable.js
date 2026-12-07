//variables are used to store data

//how to store data exactly
//variable_name = value ----> we have assigned value to variable
//name = "raj" ----> we have assigned raj to name
//age = 40     ----> we have assigned 40 to age

//there are 3 approches to store data in varibale in js
var a = 10;
let b = 20;
const c= 30;
console.log(a,b,c); //console.log() is used print conent on the console
//while declaring varibale in js, we have to either of three prefix : var, let or const

//main diff between var, let and const
//opening and closing {} are called as block in js. this block can be of loop, function, conditional st etc
//if we put vairables with var, let or const inside {} then we cant access let and const outisde of that {}
{
    var d = 11;
    let e = 22; //let is called as blocked scope
    const f= 33; //const is called as blocked scope
}
console.log(d);
//console.log(e); //e is not defined
//console.log(f); //f is not defined

//2. we cant change/update value of const, yes we can change value of var and let
var g = 100;
let h = 200;
const i= 300;

g = 101;
h = 201;
//i = 301; //Assignment to constant variable.

//3. re-declaration not possible with let and const, possible with var
var j = 66;
let k = 77;
const m= 88;

var j = 6;
//let k = 7;   Cannot redeclare block-scoped variable 'k'
//const m= 8;  Cannot redeclare block-scoped variable 'm'




