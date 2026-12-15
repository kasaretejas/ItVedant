//1. find even numbers in given array
let values = [3,4,7,8,2,4]

let data = []
for(let value of values)
{
    if(value%2==0)
    {
        console.log(value);
        data.push(value)
    }
}
console.log(data);



let evenNumbers=values.filter((value)=>{ return value%2==0})
console.log(evenNumbers);

let evenNumbers2=values.filter(value=> value%2==0)
console.log(evenNumbers2);


let greaterThan5=values.filter(value=> value>5)
console.log(greaterThan5);


//add 5 in each numbers present insidne values array
console.log(values);
let afterAdding5 = values.map(value => value+5)
console.log(afterAdding5);

//very imp for react
//map ----> when we have to visit each item in array
//filter ---> when we have to filter data in array

//if we are not writting {} in arraow function then value will be returned automatically
//if we put {} in arraow function then we have to write return
//when to use {} in arraow function ? if we have logic more than 1 line


console.log("---- exampes ---");

let numbers = [2,-6,9,4,-3,7,2]
//1. find even using filter
let even = numbers.filter(number => number%2==0 )
console.log(even);

//2. find odd using filter
let odd  =  numbers.filter(number => number%2!=0)
console.log(odd);

//3. find negative numbers
let negative = numbers.filter(number => number<0)
console.log(negative);

//4. add 2 in each item inside numbers array
let adding2 = numbers.map(number => number+2)
console.log(adding2);

//5. find even numebers and add 1 in each
console.log(numbers);

 let result=numbers
                .filter(number => number%2==0)
                .map(number => number+1)
console.log(result);



