const titleInput = document.getElementById("titleInput");
const amountInput = document.getElementById("amountInput");
const typeInput = document.getElementById("typeInput");
const addButton = document.getElementById("addButton");
const transactionList = document.getElementById("transactionList");

const incomeTotal = document.getElementById("incomeTotal");
const expenseTotal = document.getElementById("expenseTotal");
const balanceTotal = document.getElementById("balanceTotal");

let transactions = [];

function renderTransactions() {
  transactionList.innerHTML = "";

  let income = 0;
  let expense = 0;

  transactions.forEach((item) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${item.title}</span>
      <span class="${item.type}">
        ${item.type === "income" ? "+" : "-"}${item.amount}
      </span>
    `;

    transactionList.appendChild(li);

    if (item.type === "income") {
      income += item.amount;
    } else {
      expense += item.amount;
    }
  });

  incomeTotal.textContent = income;
  expenseTotal.textContent = expense;
  balanceTotal.textContent = income - expense;
}

function addTransaction() {
  const title = titleInput.value;
  const amount = Number(amountInput.value);
  const type = typeInput.value;

  if (!title || amount <= 0) {
    alert("กรุณากรอกข้อมูลให้ครบ");
    return;
  }

  const newTransaction = {
    id: Date.now(),
    title,
    amount,
    type,
  };

  transactions.push(newTransaction);

  titleInput.value = "";
  amountInput.value = "";

  renderTransactions();
}

addButton.addEventListener("click", addTransaction);