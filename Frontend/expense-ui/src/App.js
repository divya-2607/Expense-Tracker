import { useState, useEffect } from "react";
import axios from "axios";

function App() {

const [title,setTitle] = useState("");
const [amount,setAmount] = useState("");
const [expenses,setExpenses] = useState([]);

const loadExpenses = ()=>{
 axios.get("http://localhost:5000/api/expenses")
 .then(res=>setExpenses(res.data));
}

useEffect(()=>{
 loadExpenses();
},[]);

const addExpense = ()=>{
 axios.post("http://localhost:5000/api/expenses/add",{
  title:title,
  amount:amount
 }).then(()=>{
  loadExpenses();
 });
}

const deleteExpense = (id)=>{
 axios.delete(`http://localhost:5000/api/expenses/${id}`)
 .then(()=>{
  loadExpenses();
 });
}

return (
<div style={{textAlign:"center"}}>

<h2>Expense Tracker</h2>

<input
placeholder="Expense Name"
onChange={(e)=>setTitle(e.target.value)}
/>

<input
placeholder="Amount"
onChange={(e)=>setAmount(e.target.value)}
/>

<button onClick={addExpense}>
Add
</button>

<h3>Expense List</h3>

{
expenses.map((e)=>(
<div key={e._id}>
{e.title} - ₹{e.amount}

<button onClick={()=>deleteExpense(e._id)}>
Delete
</button>

</div>
))
}

</div>
);

}

export default App;
