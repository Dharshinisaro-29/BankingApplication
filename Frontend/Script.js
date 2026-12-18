
let balance = 10000;

function updateBalance() {
    document.getElementById("balance").innerText =
        "₹" + balance.toLocaleString("en-IN");
}

function deposit() {
    let amount = Number(
        document.getElementById("depositAmount").value
    );

    if (amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid amount");
        return;
    }

    balance += amount;

    updateBalance();

    addTransaction("Deposited", amount);

    document.getElementById("depositAmount").value = "";
}

function withdraw() {
    let amount = Number(
        document.getElementById("withdrawAmount").value
    );

    if (amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid amount");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance!");
        return;
    }

    balance -= amount;

    updateBalance();

    addTransaction("Withdrawn", amount);

    document.getElementById("withdrawAmount").value = "";
}

function addTransaction(type, amount) {
    let list = document.getElementById("transactionList");

    let item = document.createElement("li");

    item.innerText =
        type + " - ₹" + amount.toLocaleString("en-IN");

    list.prepend(item);
}

updateBalance();
