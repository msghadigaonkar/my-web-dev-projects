const desInput = document.querySelector(".descript_input")
const amtInput = document.querySelector(".amt")
const selectInput = document.querySelector(".select")
const dateInput = document.querySelector(".date")
const addBtn = document.querySelector(".add_btn")

const incomeEl = document.querySelector('.income');
const expenseEl = document.querySelector('.expense');
const balanceEl = document.querySelector('.balance');

const tableBody = document.querySelector('.tbody')

Transactions = [] //create empty array

addBtn.addEventListener("click", () => {
    let des = desInput.value.trim();
    let amt = Number(amtInput.value);
    let date = dateInput.value;
    let typ = selectInput.value;
    if (!des || !amt) {
        alert("Please fill all details")
        return
    }
    document.getElementById("transactionsSection")

    if (Transactions.length === 0) {
        transactionsSection.style.display = "none";
    } else {
        transactionsSection.style.display = "block";
    }
    let transaction = {
        id: Date.now(),
        description: des,
        amount: amt,
        date: date,
        type: typ
    }

    Transactions.push(transaction)
    console.log(Transactions);
    
    document.querySelector(".table-section").style.display="block"
    clearForm()
    updateUI()
})

//clear form

function clearForm() {
    desInput.value = "";
    amtInput.value = "";
    dateInput.value = "";
    selectInput.value = "";
}

function updateUI() {
   

    let totalIncome = 0;
    let totalExpence = 0;

    Transactions.forEach(txn => {
        if (txn.type.toLowerCase() === "income") {
            totalIncome += Number(txn.amount)
            console.log(totalIncome)
        } else {
            totalExpence += Number(txn.amount)
            console.log(totalExpence);


        }

        const tr = document.createElement("tr");

        tr.innerHTML = `
        <td class="" data-label="Description">${txn.description}</td>
        <td class="" data-label="Amount">${txn.amount}</td>
        <td data-label="Type" class="  ${txn.type === "Income" ? "type-Income" : "type-Expence"}">${txn.type}</td>
        <td class=" " data-label="Date">${txn.date}</td>

        `
        tableBody.appendChild(tr)
    });

    // incomeEl.textContent=`${totalIncome}`
    // expenseEl.textContent=`${totalExpence}`
    // balanceEl.textContent=`${balance}`

    incomeEl.textContent = `₹${totalIncome}`;
    expenseEl.textContent = `₹${totalExpence}`;
    balanceEl.textContent = `₹${totalIncome - totalExpence}`;
}
