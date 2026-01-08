//Selecionar elementos do formulário.
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

const expenseList = document.querySelector("ul")
const expensesQuality = document.querySelector("aside header p span")
const expensesTotal = document.querySelector("aside header h2")

amount.oninput = () => {
  let value = amount.value.replace(/\D/g, "")
  
  //transformar valor em centavos.
  value = Number(value)  / 100

  amount.value = formatCurrencyBRL(value)
}

  function formatCurrencyBRL(value){
    //Formatando o valor no padrão BRL(Real).

  value = value.toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL",
  })
  //retornar o valor formatado.
  return value 
}

form.onsubmit = (event) => {
  event.preventDefault()

  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value, 
    craeted_at: new Date(),

  }
  expenseAdd(newExpense)
}

function expenseAdd(newExpense){
  try {

    const expenseItem = document.createElement("li")
    expenseItem.classList.add("expense")

    //Cria o ícone da categoria.
    const expenseIcon = document.createElement("img")
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", newExpense.category_name)

    const expenseInfo = document.createElement("div")
    expenseInfo.classList.add("expense-info")

    const expenseName = document.createElement("strong")
    expenseName.textContent = newExpense.expense

    const expenseCategory = document.createElement("span")
    expenseCategory.textContent = newExpense.category_name

    expenseInfo.append(expenseName, expenseCategory)

    const expenseAmount = document.createElement("span")
    expenseAmount.classList.add("expense-amount")
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`

    const removeIcon = document.createElement("img")
    removeIcon.classList.add("remove-icon")
    removeIcon.setAttribute("src",  "img/remove.svg")
    removeIcon.setAttribute("alt",  "remover")

    expenseItem.append(expenseIcon, expenseInfo, expenseAmount,removeIcon)

    expenseList.append(expenseItem)

    formClear()

    updateTotals()
    
  } catch (error) {
    alert("Não foi possível atualizar a lista de despesas.") 
    console.log(error)
 }
}

function updateTotals() {
  try {
    const items = expenseList.children

    expensesQuality.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`

    let total = 0

    for (let item = 0; item < items.length; item++) {
      const itemAmount = items[item].querySelector(".expense-amount")

      // Remove tudo que não é número ou vírgula
      let value = itemAmount.textContent
        .replace(/\./g, "")   // remove separador de milhar
        .replace(",", ".")    // troca vírgula por ponto
        .replace(/[^\d.]/g, "") // remove símbolos como R$

      value = parseFloat(value)

      if (isNaN(value)) {
        alert("Não foi possível calcular o total. O valor não parece ser um número.")
        return
      }

      total += value
    }

    expensesTotal.textContent = total.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    })

  } catch (error) {
    console.error(error)
    alert("Não foi possível atualizar os totais")
  }
}

expenseList.addEventListener("click", function(event) {
if(event.target.classList.contains("remove-icon")) {
  
  const item = event.target.closest(".expense")
  item.remove()
  }


  updateTotals()
})

function formClear(){[
  expense.value = "",
  category.value = "",
  amount.value = "",

  expense.focus()
]}