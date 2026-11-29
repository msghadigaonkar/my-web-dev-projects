function updateUI() {
  tableBody.innerHTML = "";

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(txn => {
    if (txn.type === "income") {
      totalIncome += txn.amount;
      
    } else {
      totalExpense += txn.amount;
    }

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td data-label="Description">${txn.description}</td>
      <td data-label="Amount">₹${txn.amount}</td>
      <td data-label="Type" class="${txn.type === "income" ? "type-income" : "type-expense"}">
        ${txn.type}
      </td>
      <td data-label="Date">${txn.date}</td>
    `;
    tableBody.appendChild(tr);
  });

  incomeEl.textContent = `₹${totalIncome}`;
  expenseEl.textContent = `₹${totalExpense}`;
  balanceEl.textContent = `₹${totalIncome - totalExpense}`;
}







// Select elements
const descriptionInput = document.querySelector('input[type="text"]');
const amountInput = document.querySelector('input[type="number"]');
const typeSelect = document.querySelector('select');
const dateInput = document.querySelector('input[type="date"]');
const addBtn = document.querySelector('button');

const incomeEl = document.querySelector('.income');
const expenseEl = document.querySelector('.expense');
const balanceEl = document.querySelector('.balance');

const tableBody = document.querySelector('tbody');

// Store transactions
let transactions = [];

// Add transaction
addBtn.addEventListener('click', () => {
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeSelect.value;
  const date = dateInput.value;

  if (!description || !amount || !type || !date) {
    alert("Please fill all fields");
    return;
  }

  const transaction = {
    id: Date.now(),
    description,
    amount,
    type,
    date
  };

  transactions.push(transaction);
  updateUI();
  clearForm();
});

// Update UI
function updateUI() {
  tableBody.innerHTML = "";

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(txn => {
    if (txn.type === "income") {
      totalIncome += txn.amount;
    } else {
      totalExpense += txn.amount;
    }

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td data-label="Description">${txn.description}</td>
      <td data-label="Amount">₹${txn.amount}</td>
      <td data-label="Type" class="${txn.type === "income" ? "type-income" : "type-expense"}">
        ${txn.type}
      </td>
      <td data-label="Date">${txn.date}</td>
    `;
    tableBody.appendChild(tr);
  });

  incomeEl.textContent = `₹${totalIncome}`;
  expenseEl.textContent = `₹${totalExpense}`;
  balanceEl.textContent = `₹${totalIncome - totalExpense}`;
}

// Clear form
function clearForm() {
  descriptionInput.value = "";
  amountInput.value = "";
  typeSelect.value = "";
  dateInput.value = "";
}

const tr = document.createElement("tr");

tr.innerHTML = `
  <td class="data" data-label="Description">${txn.description}</td>
  <td class="data" data-label="Amount">₹${txn.amount}</td>
  <td class="data ${txn.type === "income" ? "type-income" : "type-expense"}"
      data-label="Type">
    ${txn.type}
  </td>
  <td class="data" data-label="Date">${txn.date}</td>
`;

tableBody.appendChild(tr);
