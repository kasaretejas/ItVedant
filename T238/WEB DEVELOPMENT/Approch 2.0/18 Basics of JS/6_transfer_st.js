let prices =      [299,499,199,399,999,499,599,199,699]
//index/position    0   1   2  3    4   5   6   7   8

console.log(prices[2]); //199 
//prices[2] :accessing values from array based on index 
// syntax : arrayName[index]

//display all prices one by one in given array prices
for(let index=0; index<=8; index++)
{
    console.log(prices[index]);
}

//console.log(index); //ReferenceError: index is not defined

//do not buy item worth 499, buy all others
console.log("---------continue---------------");
for(let index=0; index<=8; index++)
{
    if(prices[index]==499)
    {
        continue
    }
    else
    {
        console.log(`item worth ${prices[index]} added to cart`);
        
    }
}


//stop byuing as soon as you get item worth 199
console.log("---------break---------------");
for(let index=0; index<=8; index++)
{
    if(prices[index]==199)
    {
        break
    }
    else
    {
        console.log(`item worth ${prices[index]} added to cart`);
        
    }
}










