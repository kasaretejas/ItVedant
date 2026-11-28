use("tcs")
//get all records
db.employee.find()
db.employee.find().pretty()

//get one/first records
db.employee.findOne()

//find all with condition
db.employee.find({married:false}) //this will show all fields

//get all records but limited fiels
//db.employee.find({PREDICATE --> CONDITION},{FIELD_NAME})
//if we are not defining any predicate, then it will consider as undefined
db.employee.find({},{name:1})
db.employee.find({},{name:1,_id:0})

//get all employees name who are not married
db.employee.find({married:false},{name:1,_id:0})

//get all employees name and address who are married
db.employee.find({married:true},{name:1,address:1,_id:0})