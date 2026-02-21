document.getElementById('cashout-btn').addEventListener('click', function () {
    // 1. get the agent number & validate
    const cashoutNumber = getValueFromInput('cashout-number');
    if (cashoutNumber.length != 11) {
        alert("Invalid number");
        return;
    }

    // 2. get the amount
    const cashoutAmount = getValueFromInput('amount-number');

    // 3. get current balance
    const currentBalance = getBalance();

    // 4. calculate new balance
    const newBalance = currentBalance - Number(cashoutAmount);
    if (newBalance < 0) {
        alert("invalid Number");
        return;
    }
    console.log(newBalance);

    // 5. get the PIN & verify
    const pin = getValueFromInput('cashout-pin');
    if (pin === '1234') {
        // 5.1 true::> alert:- set balance
        // alert('cashout successfull');
        // document.getElementById('balance').innerText = newBalance;
        setBalance(newBalance);

        // to save the transaction history
        // 1. "history-container" dhore niye asho
        const history = document.getElementById("history-container");

        // 2. create a new div (as a element)
        const newHistory = document.createElement('div');

        // 3. innerHtml add in a new div
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
            Cash Out ${cashoutAmount} taka Success
            for account ${cashoutNumber} at ${new Date()}
        </div>
        `
        // 4. append new div in "history-container"
        history.append(newHistory);
    } else {
        // 5.2 false::> alert error:- return
        alert('invalid pin');
        return;
    }
})

/* document.getElementById('cashout-btn').addEventListener('click', function () {
    // 1. get the agent number & validate
    const cashoutNumberInput = document.getElementById('cashout-number');
    const cashoutNumber = cashoutNumberInput.value;
    console.log(cashoutNumber);
    if (cashoutNumber.length != 11) {
        alert("invalid agent number");
        return;
    }

    // 2. get the amount, validate, convert to number
    const cashoutAmountInput = document.getElementById('amount-number');
    const cashoutAmount = cashoutAmountInput.value;
    console.log(cashoutAmount);

    // 3. get current balance
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log(balance);

    // 4. calculate new balance
    const newBalance = Number(balance) - Number(cashoutAmount);
    if (newBalance < 0) {
        alert("invalid Number");
        return;
    }
    console.log(newBalance);

    // 5. get the PIN & verify
    const cashoutPinInput = document.getElementById('cashout-pin');
    const pin = cashoutPinInput.value;
    if (pin === '1234') {
        // 5.1 true::> alert:- set balance
        // alert('cashout successfull');
        balanceElement.innerText = newBalance;
    } else {
        // 5.2 false::> alert error:- return
        alert('invalid pin');
        return;
    }
}) */