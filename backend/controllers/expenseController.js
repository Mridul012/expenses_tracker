const fs = require("fs");
const path = require("path");

const expenseFile = path.join(__dirname, "../data/expenses.json");

function loadExpenses() {
  return JSON.parse(fs.readFileSync(expenseFile, "utf-8"));
}

function saveExpenses(expenses) {
  fs.writeFileSync(expenseFile, JSON.stringify(expenses, null, 2));
}



function addexpense(req,res){
    const { userId, title, amount } = req.body;

    if (!userId || !title || !amount) {
        return res.status(400).json({ message: "All fields are required" });
      }
    
    const expenses = loadExpenses();

    const newexpense = {
        userId,
        title,
        amount:Number(amount),
        date: new Date().toISOString
    }

    expenses.push(newExpense);
    saveExpenses(expenses);
  
    res.status(201).json({ message: "Expense Added" });



}


function getExpenses(req, res) {
    const { userId } = req.params;
    const expenses = loadExpenses().filter((exp) => exp.userId == userId);
    res.json(expenses);
  }