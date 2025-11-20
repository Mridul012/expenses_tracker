const express = require("express")
const cors = require("cors");
const authroutes = require("./routes/authroutes");
const expenseRoutes = require("./routes/expenseRoutes");


const app = express()

app.use(cors())
app.use(express.json());

app.get("/test",(req,res)=>{
    res.status(200).json({message:"hello from backend"})
})

app.use("/api/auth", authroutes);

app.use("/api/expenses", expenseRoutes);


app.listen(3000,()=>{
    console.log("server started")
})