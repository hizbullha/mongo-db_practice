//first command to show the total databases.
show dbs
//making a new database thru the "use" command.
use saif
//putting in a collection into the newly created database.
db.createCollection("Students")
//putting in data into the database.
db.Students.insertOne({name: "Ali", age:30, gpa:3.1})
//using the "find()" function to find all of the data in the database.
db.Students.find()
//inserting many  instances of data in the database.
 db.Students.insertMany([{name: "Ali", age:30, gpa:3.1},{name: "Zain", age:12, gpa:3.4},{name:"zak", age:13, gpa:4.0}])
//inserting  many variable types into a single instance.
db.Students.insertOne({ name: "Larry", age: 32, gpa: 2.8, dayScholar: false, registerDate: new Date(), graduationDate: null, courses: ["bio", "chem", "maths"], address: { street: "street 39", city: "Islamabad", zipCode: 12345 } })

