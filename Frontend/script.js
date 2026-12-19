
const API_URL = "";

// Get balance from backend
async function updateBalance() {
    try {
        const response = await fetch(`${API_URL}/api/balance`);
        const data = await response.json();

        document.getElementById("balance").innerText =
            "₹" + data.balance.toLocaleString("en-IN");

    } catch (error) {
        alert("Unable to connect to backend");
    }
}

// Deposit money
async function deposit() {
    const amount = Number(
        document.getElementById("depositAmount").value
    );

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/deposit`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ amount })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        updateBalance();
        addTransaction("Deposited", amount);

        document.getElementById("depositAmount").value = "";

    } catch (error) {
        alert("Unable to connect to backend");
    }
}

// Withdraw money
async function withdraw() {
    const amount = Number(
        document.getElementById("withdrawAmount").value
    );

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/withdraw`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ amount })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        updateBalance();
        addTransaction("Withdrawn", amount);

        document.getElementById("withdrawAmount").value = "";

    } catch (error) {
        alert("Unable to connect to backend");
    }
}

// Display transactions
function addTransaction(type, amount) {
    const list = document.getElementById("transactionList");
    const item = document.createElement("li");

    item.innerText =
        type + " - ₹" + amount.toLocaleString("en-IN");

    list.prepend(item);
}

// Load initial balance
updateBalance();
