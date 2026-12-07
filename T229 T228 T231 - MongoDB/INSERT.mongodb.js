use("tcs");
db.createCollection("employee");

//inserting one record ---> db.COLLECTION_NAME.insertOne({})
db.employee.insertOne(
  {
    "id":12,
    "name":"raj",
    "address":{"city":"pune", "pincode":123456},
    "skills":["java","sql","python"],
    "married":true,
    "salary":35000,
    "login": Timestamp() ,
    "doj":new Date("2026-01-01")
}
)

//inserting many record ---> db.employee.insertMany([{},{},{}])
db.employee.insertMany([
    {
        "id": 13,
        "name": "priya",
        "address": { "city": "mumbai", "pincode": 400001 },
        "skills": ["java", "spring boot", "mysql"],
        "married": false,
        "salary":45000,
        "login": Timestamp(),
        "doj": new Date("2025-06-15")
    },
    {
        "id": 14,
        "name": "amit",
        "address": { "city": "nashik", "pincode": 422001 },
        "skills": ["python", "django", "mongodb"],
        "married": true,
        "salary":30000,
        "login": Timestamp(),
        "doj": new Date("2024-03-10")
    },
    {
        "id": 15,
        "name": "sneha",
        "address": { "city": "pune", "pincode": 411001 },
        "skills": ["html", "css", "javascript", "react"],
        "married": false,
        "salary":29000,
        "login": Timestamp(),
        "doj": new Date("2023-11-20")
    },
    {
        "id": 16,
        "name": "rohit",
        "address": { "city": "thane", "pincode": 400601 },
        "skills": ["java", "sql", "hibernate"],
        "married": true,
        "salary":65000,
        "login": Timestamp(),
        "doj": new Date("2022-08-05")
    },
    {
        "id": 17,
        "name": "neha",
        "address": { "city": "nagpur", "pincode": 440001 },
        "skills": ["python", "machine learning", "sql"],
        "married": false,
        "salary":23000,
        "login": Timestamp(),
        "doj": new Date("2026-02-01")
    }
])