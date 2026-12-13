
const categories = ["Ushqim", "Transport", "Qira", "Argëtim", "Shëndet", "Tjetër"];
let budget = 0; // në cent, si shumat e shpenzimeve

function getCategoryTotal(category) {
  let sum = 0;
  for (let j = 0; j < expenses.length; j++) {
    if (expenses[j].category === category) {
      sum = sum + expenses[j].amount;
    }
  }
  return sum;
}

function renderReport() {
  const total = getTotal();
  const left = budget - total;
  const leftElement = document.getElementById("reportLeft");

  document.getElementById("reportTotal").innerHTML = formatMoney(total);
  document.getElementById("reportBudget").innerHTML = formatMoney(budget);
  leftElement.innerHTML = formatMoney(left);

  if (left < 0) {
    leftElement.style.color = "#b91c1c";
  } else {
    leftElement.style.color = "#0f766e";
  }

  const bars = document.getElementById("categoryBars");
  let html = "";
  let topCategory = "";
  let topAmount = 0;

  for (let j = 0; j < categories.length; j++) {
    const amount = getCategoryTotal(categories[j]);

    if (amount > 0) {
      const percent = parseInt((amount / total) * 100);
      html = html +
        '<li><div class="bar-label"><span>' + categories[j] + "</span>" +
        "<span>" + formatMoney(amount) + " (" + percent + "%)</span></div>" +
        '<div class="bar"><div class="bar-fill" style="width: ' + percent + '%"></div></div></li>';
    }

    if (amount > topAmount) {
      topAmount = amount;
      topCategory = categories[j];
    }
  }

  bars.innerHTML = html;
  document.getElementById("topCategory").innerHTML = topCategory + ": " + formatMoney(topAmount);
}

const validateBudget = (ngjarja) => {
  ngjarja.preventDefault();

  const budgetInput = document.getElementById("budget");
  const budgetRegex = /^[0-9]+$/;

  if (!budgetRegex.test(budgetInput.value) || parseInt(budgetInput.value) === 0) {
    alert("Ju lutem shkruani një buxhet më të madh se 0.");
    budgetInput.focus();
    return false;
  }

  budget = parseInt(budgetInput.value) * 100;
  renderReport();
  return true;
};

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("budgetSubmit").addEventListener("click", validateBudget);
  renderReport();
});
