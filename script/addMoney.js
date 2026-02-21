document.getElementById('add-money-btn').addEventListener('click', function() {
    // 1. bank account get
    const backAccount = getValueFromInput('add-money-bank');
    if (backAccount == 'Select Bank') {
        alert("please select a bank"); 
        return;
    }

    // 2. get back account number
    const accNo = getValueFromInput('add-money-number');
    if (accNo.length != 11) {
        alert("Invalid Account no."); 
        return;
    }

    // 3. get amount
    const amount = getValueFromInput("add-money-amount");

    const newBalance = getBalance() + Number(amount);
    if (amount == '' || amount < 0) {
        alert("invalid amount");
        return;
    } else {
        // 4. pin verify
        const pin = getValueFromInput("add-money-pin");
        if (pin == '1234') {
            setBalance(newBalance);
        } else {
            alert(`invalid Pin for 
            ${backAccount} at ${new Date}`);
            return;
        }
    }
    console.log(newBalance);

   /*  // 3. get amount
    const amount = getValueFromInput("add-money-amount");
    if (amount == '') {
        alert("invalid Number");
        return;
    }
    const newBalance = getBalance() + Number(amount);
    console.log(newBalance);

    // 4. pin verify
    const pin = getValueFromInput("add-money-pin");
    if (pin == '1234') {
        setBalance(newBalance);
    } else {
        alert("invalid Pin");
        return;
    } */
})