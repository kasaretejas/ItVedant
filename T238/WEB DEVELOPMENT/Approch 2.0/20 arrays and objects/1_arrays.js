//we store value inside varibale
//we can store only one value inside one varibale
//what if we want to store multiple values in single varibale ?
    //---> use Array!

//array :
    //used to store multiple values in single varibale
    //can store unlimited (no fixed length/size)
    //can store multiple data types value in single arrays (NOT RECOMONDED)
    //to acces array elements we have to use index, and index starts from 0

//example :
    let marks = [67,90,67, 34,99]  
    
//operations on array :
    console.log(marks); //display all values

    console.log(marks.length); //get total elements in array

    console.log(marks[0]); //get element at specific index

    marks.push(56) //add at the end
    console.log(marks);

    marks.unshift(78) //add at the start
    console.log(marks);

    marks.pop() //removes last value
    console.log(marks);

    marks.shift() //removes first value
    console.log(marks);

    //get index based on item
    //sum
    //sort
    //update value at specific index
    //occurance of items
    //max and  min
    //even and odd


//nested array : array indided array
let values = [ [99,88] , [200,500] ]
console.log(values[0]); //[ 99, 88 ]
console.log(values[0][1]);

//loops on array
let prices = [99,199,159,99,250]
console.log("--- simple for loop ---");
for(let index = 0; index < prices.length; index++)
{
    console.log(prices[index]); //prices[0]    
}



console.log("---  for of loop ---");
for(let price of prices)
{
    console.log(price); 
}


    