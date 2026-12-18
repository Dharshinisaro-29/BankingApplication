
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Initial account balance
let balance = 10000;

// Home API
app.get("/", (req, res) => {
    res.send("Welcome to SecureBank Backend");
});

// Check balance API
app.get("/api/balance", (req, res) => {
    res.json({
        balance: balance
    });
});

// Deposit API
app.post("/api/deposit", (req, res) => {
    const amount = Number(req.body.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({
            message: "Invalid deposit amount"
        });
    }

    balance += amount;

    res.json({
        message: "Deposit successful",
        balance: balance
    });
});

// Withdraw API
app.post("/api/withdraw", (req, res) => {
    const amount = Number(req.body.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({
            message: "Invalid withdrawal amount"
        });
    }

    if (amount > balance) {
        return res.status(400).json({
            message: "Insufficient balance"
        });
    }

    balance -= amount;

    res.json({
        message: "Withdrawal successful",
        balance: balance
    });
});

// Start server
const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`SecureBank server running on port ${PORT}`);
});
