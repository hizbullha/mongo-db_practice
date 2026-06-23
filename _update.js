//updating and adding the  parameter of fulltime:false in  the data where there is  ali. However this can be detrimental since we can have matching values, so in that case we choose id, which is unique for each instance. 
 db.Students.updateOne({name: "ali"},{$set:{fullTime:false}})

//update the content of the parameters thru the updateOne command, in this case updating the  fullTime valur to true for the object ID.
db.Students.updateOne({_id:ObjectId('6a39f45666e30fe2a39df8a4')}, {$set:{fullTime:true}})

//update can be used to unset  the parameters as well as is done in this command.
db.Students.updateOne({_id:ObjectId('6a39f45666e30fe2a39df8a4')}, {$unset:{fullTime:""}})

//update can be used to changed the parameters for all of the entries all at once as well.
db.Students.updateMany({},{$set: {fullTime:false}})

//update can be used to update values for multiple entries as well as check to applying a condition as well as done below.
db.Students.updateMany({fullTime:{$exists:false}}, {$set:{fullTime:true}})
