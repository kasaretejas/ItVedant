// create database 
use("college");

//create collection in database
db.createCollection("student");
db.createCollection("teacher");

//get name of all databases
show("databases");

//get name of currently selected database
db.getName();

//get name of all collection in current db
show("collections");

//drop collection
db.student.drop();
show("collections");

//drop database
db.dropDatabase();
show("databases");
