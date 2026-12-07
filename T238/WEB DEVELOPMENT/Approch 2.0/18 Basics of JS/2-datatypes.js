//datatypes tells us what kind/type of data variable has
//  1. number (all decimal and all non decimal)
//  2. string ---> all characters
//  3. boolean ---> only 2 values: true and false
//  4. undefined ---> varibale without a value
//  5. null
//  6. array
//  7. object

let a = 19;
console.log(typeof(a));  //console.log(typeof(19));

console.log("---- data types -----");
console.log(typeof(25));
console.log(typeof(25.7));
console.log(typeof(-25));
console.log(typeof(-25.89));

console.log(typeof("hello"));
console.log(typeof('bye'));
console.log(typeof('s'));
console.log(typeof(`js`)); //string in backtic is also called as template string
let name= "raj"
console.log(`my name is ${name}`);


console.log(typeof(true));
console.log(typeof(false));

let city;
console.log(typeof(city)); 

//in js, null, array and object come inside "object" data type only
//there is no keyword like array or null in js for data type
console.log(typeof(null));
let marks = [10,20,30]
console.log(typeof(marks));
let student = {name:"amit", age:56}
console.log(typeof(student));




