// 'AND' logic operator allows for checking of both conditions and then giving the relevant response.
db.Students.find({$and: [{fullTime: true}, {age: {$lte: 22}}]})

// 'OR' logic operator allows for checking of both conditions and if even one is correct the condition is deemed correct.
db.Students.find({$or: [{fullTime: true}, {age: {$lte: 22}}]})

// 'NOR' logic operator allows for deeming of the condition as true is neither is true.
db.Students.find({$nor: [{fullTime: true}, {age: {$lte: 22}}]})

//This command allows for checking of values less than the condition implied.
db.Students.find({age: {$lt: 30}})

//This command allows us to check for the values inverse of what we've required.
db.Students.find({age:{$not: {$gte: 30}}})
