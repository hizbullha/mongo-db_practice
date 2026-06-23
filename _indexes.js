 //Indexes allow us to search efficiently by organizing the data in a data structure letting the database engine pinpoint specific data without going thru each instance.
db.Students.createIndex({name: 1})

//The above function makes an index after which searching for a particular set doesn't takes up too much time.

//The function below allows us to check for the total indexes, and the other function allows to drop a particular index.
db.Students.getIndexes()
db.Students.dropIndex("name_1") 

