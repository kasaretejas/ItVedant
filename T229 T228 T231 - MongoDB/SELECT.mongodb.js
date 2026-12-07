//select database
use("tcs")
//get all records
db.employee.find() //select * from employee;
db.employee.find().pretty()

//get one/first records
db.employee.findOne()

//find all with condition
db.employee.find({married:false}) //select * from employee where married=true;

//get all records but limited fiels
//db.employee.find({PREDICATE --> WHERE_CONDITION},{FIELD_NAME})
//if we are not defining any predicate, then it will consider as undefined
db.employee.find({},{name:1})
db.employee.find({},{name:1,_id:0})

//name of employees who are not married
db.employee.find({married:false},{name:1,_id:0})

//get all employees name and address who are married
db.employee.find({married:true},{name:1,address:1,_id:0})

//all details (all fields) of married people
db.employee.find({married:true})

//employee with python skill  (selection from array)
db.employee.find({skills:"python"})

//employee from city nashik (selection from object)
db.employee.find({"address.city":"nashik"})

//----- comparision operators : $gt, $lt, $gte, $lte, $ne, $eq (we can write equality without $eq)
db.employee.find( {salary: {$gt:30000} })
db.employee.find( {salary: {$lt:30000} })
db.employee.find( {salary: {$gte:30000} })
db.employee.find( {salary: {$lte:30000} })
db.employee.find( {salary: {$ne:30000} })
db.employee.find( {salary: {$eq:30000} })
db.employee.find( {salary: 30000 })

//----- and or
//get employees having salary greater than 30000 and lives in mumbai
db.employee.find({salary: {$gt:30000}})
db.employee.find({"address.city":"mumbai"})
db.employee.find( {salary: {$gt:30000}, "address.city":"mumbai"})
{$or:[{salary: {$gt:30000}, "address.city":"mumbai"}]}



db.employee.find( 
    {
        $or:[
                {salary: {$gt:30000}}, 
                {"address.city":"nagpur"}
            ]
    })

//----- between, not between : there is no between keyword
//get employees having salary between 30000 and 60000
db.employee.find({
  salary: 
  {
    $gte: 30000,
    $lte: 60000
  }
})
//NOTE : includes 30000 and 60000
db.employee.find({
  $or: [
    { salary: { $lt: 25000} },
    { salary: { $gt: 35000 } }
  ]
})



//----- not, in, not in
//Employees whose salary is NOT greater than 30000
db.employee.find({
    salary: { $not: { $gt: 30000 } }
})
//Employees who are NOT married
db.employee.find({
    married: { $not: { $eq: true } }
})
//Employees working in Pune or Mumbai
db.employee.find({
    "address.city": { $in: ["pune", "mumbai"] }
})
//Employees having Java or Python skills
db.employee.find({
    skills: { $in: ["java", "python"] }
})

//Employees who are NOT from Pune or Mumbai
db.employee.find({
    "address.city": { $nin: ["pune", "mumbai"] }
})
//Employees who do NOT have Java or Python skills
db.employee.find({
    skills: { $nin: ["java", "python"] }
})


//----- order by
//Display employees in ascending order of salary.
db.employee.find().sort({
    salary: 1
})
//Display employees in descending order of salary.
db.employee.find().sort({
    salary: -1
})
//Display employees in ascending alphabetical order of names (A to Z).
db.employee.find().sort({
    name: 1
})
//Display employees according to Date of Joining (oldest to newest).
db.employee.find().sort({
    doj: 1
})
//----- string - starts with ends with
//Find employees whose names start with 'r'.
db.employee.find({
    name: { $regex: "^r" }
})
//Find employees whose names end with 'a'.
db.employee.find({
    name: { $regex: "a$" }
})
//Find employees whose names contain 'a'.
db.employee.find({
    name: { $regex: "a" }
})
//Find employees whose names start with 'R' or 'r'.
db.employee.find({
    name: { $regex: "^r", $options: "i" }
})
//----- limit and offset
//Display only the first 3 employee records.
db.employee.find().limit(3)
//high paid
db.employee.find().sort({
    salary: -1
}).limit(1)