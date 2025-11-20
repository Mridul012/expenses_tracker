const fs = require("fs");
const path = require("path");
const express = require("express")

const app = express()

app.use(express.json());

const usersFile = path.join(__dirname, "../data/users.json");

function loadUsers() {
    return JSON.parse(fs.readFileSync(usersFile, "utf-8"));
  }
  

function saveUsers(users) {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  }






function signup(req,res){
    const { name,email,password} = req.body
    if (!name || !email || !password){
        return res.status(400).json({message:"all fields required"})
    }
    
    const users = loadUsers();
    
    const exists = users.find((u)=>u.email ===email);
    
    if(exists){
        return res.status(400).json({message:"user exists"})
    }
    
    const newuser = {
        name,
        email,
        password
    };
    
    users.push(newuser)
    saveUsers(users)
    
    res.status(201).json({
        message:"signup successful"
    })

}




function login(req,res){
    const {email,password} = req.body

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password required" });
      }

    if (!email || !password) {
        return res.status(400).json({ message: "email and password required" });
      }

    const users = loadUsers();

    const user = users.find((u)=>u.email && u.password == password);

    if (!user){
        return res.status(401).json({message:"invalid credentials"})
    }

    res.json({
        message: "Login successful"});
}

module.exports = {signup,login}









