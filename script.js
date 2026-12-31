// Step 1: Create an Empty Array

let transactions = [];

// Step : localstorage to get item
try{

    const savedTransactions = localStorage.getItem('transactions');

    if(savedTransactions){
        const parsedTransactions = JSON.parse(savedTransactions);
        if(Array.isArray(parsedTransactions)){
            transactions = parsedTransactions;
        }
    }

}
catch(error){
    console.error("Error Loading Transaction:",error)

}

// Step 2: Get HTML elements

const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");

const amountInput = document.getElementById("amount");

const typeInput = document.getElementById("type");

const transactionList = document.getElementById("transactionList");

const balanceElement = document.getElementById('balance')

const incomeElement = document.getElementById('income')

const expenseElement = document.getElementById('expense')

// Step 3: Listen for form submission 

transactionForm.addEventListener("submit", function(event){
    // Prevent page refresh
    event.preventDefault()

    // Step 4: Get user input
    const description = descriptionInput.value.trim();

    const amount = Number(amountInput.value)

    const type = typeInput.value;

    // Step 5: Validate input
    if(!description || !Number.isFinite(amount) || amount <=0){
        alert("Please enter valid transaction details! ");
        return;
    }
    //Step 6: Create transaction object
    const transaction = {
        id:Date.now(),
        description:description,
        amount:amount,
        type:type,
        date:new Date().toLocaleString()
    }

    // Step 7: Add object to Array

    transactions.push(transaction)

    // step : localstorage to set the item

    localStorage.setItem("transactions",JSON.stringify(transactions))

    //Step 8: Display transactions

    displayTransactions();

    //Step add1: update Balance, income and expenses
    updateSummary();

    //Step 9: Clear form

    transactionForm.reset()
})

// Step 10: Display transaction history

function displayTransactions(){

    // clear previous list

    transactionList.innerHTML = "";

    //Display empty message

    if(transactions.length ===0){
        transactionList.textContent = "No transactions Yet.";
        return;
    }

    // Loop Through transactions
    transactions.forEach(function(transaction){
       // create list item
        const li = document.createElement('li')

        // create transaction description

        const description = document.createElement('div')

        description.innerHTML = `<strong>${transaction.description}</strong>
    <small>${transaction.date || "Date unavailable"}</small>`;
     
        // create edit button

        const editButton = document.createElement('button')

        editButton.textContent = 'Edit';
        editButton.type='button';
        editButton.className='edit-btn'

        // Listen for Edit button click

        editButton.addEventListener('click',function(){

            //Get new Description

            const newDescription = prompt("Enter new description:",transaction.description);

            if(newDescription === null) return;

            // Get new Amount

            const newAmountInput = prompt('Enter new amount:', transaction.amount)

            if(newAmountInput === null) return;

            // Convert the Amount into Number
          const newAmount = Number(newAmountInput);

          // Get new transaction type
          const newType = prompt('Enter income or expense',transaction.type)

          if(newType === null) return;

        //   const amountElement = document.createElement('span')

        //   amountElement.textContent=`${transaction.type === 'income' ? '+':'-'} ₹${transaction.amount.toFixed(2)}`;
        //   amountElement.className = transaction.type === 'income' ? "income-text" : "expense-text";

          //validate details

          const cleanDescription = newDescription.trim();
          const cleanType = newType.trim().toLowerCase();

          if(!cleanDescription || !Number.isFinite(newAmount) ||newAmount <=0 || !['income','expense'].includes(cleanType)){
            alert('Please Enter the valid transaction details!');
            return
          }

          // update transaction object

          transaction.description =cleanDescription;
          transaction.amount = newAmount;
          transaction.type = cleanType;

          // save updated array
          localStorage.setItem('transactions', JSON.stringify(transactions))

          // Refresh UI
          displayTransactions()
          updateSummary()

        })

        // create delete button
        const deleteButton = document.createElement('button')
        
        deleteButton.textContent = 'Delete';
        deleteButton.type = 'button';
        deleteButton.className='delete-btn'

        //listen for the delete button click

        deleteButton.addEventListener("click",function(){

             // Ask for confirmation
    const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    // Stop if user clicks Cancel
    if (!confirmDelete) {
        return;
    }g

            //Remove selected transaction
            transactions =transactions.filter(function(item){
                return item.id !== transaction.id;
            });

            // Update LocalStorage

            localStorage.setItem('transactions',JSON.stringify(transactions));

            //Update Transaction History
            displayTransactions();

            //update balance
            updateSummary();
        })

        const amountElement = document.createElement('span')

          amountElement.textContent=`${transaction.type === 'income' ? '+':'-'} ₹${transaction.amount.toFixed(2)}`;
          amountElement.className = transaction.type === 'income' ? "income-text" : "expense-text";

        // create a action container

        const actions = document.createElement('div')

        actions.className='transaction-actions'

        //Add buttons inside the action container

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        //Add description and action to  list

        li.appendChild(description)
        li.appendChild(amountElement)
        li.appendChild(actions)
      

      // Add list item
        transactionList.appendChild(li);
    })
}

function updateSummary(){
    // calculate Total income

   const totalIncome = transactions.filter(transaction=>transaction.type==='income').reduce((sum,transaction)=>sum+transaction.amount,0);

   // calculate Total expenses

   const totalExpense = transactions.filter(transaction=>transaction.type==='expense').reduce((sum,transaction)=>sum+transaction.amount,0);

   // calculate remaining balance

   const totalBalance = totalIncome - totalExpense;

   //update html

   incomeElement.textContent = `₹${totalIncome.toFixed(2)}`;
   expenseElement.textContent=`₹${totalExpense.toFixed(2)}`;
   balanceElement.textContent = `₹${totalBalance.toFixed(2)}`
}

// show initial transaction list
displayTransactions();
updateSummary()






