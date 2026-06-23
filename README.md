🍃 MongoDB Practice

Practice exercises and notes following Bro Code's MongoDB tutorial on YouTube.

All commands are run via MongoDB Shell (mongosh) on a local MongoDB instance.


📚 Topics Covered


Databases & Collections — creating, listing, and dropping databases and collections
CRUD Operations — inserting, finding, updating, and deleting documents
Query Operators — comparison ($gt, $lt, $eq), logical ($and, $or), element operators
Update Operators — $set, $unset, $inc, $push, $pull, and more
Sorting & Limiting — .sort(), .limit(), .skip()
Indexes — creating and dropping indexes for query optimization
Data Export & Import — using mongoexport and mongoimport via terminal

🛠️ Setup


Install MongoDB Community Server
Install MongoDB Shell (mongosh)
Start MongoDB service:
sudo systemctl start mongod

Open the shell:
mongosh

📤 Export & Import

Export a collection:

bashmongoexport --db=myDatabase --collection=myCollection --out=filename.json

Import it back:

bashmongoimport --db=myDatabase --collection=myCollection --file=filename.json

