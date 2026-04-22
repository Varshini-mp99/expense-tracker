let editId = null

async function addExpense() {

let title = document.getElementById("title").value;
let amount = document.getElementById("amount").value;
let date = document.getElementById("date").value;
let category = document.getElementById("category").value;

if(editId === null){

await fetch("http://localhost:5000/expenses", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({ title, amount, date, category })
})

}else{

await fetch("http://localhost:5000/edit/" + editId, {
method: "PUT",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({ title, amount, date, category })
})

editId = null
}

loadExpenses()
}

async function editExpense(exp){

document.getElementById("title").value = exp.title
document.getElementById("amount").value = exp.amount
document.getElementById("date").value = exp.date
document.getElementById("category").value = exp.category

editId = exp._id
}

async function deleteExpense(id) {

await fetch("http://localhost:5000/delete/" + id, {
method: "DELETE"
})

loadExpenses()
}

async function loadExpenses() {

let res = await fetch("http://localhost:5000/expenses")
let data = await res.json()

let list = document.getElementById("list")
let total = 0

list.innerHTML = ""

data.forEach((exp) => {

let li = document.createElement("li")

li.innerHTML = `
${exp.category} - ${exp.title} - ₹${exp.amount} - ${exp.date}
<button onclick='editExpense(${JSON.stringify(exp)})'>✏️</button>
<button onclick="deleteExpense('${exp._id}')">❌</button>
`

list.appendChild(li)

total += Number(exp.amount)

})

document.getElementById("total").innerText = "Total: ₹" + total
}

loadExpenses()