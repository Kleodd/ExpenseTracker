
let expenses = [
  { description: "Pazari në market", amount: 4550, date: "01/12/2026", category: "Ushqim", payment: "Kartelë", recurring: false },
  { description: "Bileta e autobusit", amount: 2000, date: "01/12/2026", category: "Transport", payment: "Cash", recurring: true },
  { description: "Qiraja e banesës", amount: 25000, date: "02/12/2026", category: "Qira", payment: "Online", recurring: true },
  { description: "Kinema", amount: 1200, date: "02/12/2026", category: "Argëtim", payment: "Cash", recurring: false }
];

function formatMoney(cents) {
  return cents / 100 + " €";
}

function getTotal() {
  let sum = 0;
  for (let j = 0; j < expenses.length; j++) {
    sum = sum + expenses[j].amount;
  }
  return sum;
}

function addCell(row, text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  row.appendChild(cell);
}

function renderExpenses() {
  const table = document.getElementById("expenseTable");
  table.innerHTML =
    "<tr><th>Data</th><th>Përshkrimi</th><th>Kategoria</th><th>Pagesa</th><th>Shuma</th><th></th></tr>";

  if (expenses.length === 0) {
    table.innerHTML = table.innerHTML + '<tr><td colspan="6">Nuk ka shpenzime ende.</td></tr>';
  }

  for (let j = 0; j < expenses.length; j++) {
    const row = document.createElement("tr");
    let description = expenses[j].description;

    if (expenses[j].recurring) {
      description = description + " (mujor)";
    }

    addCell(row, expenses[j].date);
    addCell(row, description);
    addCell(row, expenses[j].category);
    addCell(row, expenses[j].payment);
    addCell(row, formatMoney(expenses[j].amount));

    const deleteCell = document.createElement("td");
    deleteCell.innerHTML = '<button class="btn btn-small" onclick="deleteExpense(' + j + ')">X</button>';
    row.appendChild(deleteCell);

    table.appendChild(row);
  }

  document.getElementById("totalAmount").innerHTML = formatMoney(getTotal());
  document.getElementById("expenseCount").innerHTML = expenses.length;
}

function deleteExpense(index) {
  const newList = [];
  for (let j = 0; j < expenses.length; j++) {
    if (j !== index) {
      newList[newList.length] = expenses[j];
    }
  }
  expenses = newList;
  renderExpenses();
}

const validateExpense = (ngjarja) => {
  ngjarja.preventDefault();

  const message = document.getElementById("expenseMessage");
  const description = document.getElementById("description");
  const amount = document.getElementById("amount");
  const date = document.getElementById("date");
  const category = document.getElementById("category");
  const payment = document.querySelector('input[name="payment"]:checked');
  const recurring = document.getElementById("recurring");

  const amountRegex = /^[0-9]+(\.[0-9]{1,2})?$/;
  const dateRegex = /^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/;

  if (description.value.trim() === "") {
    showMessage(message, "Ju lutem shkruani përshkrimin.");
    description.focus();
    return false;
  }

  if (!amountRegex.test(amount.value) || parseFloat(amount.value) === 0) {
    showMessage(message, "Shuma duhet të jetë numër më i madh se 0, p.sh. 12.50");
    amount.focus();
    return false;
  }

  if (!dateRegex.test(date.value)) {
    showMessage(message, "Shkruani datën në formatin dd/mm/vvvv.");
    date.focus();
    return false;
  }

  if (category.value === "") {
    showMessage(message, "Ju lutem zgjidhni kategorinë.");
    category.focus();
    return false;
  }

  expenses[expenses.length] = {
    description: description.value.trim(),
    amount: parseInt(parseFloat(amount.value) * 100 + 0.5),
    date: date.value,
    category: category.value,
    payment: payment.value,
    recurring: recurring.checked
  };

  description.value = "";
  amount.value = "";
  date.value = "";
  category.value = "";
  recurring.checked = false;

  showMessage(message, "Shpenzimi u shtua në listë.", true);
  renderExpenses();
  return true;
};

document.addEventListener("DOMContentLoaded", function () {
  const BtnSubmit = document.getElementById("expenseSubmit");

  if (BtnSubmit !== null) {
    BtnSubmit.addEventListener("click", validateExpense);
    renderExpenses();
  }
});
