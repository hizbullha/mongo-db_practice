//finding student or a data of specific paramaeters.
db.Students.find({name:"Larry"})
db.Students.find({gpa:"Larry"})
//finding specific parameters thru find function  and utilizing query as well as projection.
db.Students.find({},{gpa: true, _id: false, name: true})
//various parameters can be excluded or included from the output for the function as done above  by  excluding the object id from the output.


