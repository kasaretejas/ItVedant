//let marks = [90,67,23,99]
//in above array, i dont get which marks are for which subject
//what if we put sybject name in front of marks?
    //math:90, css:67, java:23, js:99
    //so we put values with what subject they belongs
    //instead of subject we generalize it with word "key"

//so basically we put element in pair (key-value pair) ----> Object

//what is object?
    //used to store data in key value pair
    //duplicate keys are not allowed

//example
    let employee = {"id":102, "name":"raj", "city":"pune", "age":45}

//operations
    console.log(employee);

    console.log(employee.name);
    console.log(employee.phone);

    //get total key value pairs in object

    employee.salary = 38000
    console.log(employee);
    employee.name = "amit" //if key is present, override existing value
    console.log(employee);

    delete employee.age
    console.log(employee);

    console.log(Object.keys(employee)); //[ 'id', 'name', 'city', 'salary' ]
    console.log(Object.values(employee)); //[ 102, 'amit', 'pune', 38000 ]
    console.log(Object.entries(employee));
    

    let keys = Object.keys(employee)
    for(let key of keys)
    {
        //console.log(employee.'id');
        //console.log(employee.id);   
        console.log(employee[key]);
        
    }

    for(let [key, value] of Object.entries(employee))
    {
        console.log(`${key} --> ${value}`);
    }



    
    
    