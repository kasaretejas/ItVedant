//destructure : 
    // unpacking array or object elements into single variable

//array destructing
let marks = [45,99,56]  //packing of array values/elements
    //1. create variables as same numbers as array values
    //2. use [] since we are destructing array
let [math, english, science] = marks //unapcking of array /destructing of array

console.log(marks);

console.log(math);
console.log(english);
console.log(science);

console.log("----variable count less than value count----");
let [a,b] = marks
console.log(a); //45
console.log(b); //99

console.log("----skipping value----");
let [x,,z] = marks
console.log(x); //45
console.log(z); //56

//object destructing
console.log("----- object destructing -------");

let employee = {id:24, name:"raj", city:"pune"}
    //1. create variable having exact same name as keys in the object
    //2. use {} since we are destructing object

// let {id, name, phone} = employee
// console.log(id);
// console.log(name);
// console.log(phone);

//while object destructing you can chnge sequence
let {name, id} = employee
console.log(id);
console.log(name);





