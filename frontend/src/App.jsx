import { useState } from "react";
import "./App.css";

function App() {
  const [showSignup, setShowSignup] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  // Expense states
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  async function handleSignup() {
    const res = await fetch("http://localhost:3000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    setMessage(data.message);
  }

  async function handleLogin() {
    const res = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setMessage(data.message);

    if (res.ok) {
      setUser(data.user);
    }
  }

  async function handleAddExpense() {
    const res = await fetch("http://localhost:3000/api/expenses/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, title, amount }),
    });

    const data = await res.json();
    setMessage(data.message);
  }

  async function fetchExpenses() {
    const res = await fetch(`http://localhost:3000/api/expenses/${user.id}`);
    const data = await res.json();
    setExpenses(data);
  }

  function handleLogout() {
    setUser(null);
    setEmail("");
    setPassword("");
    setMessage("Logged out successfully");
  }

  return (
    <div className="app">
      <h2>Expense Tracker App</h2>

      {user ? (
        <div>
          <h3>Welcome {user.name} 🎉</h3>

          <button onClick={handleLogout}>Logout</button>
          <br /><br />

          <input
            type="text"
            placeholder="Expense Title"
            onChange={(e) => setTitle(e.target.value)}
          /><br /><br />

          <input
            type="number"
            placeholder="Amount"
            onChange={(e) => setAmount(e.target.value)}
          /><br /><br />

          <button onClick={handleAddExpense}>Add Expense</button>
          <br /><br />

          <button onClick={fetchExpenses}>Show My Expenses</button>

          <ul>
            {expenses.map((exp) => (
              <li key={exp.id}>
                {exp.title} - ₹{exp.amount}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div>
          {showSignup && (
            <>
              <input
                type="text"
                placeholder="Name"
                onChange={(e) => setName(e.target.value)}
              /><br /><br />
            </>
          )}

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          /><br /><br />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          /><br /><br />

          {showSignup ? (
            <button onClick={handleSignup}>Signup</button>
          ) : (
            <button onClick={handleLogin}>Login</button>
          )}

          <br /><br />

          <button onClick={() => setShowSignup(!showSignup)}>
            {showSignup ? "Already have an account? Login" : "Create new account"}
          </button>
        </div>
      )}

      {message && <p>{message}</p>}
    </div>
  );
}

export default App;



















// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   // const [data, setData] = useState("")

//   // async function handle() {
//   //   const res = await fetch("http://localhost:3000/test")
//   //   const ans = await res.json()
//   //   setData(ans.message)
    
//   // }

//   return (
//     <>










    
//     {/* <button onClick={handle}>get</button>
//     <h1>{data}</h1>
//        */}
//     </>
//   )
// }

// export default App
