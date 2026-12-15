//rest on array
let marks = [99,45,67,89,34]
let [math, sci , ...restOfMarks] = marks
console.log(math); //99
console.log(sci); //45
console.log(restOfMarks); //[ 67, 89, 34 ]

//rest must be last
//let [eng,...restOfMarks2, sst ] = marks


//spread in array
let a1 = [10,20]
let a2 = [55,66]
let a3 = [a1, a2] //[ [ 10, 20 ], [ 55, 66 ] ]
console.log(a3);

let a4 = [...a1, ...a2] //[ 10, 20, 55, 66 ]
console.log(a4);

let a5 = [100,200, ...a2, 900, ...a1, 800]
console.log(a5);

//rest in object
let employee = {id:34, name:"raj", age:67, city:"pune"}
let {id, name, ...restOfEmployeeDetails} = employee
console.log(id);
console.log(name);
console.log(restOfEmployeeDetails);


//spread in object
let obj1 = {id:45, name:"amit"}
let obj2 = {city:"thane", age:89, name:"sumit"} 

let obj3 = {...obj1, ...obj2}; //here name will be overridden
console.log(obj3);



