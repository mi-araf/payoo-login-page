document.getElementById('cashout-btn').addEventListener('click', function () {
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

    // 3. get current balance, validate, convert to number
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
})