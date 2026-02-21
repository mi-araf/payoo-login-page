// machine id --> return input value

function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}

// machine --> return balance
function getBalance() {
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log("current balance", Number(balance));
    return Number(balance);
}

// machine value --> set balance
function setBalance (value) {
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = value;
}

// machine : id >> hide all , then show id
function showOnly (id) {
    const addmoney = document.getElementById("add-money");
    const cashout = document.getElementById('cashout');
    const history = document.getElementById('history');
    // console.log(`add Money- ${addmoney}, Cashout- ${cashout}`);

    // hide all
    addmoney.classList.add('hidden');
    cashout.classList.add('hidden');
    history.classList.add('hidden');


    // show the element with ids
    const selected = document.getElementById(id);
    selected.classList.remove('hidden');
}