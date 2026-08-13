const express = require("express")
const app = express()
const fs= require("node:fs")
const path = require("node:path")
const port = 3000
app.listen(port,()=>{
    console.log(`Server is live on port :::${port}`);
})
//?  Create an API that adds a new user to your users stored in a JSON file.
/**
 * 1- require the express
 * 2- make the server and the port
 * 3- the app.method and url 
 * 4- get the body in streams
 * 5- make the security guards
 * 6- after all checking write the body in the json file
 */
app.use(express.json());
         const usersFile = path.join(__dirname ,"users.json")
function loadUsers(req, res, next) {
  fs.readFile(usersFile, { encoding: "utf-8" }, (error, data) => {
    if (error) {
      return res.status(500).json({ Message: "Failed to read users", Success: false });
    }

   
      req.users = JSON.parse(data);


    next(); // move on to the next middleware/route handler
  });
}
function findUserById(req, res, next) {
 
    const idToFind = req.params.id || req.body.id;

  if (!idToFind) {
    return res.status(400).json({ Message: "No user id provided", Success: false });
  }

  const user = req.users.find((ele) => ele.id === idToFind);

  if (!user) {
    return res.status(404).json({ Message: "User Not Found", Success: false });
  }

  req.foundUser = user;
  next();
}
app.post("/user",loadUsers,(req , res , next)=>{

  
const {userName,email,password}=req.body

        const isExisted = req.users.find(ele=>ele.email===email)
        if(isExisted){
          return  res.status(409).send({"Message":"User Already Exists" , "Success":false
        })
        }
        req.users.push({"id":String(Date.now()),userName,email,password})
        fs.writeFile(usersFile,JSON.stringify(req.users),(error)=>{
            if(error)throw new Error("fail")
               return res.status(201).send({"Message":"User added successfully" , "Success":true , "data":req.body
        })
        })
   }) 

//? Create an API that gets all users from the JSON file
app.get("/user",loadUsers,(req,res)=>{
    res.json({"Success":true , "data":req.users})
})

//?Create an API that gets a user by their name. The name will be provided as a query parameter.
app.get("/user/getByName",loadUsers , (req,res)=>{
    const {name} = req.query
    if(!name){
    return res.status(400).json({ Message: "name is required", Success: false });
  }
    const userByName = req.users.filter(user=>user.userName.toLowerCase().includes(name.toLowerCase()))
    if(userByName.length===0){
       return res.status(404).json({"Message":"No user matches this name"})
    }
    res.json({"Success":true , "data":userByName})
})

//?Create an API that filters users by minimum age. 
app.get("/user/filter",loadUsers,(req,res)=>{
    const {minAge} = req.query
    if(!minAge){
    return res.status(400).json({ Message: "Minimum age is required", Success: false });
    }
    const minAgeUsers = req.users.filter(user=>user.age>=minAge)
    if(minAgeUsers.length===0){
       return res.status(404).json({"Message":"No user found"})
    }
    res.json({minAgeUsers})
})

//?Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params.
app.patch("/user/:id",loadUsers,findUserById,(req,res,next)=>{
    /**
     * 1. extract id from req.params
     * 2. read all useres and check if there is user with this id
     * 3. check if the email in not assigned before
     * 4. check if the user hasnt change anything
     * 5. if all good Object.assign new data
     */
   
    const {userName,password,email}=req.body
    console.log(req.body);
    
   
    const isExisted = req.users.find(ele=>ele.id===req.foundUser.id)
    if(!isExisted){
        return res.status(404).json({"Message":"User Not Found" , "Success":false})
    }
   const isEmailExists = req.users.find(ele=>ele.email ===email && ele.id !==req.foundUser.id)
   if(isEmailExists){
            return res.status(409).json({"Message":"Email already exists" , "Success":false})

   }
   if(isExisted.userName===userName && isExisted.email ===email &&isExisted.password===password){
    return res.status(400).json({"Message":"No Changes happened" , "Success":false})
   }
   Object.assign(isExisted,{userName,password,email})
   fs.writeFile(usersFile,JSON.stringify(req.users),(error)=>{
    if(error)throw new Error("fail")
   })
   res.json({"Message":"User updated successfully" , "Success":true , "data":req.body})

    })

//? Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. 
app.delete("/user{/:id}",loadUsers,findUserById,(req,res,next)=>{
const userIndex = req.users.findIndex(ele=>ele.id===req.foundUser.id)
req.users.splice(userIndex,1)
fs.writeFile(usersFile,JSON.stringify(req.users),(error)=>{
     if(error)throw new Error("fail")
        res.json({"Message":"User Deleted successfully" , "Success":true })
})

})

//?Create an API that gets User by ID.
app.get("/user/:id",loadUsers,findUserById,(req,res)=>{
    res.json({"Success":true ,"data":req.foundUser})
})
