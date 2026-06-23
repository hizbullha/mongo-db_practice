//sorting in the ascending order we keep the value '1'.
 db.Students.find().sort({gpa: 1})
//sorting in the descending order, we keep the value '-1'.
 db.Students.find().sort({gpa: -1})
//NOTE: the ascneding and descending order of sorting can be used for other variable types as well
//*****************************LIMITING**********************//
//Limiting the number of documents returned to 1.
 db.Students.find().limit(1)
//limiting the number of documents and sorting in ascending order.
 db.Students.find().sort({gpa:1}).limit(1)

