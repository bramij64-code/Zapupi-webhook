import express from "express";
import bodyParser from "body-parser";
import fs from "fs";

const app = express();
app.use(bodyParser.json());

app.get("/", (req, res) => {
    res.send("ZapUPI Webhook Server Running");
});

// -------------------------------
// DEPOSIT WEBHOOK
// -------------------------------
app.post("/zapupi/deposit", (req, res) => {
    const data = req.body;

    console.log("DEPOSIT WEBHOOK RECEIVED:", data);

    fs.appendFileSync("deposit.log", JSON.stringify(data) + "\n");

    if (data.status === "SUCCESS") {
        console.log("DEPOSIT VERIFIED FOR:", data.customer_mobile);

        // TODO: Update your database
        // Example:
        // updateUserBalance(data.customer_mobile, data.amount);
    }

    res.status(200).send("OK");
});

// -------------------------------
// RECHARGE WEBHOOK
// -------------------------------
app.post("/zapupi/recharge", (req, res) => {
    const data = req.body;

    console.log("RECHARGE WEBHOOK RECEIVED:", data);

    fs.appendFileSync("recharge.log", JSON.stringify(data) + "\n");

    if (data.status === "SUCCESS") {
        console.log("RECHARGE VERIFIED FOR:", data.customer_mobile);

        // TODO: Add coins/diamonds to user
        // Example:
        // addCoins(data.customer_mobile, data.amount);
    }

    res.status(200).send("OK");
});

// Render uses PORT environment variable
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log("Webhook server started on port:", PORT);
});
