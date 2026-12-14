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





