//This is the delete command used to delete an entry from your database.
db.Students.deleteOne({name:"Larry"})

//This command is used to delete many instances having satisfied the corresponding condition.
db.Students.deleteMany({fullTime: false})

//This command is used to delete the entries without a date.
db.Students.deleteMany({registerData: {$exists: false}})

//************IMPORT AND IMPORT THRU TERMINAL*************************//
//EXPORTTTTTT
mongoexport --db=saif --collection=Students --out=firstdb.json

//IMPORTTTTTT
mongoimport --db=saif --collection=Students --file=firstdb.json --drop


